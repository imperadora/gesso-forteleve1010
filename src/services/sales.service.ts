import { getDB } from '../database';

export function getAll() {
  const db = getDB();
  return db.prepare('SELECT s.*, m.name as material_name FROM sales s LEFT JOIN materials m ON s.material_id = m.id ORDER BY s.id DESC').all();
}

export function create(data: any) {
  // Verificar se é um array de itens (venda múltipla) ou item único
  const isMultipleItems = data.items && Array.isArray(data.items);
  
  if (isMultipleItems) {
    console.log('Processando venda múltipla com', data.items.length, 'itens');
    // Processar venda com múltiplos itens
    const { date, client, payment_method, items } = data;
    
    if (!items || items.length === 0) {
      return { error: 'Itens da venda são obrigatórios.' };
    }
    
    const db = getDB();
    
    // Verificar estoque e validar itens
    for (const item of items) {
      const quantity = Number(item.quantity);
      const unit_price = Number(item.unit_price);
      
      if (!item.material_id || isNaN(quantity) || isNaN(unit_price) || quantity <= 0 || unit_price <= 0) {
        return { error: 'Dados inválidos para um ou mais itens da venda.' };
      }
      
      const material = db.prepare('SELECT quantity FROM materials WHERE id = ?').get(item.material_id);
      if (!material) return { error: `Material ID ${item.material_id} não encontrado.` };
      if (material.quantity < quantity) {
        return { error: `Estoque insuficiente para material ID ${item.material_id}. Disponível: ${material.quantity}` };
      }
    }
    
    // Processar a venda
    const transaction = db.transaction(() => {
      let total = 0;
      let insertedCount = 0;
      for (const item of items) {
        const quantity = Number(item.quantity);
        const unit_price = Number(item.unit_price);
        const total_price = quantity * unit_price;
        
        console.log(`Inserindo item: material_id=${item.material_id}, quantity=${quantity}, unit_price=${unit_price}, total_price=${total_price}`);
        const info = db.prepare('INSERT INTO sales (date, material_id, quantity, unit_price, total_price, client, payment_method) VALUES (?, ?, ?, ?, ?, ?, ?)')
          .run(date, item.material_id, quantity, unit_price, total_price, client, payment_method);
        console.log('Inserido com id:', info.lastInsertRowid);
        
        db.prepare('UPDATE materials SET quantity = quantity - ? WHERE id = ?').run(quantity, item.material_id);
        total += total_price;
        insertedCount++;
      }
      
      console.log(`Total de itens inseridos: ${insertedCount}, total valor: ${total}`);
      // Registrar transação de entrada
      db.prepare('INSERT INTO transactions (date, type, description, category, value) VALUES (?, ?, ?, ?, ?)')
        .run(date, 'entrada', `Venda: ${client || 'Consumidor'}`, 'Vendas', total);
      
      return total;
    });
    
    const total = transaction();
    console.log('Venda múltipla processada com sucesso, total:', total);
    return { id: Date.now(), total }; // Retornar ID fictício para vendas múltiplas
    
  } else {
    // Processar venda de item único (código original)
    let { date, material_id, quantity, unit_price, total_price, client, payment_method } = data;
    quantity = Number(quantity);
    unit_price = Number(unit_price);
    total_price = Number(total_price);
    if (isNaN(quantity) || isNaN(unit_price) || isNaN(total_price) || quantity <= 0) {
      return { error: 'Valores inválidos para venda.' };
    }
    const db = getDB();
    const material = db.prepare('SELECT quantity FROM materials WHERE id = ?').get(material_id);
    if (!material) return { error: 'Material não encontrado.' };
    if (material.quantity < quantity) {
      return { error: `Estoque insuficiente. Disponível: ${material.quantity}` };
    }
    const transaction = db.transaction(() => {
      const info = db.prepare('INSERT INTO sales (date, material_id, quantity, unit_price, total_price, client, payment_method) VALUES (?, ?, ?, ?, ?, ?, ?)')
        .run(date, material_id, quantity, unit_price, total_price, client, payment_method);
      db.prepare('UPDATE materials SET quantity = quantity - ? WHERE id = ?').run(quantity, material_id);
      db.prepare('INSERT INTO transactions (date, type, description, category, value) VALUES (?, ?, ?, ?, ?)')
        .run(date, 'entrada', `Venda: ${client || 'Consumidor'}`, 'Vendas', total_price);
      return info.lastInsertRowid;
    });
    return { id: transaction() };
  }
}

export function remove(id: string) {
  const db = getDB();
  db.prepare('DELETE FROM sales WHERE id = ?').run(id);
  return { success: true };
}

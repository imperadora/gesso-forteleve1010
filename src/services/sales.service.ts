import { getDB } from '../database';

export function getAll() {
  const db = getDB();
  return db.prepare('SELECT * FROM sales ORDER BY id DESC').all();
}

export function create(data: any) {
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

export function remove(id: string) {
  const db = getDB();
  db.prepare('DELETE FROM sales WHERE id = ?').run(id);
  return { success: true };
}

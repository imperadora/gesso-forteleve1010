import { getDB } from '../database';

export function getAll() {
  const db = getDB();
  return db.prepare('SELECT * FROM works ORDER BY id DESC').all();
}

export function create(data: any) {
  const { client_name, address, service, materials_used, total_value, total_cost, service_value, status, date: workDate } = data;
  const date = workDate || new Date().toISOString().split('T')[0];
  let parsedMaterials = [];
  try {
    parsedMaterials = Array.isArray(materials_used) ? materials_used : JSON.parse(materials_used);
  } catch {
    return { error: 'Materiais da obra inválidos.' };
  }
  const db = getDB();
  for (const item of parsedMaterials) {
    const qty = Number(item.quantity);
    if (!item.material_id || isNaN(qty) || qty <= 0) {
      return { error: 'Material ou quantidade inválida.' };
    }
    const material = db.prepare('SELECT quantity FROM materials WHERE id = ?').get(item.material_id);
    if (!material) return { error: `Material ID ${item.material_id} não encontrado.` };
    if (material.quantity < qty) {
      return { error: `Estoque insuficiente para o material ID ${item.material_id}. Disponível: ${material.quantity}` };
    }
  }
  const transaction = db.transaction(() => {
    const info = db.prepare('INSERT INTO works (client_name, address, service, materials_used, total_value, total_cost, status, date) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
      .run(client_name, address, service, JSON.stringify(parsedMaterials), total_value, total_cost || 0, status, date);
    let materialsTotalSalePrice = 0;
    if (Array.isArray(parsedMaterials)) {
      parsedMaterials.forEach((item) => {
        if (item.material_id && item.quantity) {
          db.prepare('UPDATE materials SET quantity = quantity - ? WHERE id = ?').run(item.quantity, item.material_id);
          const itemTotal = item.quantity * item.price;
          materialsTotalSalePrice += itemTotal;
          db.prepare('INSERT INTO sales (date, material_id, quantity, unit_price, total_price, client, payment_method) VALUES (?, ?, ?, ?, ?, ?, ?)')
            .run(date, item.material_id, item.quantity, item.price, itemTotal, `Obra: ${client_name}`, 'Obra');
        }
      });
    }
    if (materialsTotalSalePrice > 0) {
      db.prepare('INSERT INTO transactions (date, type, description, category, value) VALUES (?, ?, ?, ?, ?)')
        .run(date, 'entrada', `Materiais Obra: ${client_name}`, 'Venda Material', materialsTotalSalePrice);
    }
    const actualServiceValue = service_value || (total_value - materialsTotalSalePrice);
    if (actualServiceValue > 0) {
      db.prepare('INSERT INTO transactions (date, type, description, category, value) VALUES (?, ?, ?, ?, ?)')
        .run(date, 'entrada', `Mão de Obra: ${client_name}`, 'Serviço Obra', actualServiceValue);
    }
    return info.lastInsertRowid;
  });
  return { id: transaction() };
}

export function update(id: string, data: any) {
  const { client_name, address, service, materials_used, total_value, total_cost, status, date } = data;
  const db = getDB();
  db.prepare('UPDATE works SET client_name = ?, address = ?, service = ?, materials_used = ?, total_value = ?, total_cost = ?, status = ?, date = ? WHERE id = ?')
    .run(client_name, address, service, JSON.stringify(materials_used), total_value, total_cost, status, date, id);
  return { success: true };
}

export function remove(id: string) {
  const db = getDB();
  db.prepare('DELETE FROM works WHERE id = ?').run(id);
  return { success: true };
}

import { getDB } from '../database';

export function getAll() {
  const db = getDB();
  return db.prepare('SELECT * FROM materials ORDER BY id DESC').all();
}

export function create(data: any) {
  let { name, category, unit, quantity, cost, price, supplier } = data;
  quantity = Number(quantity);
  cost = Number(cost);
  price = Number(price);
  if (!name || !category || !unit || isNaN(quantity) || quantity < 0 || isNaN(cost) || cost < 0 || isNaN(price) || price < 0) {
    return { error: 'Dados inválidos para material.' };
  }
  const db = getDB();
  const info = db.prepare('INSERT INTO materials (name, category, unit, quantity, cost, price, supplier) VALUES (?, ?, ?, ?, ?, ?, ?)')
    .run(name, category, unit, quantity, cost, price, supplier);
  return { id: info.lastInsertRowid };
}

export function update(id: string, data: any) {
  let { name, category, unit, quantity, cost, price, supplier } = data;
  quantity = Number(quantity);
  cost = Number(cost);
  price = Number(price);
  if (!name || !category || !unit || isNaN(quantity) || quantity < 0 || isNaN(cost) || cost < 0 || isNaN(price) || price < 0) {
    return { error: 'Dados inválidos para material.' };
  }
  const db = getDB();
  db.prepare('UPDATE materials SET name = ?, category = ?, unit = ?, quantity = ?, cost = ?, price = ?, supplier = ? WHERE id = ?')
    .run(name, category, unit, quantity, cost, price, supplier, id);
  return { success: true };
}

export function remove(id: string) {
  const db = getDB();
  db.prepare('DELETE FROM materials WHERE id = ?').run(id);
  return { success: true };
}

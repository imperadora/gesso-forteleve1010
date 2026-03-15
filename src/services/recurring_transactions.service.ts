import { getDB } from '../database';

export function getAll() {
  const db = getDB();
  return db.prepare('SELECT * FROM recurring_transactions ORDER BY id DESC').all();
}

export function create(data: any) {
  const { type, description, category, value, day_of_month } = data;
  if (!type || !description || !category || isNaN(Number(value)) || isNaN(Number(day_of_month))) {
    return { error: 'Dados inválidos para mensalidade.' };
  }
  const db = getDB();
  const info = db.prepare('INSERT INTO recurring_transactions (type, description, category, value, day_of_month) VALUES (?, ?, ?, ?, ?)')
    .run(type, description, category, value, day_of_month);
  return { id: info.lastInsertRowid };
}

export function remove(id: string) {
  const db = getDB();
  db.prepare('DELETE FROM recurring_transactions WHERE id = ?').run(id);
  return { success: true };
}

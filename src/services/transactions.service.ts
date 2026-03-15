import { getDB } from '../database';

export function getAll() {
  const db = getDB();
  return db.prepare('SELECT * FROM transactions ORDER BY id DESC').all();
}

export function create(data: any) {
  const { date, type, description, category, value } = data;
  if (!date || !type || !description || !category || isNaN(Number(value))) {
    return { error: 'Dados inválidos para transação.' };
  }
  const db = getDB();
  const info = db.prepare('INSERT INTO transactions (date, type, description, category, value) VALUES (?, ?, ?, ?, ?)')
    .run(date, type, description, category, value);
  return { id: info.lastInsertRowid };
}

export function remove(id: string) {
  const db = getDB();
  db.prepare('DELETE FROM transactions WHERE id = ?').run(id);
  return { success: true };
}

import { getDB } from '../database';

export function getAll() {
  const db = getDB();
  return db.prepare('SELECT * FROM budgets ORDER BY id DESC').all();
}

export function create(data: any) {
  const { date, client_name, client_phone, items, total_value } = data;
  if (!date || !client_name || !client_phone || !items || isNaN(Number(total_value))) {
    return { error: 'Dados inválidos para orçamento.' };
  }
  const db = getDB();
  const info = db.prepare('INSERT INTO budgets (date, client_name, client_phone, items, total_value) VALUES (?, ?, ?, ?, ?)')
    .run(date, client_name, client_phone, JSON.stringify(items), total_value);
  return { id: info.lastInsertRowid };
}

export function remove(id: string) {
  const db = getDB();
  db.prepare('DELETE FROM budgets WHERE id = ?').run(id);
  return { success: true };
}

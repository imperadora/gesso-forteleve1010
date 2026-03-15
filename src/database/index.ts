import Database from 'better-sqlite3';

let db: Database.Database | null = null;

export function connectDB() {
  if (!db) {
    db = new Database('gesso_forteleve.db');
    // Inicialização das tabelas
    db.exec(`
      CREATE TABLE IF NOT EXISTS materials (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, category TEXT, unit TEXT, quantity REAL, cost REAL, price REAL, supplier TEXT);
      CREATE TABLE IF NOT EXISTS transactions (id INTEGER PRIMARY KEY AUTOINCREMENT, date TEXT, type TEXT, description TEXT, category TEXT, value REAL);
      CREATE TABLE IF NOT EXISTS sales (id INTEGER PRIMARY KEY AUTOINCREMENT, date TEXT, material_id INTEGER, quantity REAL, unit_price REAL, total_price REAL, client TEXT, payment_method TEXT);
      CREATE TABLE IF NOT EXISTS works (id INTEGER PRIMARY KEY AUTOINCREMENT, client_name TEXT, address TEXT, service TEXT, materials_used TEXT, total_value REAL, total_cost REAL, status TEXT, date TEXT);
      CREATE TABLE IF NOT EXISTS budgets (id INTEGER PRIMARY KEY AUTOINCREMENT, date TEXT, client_name TEXT, client_phone TEXT, items TEXT, total_value REAL);
      CREATE TABLE IF NOT EXISTS recurring_transactions (id INTEGER PRIMARY KEY AUTOINCREMENT, type TEXT, description TEXT, category TEXT, value REAL, day_of_month INTEGER, last_generated_month TEXT);
    `);
    // Garante coluna date em works
    const columns = db.prepare("PRAGMA table_info(works)").all();
    if (!columns.some((c: any) => c.name === 'date')) {
      db.exec("ALTER TABLE works ADD COLUMN date TEXT;");
    }
  }
  return db;
}

export function getDB() {
  if (!db) return connectDB();
  return db;
}

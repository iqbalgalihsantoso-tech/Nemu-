import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import initSqlJs from 'sql.js';

const DATA_DIR = process.env.VERCEL
  ? path.join('/tmp', 'nemu-data')
  : path.resolve(process.cwd(), 'server', 'data');
const DB_PATH = path.join(DATA_DIR, 'nemu.sqlite');

let dbInstance = null;

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password, storedHash) {
  const [salt, key] = storedHash.split(':');
  if (!salt || !key) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(key, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

export function saveDb() {
  if (!dbInstance) return;
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const data = dbInstance.export();
  fs.writeFileSync(DB_PATH, Buffer.from(data));
}

export async function getDb() {
  if (dbInstance) return dbInstance;

  const SQL = await initSqlJs({
    locateFile: (file) => {
      const resolved = path.resolve(process.cwd(), 'node_modules/sql.js/dist', file);
      return fs.existsSync(resolved) ? resolved : file;
    },
  });
  fs.mkdirSync(DATA_DIR, { recursive: true });

  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    dbInstance = new SQL.Database(fileBuffer);
  } else {
    dbInstance = new SQL.Database();
  }

  // Additive schema creation (safe to run repeatedly)
  dbInstance.run(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('USER', 'OWNER', 'ADMIN')) DEFAULT 'USER',
      status TEXT NOT NULL CHECK(status IN ('active', 'inactive')) DEFAULT 'active',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS businesses (
      id TEXT PRIMARY KEY,
      owner_id TEXT,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      category TEXT NOT NULL,
      district TEXT NOT NULL,
      address TEXT NOT NULL,
      landmark TEXT,
      description TEXT NOT NULL,
      price_min INTEGER NOT NULL DEFAULT 0,
      price_max INTEGER NOT NULL DEFAULT 0,
      price_level TEXT NOT NULL DEFAULT 'medium',
      phone TEXT,
      whatsapp TEXT,
      instagram TEXT,
      maps_url TEXT,
      is_verified INTEGER NOT NULL DEFAULT 0,
      is_sponsored INTEGER NOT NULL DEFAULT 0,
      publication_status TEXT NOT NULL DEFAULT 'Published',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (owner_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS business_applications (
      id TEXT PRIMARY KEY,
      owner_id TEXT NOT NULL,
      business_name TEXT NOT NULL,
      category TEXT NOT NULL,
      district TEXT NOT NULL,
      address TEXT NOT NULL,
      description TEXT NOT NULL,
      phone TEXT NOT NULL,
      whatsapp TEXT,
      price_min INTEGER NOT NULL DEFAULT 0,
      price_max INTEGER NOT NULL DEFAULT 0,
      proof_url TEXT,
      status TEXT NOT NULL CHECK(status IN ('Draft', 'Pending', 'Needs Revision', 'Approved', 'Rejected', 'Suspended')) DEFAULT 'Pending',
      admin_note TEXT,
      rejection_reason TEXT,
      reviewed_by TEXT,
      reviewed_at TEXT,
      created_at TEXT NOT NULL,
      FOREIGN KEY (owner_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS favorites (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      business_id TEXT NOT NULL,
      created_at TEXT NOT NULL,
      UNIQUE(user_id, business_id),
      FOREIGN KEY (user_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id TEXT PRIMARY KEY,
      business_id TEXT NOT NULL,
      user_id TEXT NOT NULL,
      rating INTEGER NOT NULL CHECK(rating >= 1 AND rating <= 5),
      comment TEXT NOT NULL,
      status TEXT NOT NULL CHECK(status IN ('visible', 'hidden')) DEFAULT 'visible',
      owner_reply TEXT,
      replied_at TEXT,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS reports (
      id TEXT PRIMARY KEY,
      reporter_id TEXT,
      target_type TEXT NOT NULL CHECK(target_type IN ('business', 'review')),
      target_id TEXT NOT NULL,
      issue_type TEXT NOT NULL,
      notes TEXT,
      status TEXT NOT NULL CHECK(status IN ('New', 'Reviewing', 'Actioned', 'Closed')) DEFAULT 'New',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS analytics_events (
      id TEXT PRIMARY KEY,
      business_id TEXT NOT NULL,
      event_type TEXT NOT NULL,
      user_id TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS audit_logs (
      id TEXT PRIMARY KEY,
      admin_id TEXT NOT NULL,
      action TEXT NOT NULL,
      entity_type TEXT NOT NULL,
      entity_id TEXT NOT NULL,
      summary TEXT NOT NULL,
      reason TEXT,
      created_at TEXT NOT NULL,
      FOREIGN KEY (admin_id) REFERENCES users(id)
    );
  `);

  // Seed default accounts if users table is empty
  const countRes = dbInstance.exec('SELECT COUNT(*) as cnt FROM users');
  const userCount = countRes[0]?.values[0]?.[0] ?? 0;

  if (userCount === 0) {
    const now = new Date().toISOString();
    const stmt = dbInstance.prepare(
      'INSERT INTO users (id, name, email, password_hash, role, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
    );
    stmt.run(['usr-admin-1', 'Admin NEMU', 'admin@nemu.id', hashPassword('AdminNemu2026!'), 'ADMIN', 'active', now]);
    stmt.run(['usr-owner-1', 'Owner Kopi Pahoman', 'owner@nemu.id', hashPassword('OwnerNemu2026!'), 'OWNER', 'active', now]);
    stmt.run(['usr-user-1', 'Pengguna NEMU', 'user@nemu.id', hashPassword('UserNemu2026!'), 'USER', 'active', now]);
    stmt.free();
  }

  saveDb();
  return dbInstance;
}

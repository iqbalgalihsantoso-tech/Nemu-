import express from 'express';
import cors from 'cors';
import crypto from 'node:crypto';
import path from 'node:path';
import { getDb, hashPassword, verifyPassword, saveDb } from './db.mjs';
import { authenticate, authorizeRoles, signToken } from './auth.mjs';
import eventsRouter from './events.mjs';

const app = express();
const PORT = Number(process.env.PORT || 3001);

app.use(cors());
app.use(express.json({ limit: '6mb' }));
app.use('/uploads', express.static(path.resolve(process.cwd(), 'server', 'uploads')));
app.use('/api', eventsRouter);

// Health check
app.get('/api/health', async (_req, res) => {
  await getDb();
  res.json({ status: 'ok', service: 'nemu-api', timestamp: new Date().toISOString() });
});

// Register USER (public registration NEVER grants ADMIN)
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Nama, email, dan password wajib diisi.' });
  }
  if (String(password).length < 6) {
    return res.status(400).json({ error: 'Password minimal 6 karakter.' });
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const db = await getDb();

  const checkStmt = db.prepare('SELECT id FROM users WHERE email = ?');
  checkStmt.bind([normalizedEmail]);
  const exists = checkStmt.step();
  checkStmt.free();

  if (exists) {
    return res.status(409).json({ error: 'Email sudah terdaftar.' });
  }

  const id = `usr-${crypto.randomUUID()}`;
  const now = new Date().toISOString();
  const insertStmt = db.prepare(
    'INSERT INTO users (id, name, email, password_hash, role, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
  );
  insertStmt.run([id, String(name).trim(), normalizedEmail, hashPassword(password), 'USER', 'active', now]);
  insertStmt.free();
  saveDb();

  const user = { id, name: String(name).trim(), email: normalizedEmail, role: 'USER', status: 'active', created_at: now };
  const token = signToken({ userId: user.id, role: user.role });
  res.status(201).json({ user, token });
});

// Register OWNER (separate owner registration flow)
app.post('/api/auth/register-owner', async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Nama pemilik, email, dan password wajib diisi.' });
  }
  if (String(password).length < 6) {
    return res.status(400).json({ error: 'Password minimal 6 karakter.' });
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const db = await getDb();

  const checkStmt = db.prepare('SELECT id FROM users WHERE email = ?');
  checkStmt.bind([normalizedEmail]);
  const exists = checkStmt.step();
  checkStmt.free();

  if (exists) {
    return res.status(409).json({ error: 'Email sudah terdaftar.' });
  }

  const id = `usr-${crypto.randomUUID()}`;
  const now = new Date().toISOString();
  const insertStmt = db.prepare(
    'INSERT INTO users (id, name, email, password_hash, role, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
  );
  insertStmt.run([id, String(name).trim(), normalizedEmail, hashPassword(password), 'OWNER', 'active', now]);
  insertStmt.free();
  saveDb();

  const user = { id, name: String(name).trim(), email: normalizedEmail, role: 'OWNER', status: 'active', created_at: now };
  const token = signToken({ userId: user.id, role: user.role });
  res.status(201).json({ user, token });
});

// Login (unified for USER, OWNER, ADMIN)
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'Email dan password wajib diisi.' });
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const db = await getDb();
  const stmt = db.prepare('SELECT id, name, email, password_hash, role, status, created_at FROM users WHERE email = ?');
  stmt.bind([normalizedEmail]);
  const hasRow = stmt.step();
  const row = hasRow ? stmt.getAsObject() : null;
  stmt.free();

  if (!row || !verifyPassword(password, row.password_hash)) {
    return res.status(401).json({ error: 'Email atau password salah.' });
  }
  if (row.status !== 'active') {
    return res.status(403).json({ error: 'Akun Anda sedang dinonaktifkan.' });
  }

  const user = {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    status: row.status,
    created_at: row.created_at,
  };
  const token = signToken({ userId: user.id, role: user.role });
  res.json({ user, token });
});

// Current authenticated user
app.get('/api/auth/me', authenticate, (req, res) => {
  res.json({ user: req.user });
});

// Logout (stateless token; client clears token)
app.post('/api/auth/logout', (_req, res) => {
  res.json({ message: 'Berhasil keluar.' });
});

// Protected Owner route check
app.get('/api/owner/overview', authenticate, authorizeRoles('OWNER'), (req, res) => {
  res.json({
    message: 'Akses Owner terverifikasi.',
    owner: req.user,
  });
});

// Protected Admin route check
app.get('/api/admin/overview', authenticate, authorizeRoles('ADMIN'), (req, res) => {
  res.json({
    message: 'Akses Admin terverifikasi.',
    admin: req.user,
  });
});

<<<<<<< HEAD
// Global JSON error handler so Vercel/Express never returns HTML on API errors
app.use((err, _req, res, _next) => {
  console.error('[API Error]', err);
  res.status(500).json({ error: 'Terjadi kesalahan pada server.', detail: err?.message });
});

=======
>>>>>>> 54c92fc990fcecba534e4442f11ba27379c3ba6d
if (process.env.NODE_ENV !== 'test' && !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`NEMU API server running on http://localhost:${PORT}`);
  });
}

export default app;

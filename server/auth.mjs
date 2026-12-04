import crypto from 'node:crypto';
import { getDb } from './db.mjs';

const TOKEN_SECRET = process.env.NEMU_AUTH_SECRET || 'nemu-dev-secret-change-in-prod-2026';
const TOKEN_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

function base64UrlEncode(input) {
  return Buffer.from(input).toString('base64url');
}

function base64UrlDecode(input) {
  return Buffer.from(input, 'base64url').toString('utf8');
}

export function signToken(payload) {
  const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const body = base64UrlEncode(JSON.stringify({ ...payload, exp: Date.now() + TOKEN_TTL_MS }));
  const signature = crypto
    .createHmac('sha256', TOKEN_SECRET)
    .update(`${header}.${body}`)
    .digest('base64url');
  return `${header}.${body}.${signature}`;
}

export function verifyToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [header, body, signature] = parts;
  const expected = crypto
    .createHmac('sha256', TOKEN_SECRET)
    .update(`${header}.${body}`)
    .digest('base64url');

  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(base64UrlDecode(body));
    if (!parsed.exp || Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function authenticate(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;

  if (!token) {
    return res.status(401).json({ error: 'Autentikasi diperlukan. Silakan login terlebih dahulu.' });
  }

  const payload = verifyToken(token);
  if (!payload?.userId) {
    return res.status(401).json({ error: 'Sesi tidak valid atau telah berakhir.' });
  }

  const db = await getDb();
  const stmt = db.prepare('SELECT id, name, email, role, status, created_at FROM users WHERE id = ?');
  stmt.bind([payload.userId]);
  const hasRow = stmt.step();
  const user = hasRow ? stmt.getAsObject() : null;
  stmt.free();

  if (!user) {
    return res.status(401).json({ error: 'Akun tidak ditemukan.' });
  }
  if (user.status !== 'active') {
    return res.status(403).json({ error: 'Akun Anda sedang dinonaktifkan.' });
  }

  req.user = user;
  next();
}

export function authorizeRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Autentikasi diperlukan.' });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        error: 'Akses ditolak. Anda tidak memiliki izin untuk mengakses resource ini.',
      });
    }
    next();
  };
}

import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { getDb, saveDb } from './db.mjs';
import { authenticate, authorizeRoles } from './auth.mjs';

const router = express.Router();

const UPLOAD_DIR = path.resolve(process.cwd(), 'server', 'uploads', 'events');
const MAX_POSTER_BYTES = 3 * 1024 * 1024; // 3MB
const ALLOWED_MIME = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

const VALID_CATEGORIES = [
  'Live Music',
  'Promo Spesial',
  'Entertainment',
  'Gathering',
  'Workshop',
  'Festival',
  'Competition',
  'Anniversary',
  'Grand Opening',
  'Lainnya',
];

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80);
}

function queryAll(db, sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows = [];
  while (stmt.step()) {
    rows.push(stmt.getAsObject());
  }
  stmt.free();
  return rows;
}

function queryOne(db, sql, params = []) {
  const rows = queryAll(db, sql, params);
  return rows[0] || null;
}

function syncCompletedEvents(db) {
  const nowIso = new Date().toISOString();
  db.run(
    `UPDATE events
     SET status = 'completed', updated_at = ?
     WHERE status = 'published' AND end_datetime < ?`,
    [nowIso, nowIso]
  );
}

function validateEventPayload(body) {
  const errors = [];
  const title = String(body.title || '').trim();
  const business_id = String(body.business_id || '').trim();
  const category = String(body.category || '').trim();
  const description = String(body.description || '').trim();
  const start_datetime = String(body.start_datetime || '').trim();
  const end_datetime = String(body.end_datetime || '').trim();
  const location = String(body.location || '').trim();
  const ticket_type = body.ticket_type === 'berbayar' ? 'berbayar' : 'gratis';
  const ticket_price = ticket_type === 'berbayar' ? Number(body.ticket_price ?? 0) : 0;
  const registration_url = body.registration_url ? String(body.registration_url).trim() : '';

  if (!title) errors.push('Nama event wajib diisi.');
  if (!business_id) errors.push('Tempat usaha wajib dipilih.');
  if (!category || !VALID_CATEGORIES.includes(category)) errors.push('Kategori event tidak valid.');
  if (!description) errors.push('Deskripsi event wajib diisi.');
  if (!location) errors.push('Lokasi event wajib diisi.');

  const startMs = Date.parse(start_datetime);
  const endMs = Date.parse(end_datetime);
  if (Number.isNaN(startMs)) errors.push('Tanggal & jam mulai tidak valid.');
  if (Number.isNaN(endMs)) errors.push('Tanggal & jam selesai tidak valid.');
  if (!Number.isNaN(startMs) && !Number.isNaN(endMs) && endMs <= startMs) {
    errors.push('Waktu selesai harus setelah waktu mulai.');
  }

  if (Number.isNaN(ticket_price) || ticket_price < 0) {
    errors.push('Harga tiket tidak boleh negatif.');
  }

  if (registration_url) {
    try {
      const parsed = new URL(registration_url);
      if (!['http:', 'https:'].includes(parsed.protocol)) {
        errors.push('Link pendaftaran harus menggunakan http:// atau https://.');
      }
    } catch {
      errors.push('Format link pendaftaran tidak valid.');
    }
  }

  return {
    errors,
    data: {
      title,
      business_id,
      category,
      description,
      poster: body.poster ? String(body.poster).trim() : null,
      start_datetime,
      end_datetime,
      location,
      ticket_type,
      ticket_price: Math.round(ticket_price),
      registration_url: registration_url || null,
      contact_information: body.contact_information ? String(body.contact_information).trim() : null,
      additional_information: body.additional_information ? String(body.additional_information).trim() : null,
    },
  };
}

// ==========================================
// PUBLIC ENDPOINTS
// ==========================================

// List published events with search & filters
router.get('/events', async (req, res) => {
  const db = await getDb();
  syncCompletedEvents(db);
  saveDb();

  const { q, category, ticket_type, time, date, include_completed } = req.query;
  const conditions = [];
  const params = [];

  if (include_completed === 'true') {
    conditions.push(`e.status IN ('published', 'completed')`);
  } else {
    conditions.push(`e.status = 'published'`);
  }

  if (q && String(q).trim()) {
    const like = `%${String(q).trim().toLowerCase()}%`;
    conditions.push(`(LOWER(e.title) LIKE ? OR LOWER(b.name) LIKE ? OR LOWER(e.category) LIKE ?)`);
    params.push(like, like, like);
  }

  if (category && category !== 'all') {
    conditions.push(`e.category = ?`);
    params.push(String(category));
  }

  if (ticket_type && (ticket_type === 'gratis' || ticket_type === 'berbayar')) {
    conditions.push(`e.ticket_type = ?`);
    params.push(String(ticket_type));
  }

  // Time filters (Asia/Jakarta UTC+7)
  const now = new Date();
  const jakartaOffsetMs = 7 * 60 * 60 * 1000;
  const jakartaNow = new Date(now.getTime() + jakartaOffsetMs);
  const yyyy = jakartaNow.getUTCFullYear();
  const mm = String(jakartaNow.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(jakartaNow.getUTCDate()).padStart(2, '0');
  const todayStr = `${yyyy}-${mm}-${dd}`;

  if (time === 'today') {
    conditions.push(`substr(e.start_datetime, 1, 10) <= ? AND substr(e.end_datetime, 1, 10) >= ?`);
    params.push(todayStr, todayStr);
  } else if (time === 'tomorrow') {
    const tmr = new Date(jakartaNow.getTime() + 86400000);
    const tmrStr = tmr.toISOString().slice(0, 10);
    conditions.push(`substr(e.start_datetime, 1, 10) <= ? AND substr(e.end_datetime, 1, 10) >= ?`);
    params.push(tmrStr, tmrStr);
  } else if (time === 'week') {
    const weekEnd = new Date(jakartaNow.getTime() + 7 * 86400000).toISOString().slice(0, 10);
    conditions.push(`substr(e.start_datetime, 1, 10) <= ? AND substr(e.end_datetime, 1, 10) >= ?`);
    params.push(weekEnd, todayStr);
  } else if (time === 'month') {
    const monthPrefix = `${yyyy}-${mm}`;
    conditions.push(`substr(e.start_datetime, 1, 7) = ?`);
    params.push(monthPrefix);
  } else if (date && /^\d{4}-\d{2}-\d{2}$/.test(String(date))) {
    const d = String(date);
    conditions.push(`substr(e.start_datetime, 1, 10) <= ? AND substr(e.end_datetime, 1, 10) >= ?`);
    params.push(d, d);
  }

  const sql = `
    SELECT e.*, b.name AS business_name, b.slug AS business_slug, b.district AS business_district, b.maps_url AS business_maps_url
    FROM events e
    JOIN businesses b ON e.business_id = b.id
    WHERE ${conditions.join(' AND ')}
    ORDER BY e.start_datetime ASC
  `;

  const events = queryAll(db, sql, params);
  res.json({ events });
});

// Get single published event by slug or id
router.get('/events/:slugOrId', async (req, res) => {
  const db = await getDb();
  syncCompletedEvents(db);
  saveDb();

  const key = String(req.params.slugOrId);
  const event = queryOne(
    db,
    `SELECT e.*, b.name AS business_name, b.slug AS business_slug, b.district AS business_district,
            b.address AS business_address, b.maps_url AS business_maps_url, b.phone AS business_phone
     FROM events e
     JOIN businesses b ON e.business_id = b.id
     WHERE (e.slug = ? OR e.id = ?) AND e.status IN ('published', 'completed')`,
    [key, key]
  );

  if (!event) {
    return res.status(404).json({ error: 'Event tidak ditemukan atau belum dipublikasikan.' });
  }
  res.json({ event });
});

// Get published events for a specific place/business ID
router.get('/places/:placeId/events', async (req, res) => {
  const db = await getDb();
  syncCompletedEvents(db);
  saveDb();

  const placeId = String(req.params.placeId);
  const events = queryAll(
    db,
    `SELECT e.*, b.name AS business_name, b.slug AS business_slug, b.district AS business_district, b.maps_url AS business_maps_url
     FROM events e
     JOIN businesses b ON e.business_id = b.id
     WHERE e.business_id = ? AND e.status = 'published'
     ORDER BY e.start_datetime ASC`,
    [placeId]
  );

  res.json({ events });
});

// ==========================================
// OWNER ENDPOINTS
// ==========================================

// List businesses owned by the logged-in owner
router.get('/owner/businesses', authenticate, authorizeRoles('OWNER', 'USER'), async (req, res) => {
  const db = await getDb();
  const businesses = queryAll(
    db,
    `SELECT id, name, slug, category, district, address, phone, whatsapp, maps_url
     FROM businesses WHERE owner_id = ? ORDER BY name ASC`,
    [req.user.id]
  );
  res.json({ businesses });
});

// Upload event poster (base64 data URL)
router.post('/owner/events/upload-poster', authenticate, authorizeRoles('OWNER', 'USER'), async (req, res) => {
  const { dataUrl } = req.body || {};
  if (!dataUrl || typeof dataUrl !== 'string') {
    return res.status(400).json({ error: 'File poster tidak ditemukan.' });
  }

  const match = dataUrl.match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/);
  if (!match) {
    return res.status(400).json({ error: 'Format poster harus JPG, PNG, atau WEBP.' });
  }

  const mime = match[1];
  const base64Data = match[2];
  const buffer = Buffer.from(base64Data, 'base64');

  if (buffer.length > MAX_POSTER_BYTES) {
    return res.status(400).json({ error: 'Ukuran poster maksimal 3MB.' });
  }

  const ext = ALLOWED_MIME[mime];
  const filename = `poster-${crypto.randomUUID()}.${ext}`;
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  fs.writeFileSync(path.join(UPLOAD_DIR, filename), buffer);

  res.status(201).json({ url: `/uploads/events/${filename}` });
});

// List owner's events
router.get('/owner/events', authenticate, authorizeRoles('OWNER', 'USER'), async (req, res) => {
  const db = await getDb();
  syncCompletedEvents(db);
  saveDb();

  const { status } = req.query;
  const params = [req.user.id];
  let statusClause = '';
  if (status && status !== 'all') {
    statusClause = ' AND e.status = ?';
    params.push(String(status));
  }

  const events = queryAll(
    db,
    `SELECT e.*, b.name AS business_name, b.district AS business_district
     FROM events e
     JOIN businesses b ON e.business_id = b.id
     WHERE e.owner_id = ?${statusClause}
     ORDER BY e.created_at DESC`,
    params
  );

  res.json({ events });
});

// Create event (draft or pending)
router.post('/owner/events', authenticate, authorizeRoles('OWNER', 'USER'), async (req, res) => {
  const { errors, data } = validateEventPayload(req.body || {});
  if (errors.length > 0) {
    return res.status(400).json({ error: errors[0], errors });
  }

  const db = await getDb();
  // Verify ownership of business_id (prevent IDOR), or auto-register frontend-submitted business
  let biz = queryOne(db, 'SELECT id, owner_id FROM businesses WHERE id = ?', [data.business_id]);
  if (!biz && req.body?.business_name) {
    const nowBiz = new Date().toISOString();
    const bizSlug = `${slugify(req.body.business_name)}-${data.business_id.slice(-6)}`;
    db.run(
      `INSERT INTO businesses (id, owner_id, name, slug, category, district, address, description, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.business_id,
        req.user.id,
        String(req.body.business_name).trim(),
        bizSlug,
        'Kafe',
        'Bandar Lampung',
        data.location || 'Bandar Lampung',
        'Usaha terdaftar melalui NEMU',
        nowBiz,
        nowBiz,
      ]
    );
    biz = { id: data.business_id, owner_id: req.user.id };
  }
  if (!biz || biz.owner_id !== req.user.id) {
    return res.status(403).json({ error: 'Anda tidak memiliki akses ke tempat usaha ini.' });
  }

  const requestedStatus = req.body?.status === 'pending' || req.body?.status === 'approved' ? 'approved' : 'draft';
  const id = `evt-${crypto.randomUUID()}`;
  const slug = `${slugify(data.title)}-${id.slice(-6)}`;
  const now = new Date().toISOString();

  db.run(
    `INSERT INTO events (
      id, business_id, owner_id, title, slug, category, description, poster,
      start_datetime, end_datetime, location, ticket_type, ticket_price,
      registration_url, contact_information, additional_information,
      status, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id, data.business_id, req.user.id, data.title, slug, data.category, data.description, data.poster,
      data.start_datetime, data.end_datetime, data.location, data.ticket_type, data.ticket_price,
      data.registration_url, data.contact_information, data.additional_information,
      requestedStatus, now, now
    ]
  );
  saveDb();

  const created = queryOne(
    db,
    `SELECT e.*, b.name AS business_name FROM events e JOIN businesses b ON e.business_id = b.id WHERE e.id = ?`,
    [id]
  );
  res.status(201).json({ event: created });
});

// Update owner's event
router.put('/owner/events/:id', authenticate, authorizeRoles('OWNER', 'USER'), async (req, res) => {
  const db = await getDb();
  const existing = queryOne(db, 'SELECT * FROM events WHERE id = ?', [req.params.id]);
  if (!existing) {
    return res.status(404).json({ error: 'Event tidak ditemukan.' });
  }
  if (existing.owner_id !== req.user.id) {
    return res.status(403).json({ error: 'Anda tidak berhak mengubah event milik owner lain.' });
  }

  const { errors, data } = validateEventPayload(req.body || {});
  if (errors.length > 0) {
    return res.status(400).json({ error: errors[0], errors });
  }

  // Verify ownership of target business_id
  const biz = queryOne(db, 'SELECT id, owner_id FROM businesses WHERE id = ?', [data.business_id]);
  if (!biz || biz.owner_id !== req.user.id) {
    return res.status(403).json({ error: 'Anda tidak memiliki akses ke tempat usaha ini.' });
  }

  // Owner cannot manually set status to published
  let nextStatus = existing.status;
  if (req.body?.status === 'draft') {
    nextStatus = 'draft';
  } else if (req.body?.status === 'pending' || existing.status === 'published' || existing.status === 'rejected') {
    nextStatus = 'pending';
  }

  const now = new Date().toISOString();
  db.run(
    `UPDATE events SET
      business_id = ?, title = ?, category = ?, description = ?, poster = ?,
      start_datetime = ?, end_datetime = ?, location = ?, ticket_type = ?, ticket_price = ?,
      registration_url = ?, contact_information = ?, additional_information = ?,
      status = ?, rejection_reason = CASE WHEN ? = 'pending' THEN NULL ELSE rejection_reason END,
      updated_at = ?
     WHERE id = ? AND owner_id = ?`,
    [
      data.business_id, data.title, data.category, data.description, data.poster,
      data.start_datetime, data.end_datetime, data.location, data.ticket_type, data.ticket_price,
      data.registration_url, data.contact_information, data.additional_information,
      nextStatus, nextStatus, now, existing.id, req.user.id
    ]
  );
  saveDb();

  const updated = queryOne(
    db,
    `SELECT e.*, b.name AS business_name FROM events e JOIN businesses b ON e.business_id = b.id WHERE e.id = ?`,
    [existing.id]
  );
  res.json({ event: updated });
});

// Delete owner's event
router.delete('/owner/events/:id', authenticate, authorizeRoles('OWNER', 'USER'), async (req, res) => {
  const db = await getDb();
  const existing = queryOne(db, 'SELECT id, owner_id FROM events WHERE id = ?', [req.params.id]);
  if (!existing) {
    return res.status(404).json({ error: 'Event tidak ditemukan.' });
  }
  if (existing.owner_id !== req.user.id) {
    return res.status(403).json({ error: 'Anda tidak berhak menghapus event milik owner lain.' });
  }

  db.run('DELETE FROM events WHERE id = ? AND owner_id = ?', [existing.id, req.user.id]);
  saveDb();
  res.json({ message: 'Event berhasil dihapus.' });
});

// ==========================================
// ADMIN ENDPOINTS
// ==========================================

router.get('/admin/events/stats', authenticate, authorizeRoles('ADMIN'), async (_req, res) => {
  const db = await getDb();
  syncCompletedEvents(db);
  saveDb();

  const rows = queryAll(db, `SELECT status, COUNT(*) as count FROM events GROUP BY status`);
  const counts = { total: 0, pending: 0, published: 0, rejected: 0, draft: 0, completed: 0, cancelled: 0 };
  for (const r of rows) {
    counts[r.status] = Number(r.count);
    counts.total += Number(r.count);
  }
  res.json({ stats: counts });
});

router.get('/admin/events', authenticate, authorizeRoles('ADMIN'), async (req, res) => {
  const db = await getDb();
  syncCompletedEvents(db);
  saveDb();

  const { status, q } = req.query;
  const conditions = ['1=1'];
  const params = [];

  if (status && status !== 'all') {
    conditions.push('e.status = ?');
    params.push(String(status));
  }
  if (q && String(q).trim()) {
    const like = `%${String(q).trim().toLowerCase()}%`;
    conditions.push('(LOWER(e.title) LIKE ? OR LOWER(b.name) LIKE ? OR LOWER(u.name) LIKE ?)');
    params.push(like, like, like);
  }

  const events = queryAll(
    db,
    `SELECT e.*, b.name AS business_name, b.district AS business_district, u.name AS owner_name, u.email AS owner_email
     FROM events e
     JOIN businesses b ON e.business_id = b.id
     JOIN users u ON e.owner_id = u.id
     WHERE ${conditions.join(' AND ')}
     ORDER BY e.created_at DESC`,
    params
  );

  res.json({ events });
});

router.post('/admin/events/:id/approve', authenticate, authorizeRoles('ADMIN'), async (req, res) => {
  const db = await getDb();
  const existing = queryOne(db, 'SELECT * FROM events WHERE id = ?', [req.params.id]);
  if (!existing) return res.status(404).json({ error: 'Event tidak ditemukan.' });

  const now = new Date().toISOString();
  db.run(
    `UPDATE events SET status = 'published', rejection_reason = NULL, moderated_by = ?, moderated_at = ?, updated_at = ? WHERE id = ?`,
    [req.user.id, now, now, existing.id]
  );

  db.run(
    `INSERT INTO audit_logs (id, admin_id, action, entity_type, entity_id, summary, reason, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      `log-${crypto.randomUUID()}`,
      req.user.id,
      'APPROVE_EVENT',
      'event',
      existing.id,
      `Menyetujui event "${existing.title}" (${existing.status} -> published)`,
      null,
      now,
    ]
  );
  saveDb();

  const updated = queryOne(db, 'SELECT * FROM events WHERE id = ?', [existing.id]);
  res.json({ event: updated });
});

router.post('/admin/events/:id/reject', authenticate, authorizeRoles('ADMIN'), async (req, res) => {
  const reason = String(req.body?.reason || '').trim();
  if (!reason) {
    return res.status(400).json({ error: 'Alasan penolakan wajib diisi.' });
  }

  const db = await getDb();
  const existing = queryOne(db, 'SELECT * FROM events WHERE id = ?', [req.params.id]);
  if (!existing) return res.status(404).json({ error: 'Event tidak ditemukan.' });

  const now = new Date().toISOString();
  db.run(
    `UPDATE events SET status = 'rejected', rejection_reason = ?, moderated_by = ?, moderated_at = ?, updated_at = ? WHERE id = ?`,
    [reason, req.user.id, now, now, existing.id]
  );

  db.run(
    `INSERT INTO audit_logs (id, admin_id, action, entity_type, entity_id, summary, reason, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      `log-${crypto.randomUUID()}`,
      req.user.id,
      'REJECT_EVENT',
      'event',
      existing.id,
      `Menolak event "${existing.title}" (${existing.status} -> rejected)`,
      reason,
      now,
    ]
  );
  saveDb();

  const updated = queryOne(db, 'SELECT * FROM events WHERE id = ?', [existing.id]);
  res.json({ event: updated });
});

router.patch('/admin/events/:id/status', authenticate, authorizeRoles('ADMIN'), async (req, res) => {
  const nextStatus = String(req.body?.status || '').trim();
  const allowed = ['draft', 'pending', 'published', 'rejected', 'completed', 'cancelled'];
  if (!allowed.includes(nextStatus)) {
    return res.status(400).json({ error: 'Status event tidak valid.' });
  }

  const db = await getDb();
  const existing = queryOne(db, 'SELECT * FROM events WHERE id = ?', [req.params.id]);
  if (!existing) return res.status(404).json({ error: 'Event tidak ditemukan.' });

  const now = new Date().toISOString();
  db.run(
    `UPDATE events SET status = ?, moderated_by = ?, moderated_at = ?, updated_at = ? WHERE id = ?`,
    [nextStatus, req.user.id, now, now, existing.id]
  );

  db.run(
    `INSERT INTO audit_logs (id, admin_id, action, entity_type, entity_id, summary, reason, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      `log-${crypto.randomUUID()}`,
      req.user.id,
      'UPDATE_EVENT_STATUS',
      'event',
      existing.id,
      `Mengubah status event "${existing.title}" (${existing.status} -> ${nextStatus})`,
      req.body?.reason ? String(req.body.reason) : null,
      now,
    ]
  );
  saveDb();

  const updated = queryOne(db, 'SELECT * FROM events WHERE id = ?', [existing.id]);
  res.json({ event: updated });
});

router.delete('/admin/events/:id', authenticate, authorizeRoles('ADMIN'), async (req, res) => {
  const db = await getDb();
  const existing = queryOne(db, 'SELECT * FROM events WHERE id = ?', [req.params.id]);
  if (!existing) return res.status(404).json({ error: 'Event tidak ditemukan.' });

  const now = new Date().toISOString();
  db.run('DELETE FROM events WHERE id = ?', [existing.id]);
  db.run(
    `INSERT INTO audit_logs (id, admin_id, action, entity_type, entity_id, summary, reason, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      `log-${crypto.randomUUID()}`,
      req.user.id,
      'DELETE_EVENT',
      'event',
      existing.id,
      `Menghapus event "${existing.title}"`,
      null,
      now,
    ]
  );
  saveDb();
  res.json({ message: 'Event berhasil dihapus oleh admin.' });
});

export default router;

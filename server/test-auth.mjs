import assert from 'node:assert/strict';
import http from 'node:http';
import app from './index.mjs';

const server = http.createServer(app);

async function request(port, path, options = {}) {
  const res = await fetch(`http://127.0.0.1:${port}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });
  const body = await res.json();
  return { status: res.status, body };
}

server.listen(0, '127.0.0.1', async () => {
  const { port } = server.address();
  try {
    // 1. Health
    const health = await request(port, '/api/health');
    assert.equal(health.status, 200);
    assert.equal(health.body.status, 'ok');

    // 2. Unauthenticated access blocked
    const noAuthOwner = await request(port, '/api/owner/overview');
    assert.equal(noAuthOwner.status, 401);
    const noAuthAdmin = await request(port, '/api/admin/overview');
    assert.equal(noAuthAdmin.status, 401);

    // 3. Register USER (cannot become ADMIN)
    const unique = Date.now();
    const regUser = await request(port, '/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name: 'Test User', email: `user.${unique}@nemu.id`, password: 'password123', role: 'ADMIN' }),
    });
    assert.equal(regUser.status, 201);
    assert.equal(regUser.body.user.role, 'USER');

    // 4. USER cannot access OWNER or ADMIN endpoints
    const userOnOwner = await request(port, '/api/owner/overview', {
      headers: { Authorization: `Bearer ${regUser.body.token}` },
    });
    assert.equal(userOnOwner.status, 403);
    const userOnAdmin = await request(port, '/api/admin/overview', {
      headers: { Authorization: `Bearer ${regUser.body.token}` },
    });
    assert.equal(userOnAdmin.status, 403);

    // 5. Register OWNER
    const regOwner = await request(port, '/api/auth/register-owner', {
      method: 'POST',
      body: JSON.stringify({ name: 'Test Owner', email: `owner.${unique}@nemu.id`, password: 'password123' }),
    });
    assert.equal(regOwner.status, 201);
    assert.equal(regOwner.body.user.role, 'OWNER');

    // 6. OWNER can access OWNER endpoint, blocked from ADMIN endpoint
    const ownerOnOwner = await request(port, '/api/owner/overview', {
      headers: { Authorization: `Bearer ${regOwner.body.token}` },
    });
    assert.equal(ownerOnOwner.status, 200);
    const ownerOnAdmin = await request(port, '/api/admin/overview', {
      headers: { Authorization: `Bearer ${regOwner.body.token}` },
    });
    assert.equal(ownerOnAdmin.status, 403);

    // 7. Seeded ADMIN login & access
    const adminLogin = await request(port, '/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: 'admin@nemu.id', password: 'AdminNemu2026!' }),
    });
    assert.equal(adminLogin.status, 200);
    assert.equal(adminLogin.body.user.role, 'ADMIN');

    const adminOnAdmin = await request(port, '/api/admin/overview', {
      headers: { Authorization: `Bearer ${adminLogin.body.token}` },
    });
    assert.equal(adminOnAdmin.status, 200);

    console.log('ALL PHASE 1 AUTH & AUTHORIZATION TESTS PASSED');
    process.exitCode = 0;
  } catch (err) {
    console.error('TEST FAILED:', err);
    process.exitCode = 1;
  } finally {
    server.close();
  }
});

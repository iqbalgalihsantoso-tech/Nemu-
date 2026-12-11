import assert from 'node:assert/strict';
import http from 'node:http';
import app from './index.mjs';

const server = http.createServer(app);

async function req(port, path, options = {}) {
  const res = await fetch(`http://127.0.0.1:${port}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
  });
  const body = await res.json();
  return { status: res.status, body };
}

server.listen(0, '127.0.0.1', async () => {
  const { port } = server.address();
  try {
    // Login as OWNER, ADMIN, USER
    const ownerLogin = await req(port, '/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: 'owner@nemu.id', password: 'OwnerNemu2026!' }),
    });
    assert.equal(ownerLogin.status, 200);
    const ownerToken = ownerLogin.body.token;

    const adminLogin = await req(port, '/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: 'admin@nemu.id', password: 'AdminNemu2026!' }),
    });
    assert.equal(adminLogin.status, 200);
    const adminToken = adminLogin.body.token;

    // 1. Owner cannot create event for another owner's business (place-3)
    const idorCreate = await req(port, '/api/owner/events', {
      method: 'POST',
      headers: { Authorization: `Bearer ${ownerToken}` },
      body: JSON.stringify({
        title: 'Illegal Event',
        business_id: 'place-3',
        category: 'Live Music',
        description: 'Test',
        start_datetime: '2026-12-20T19:00:00+07:00',
        end_datetime: '2026-12-20T22:00:00+07:00',
        location: 'Jl. Diponegoro',
        ticket_type: 'gratis',
        status: 'pending',
      }),
    });
    assert.equal(idorCreate.status, 403);

    // 2. Owner creates pending event for own business (place-1)
    const createRes = await req(port, '/api/owner/events', {
      method: 'POST',
      headers: { Authorization: `Bearer ${ownerToken}` },
      body: JSON.stringify({
        title: 'Acoustic Night Pahoman',
        business_id: 'place-1',
        category: 'Live Music',
        description: 'Live acoustic setiap Jumat malam.',
        start_datetime: '2026-12-25T19:00:00+07:00',
        end_datetime: '2026-12-25T22:00:00+07:00',
        location: 'Jl. Way Sungkai No. 12, Pahoman',
        ticket_type: 'gratis',
        status: 'pending',
      }),
    });
    assert.equal(createRes.status, 201);
    const eventId = createRes.body.event.id;
    assert.equal(createRes.body.event.status, 'pending');

    // 3. Public does NOT see pending event
    const pubBefore = await req(port, '/api/events');
    assert.equal(pubBefore.status, 200);
    assert.equal(pubBefore.body.events.some((e) => e.id === eventId), false);

    // 4. Admin reject requires reason
    const rejectNoReason = await req(port, `/api/admin/events/${eventId}/reject`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({ reason: '' }),
    });
    assert.equal(rejectNoReason.status, 400);

    // 5. Admin approves event
    const approveRes = await req(port, `/api/admin/events/${eventId}/approve`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(approveRes.status, 200);
    assert.equal(approveRes.body.event.status, 'published');

    // 6. Public & Place-1 see published event; Place-2 does NOT
    const pubAfter = await req(port, '/api/events?q=Acoustic');
    assert.equal(pubAfter.status, 200);
    assert.equal(pubAfter.body.events.some((e) => e.id === eventId), true);

    const place1Events = await req(port, '/api/places/place-1/events');
    assert.equal(place1Events.body.events.some((e) => e.id === eventId), true);

    const place2Events = await req(port, '/api/places/place-2/events');
    assert.equal(place2Events.body.events.some((e) => e.id === eventId), false);

    // 7. Cleanup: Owner deletes test event
    const delRes = await req(port, `/api/owner/events/${eventId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${ownerToken}` },
    });
    assert.equal(delRes.status, 200);

    console.log('ALL EVENT & AGENDA API & PERMISSION TESTS PASSED');
    process.exitCode = 0;
  } catch (err) {
    console.error('TEST FAILED:', err);
    process.exitCode = 1;
  } finally {
    server.close();
  }
});

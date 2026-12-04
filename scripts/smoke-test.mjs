import assert from 'node:assert/strict';

const base = process.env.BASE_URL || 'http://127.0.0.1:3000';

async function request(method, path, body) {
  const res = await fetch(base + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);
  return { status: res.status, data };
}

const seed = await request('GET', '/api/carousel');
assert.equal(seed.status, 200, 'GET /api/carousel harus 200');
const initialCount = seed.data.length;
assert.ok(initialCount > 0, 'seed carousel harus terisi');

const created = await request('POST', '/api/carousel', {
  image: '/ci.webp',
  judul: 'CI',
  subjudul: null,
  urutan: '',
  aktif: '0',
});
assert.equal(created.status, 201, 'POST /api/carousel harus 201');
assert.equal(created.data.urutan, 0, 'urutan kosong harus jadi 0');
assert.equal(created.data.aktif, 0, 'aktif "0" harus jadi 0');

const updated = await request('PUT', `/api/carousel/${created.data.id}`, {
  image: '/ci.webp',
  judul: 'CI 2',
  subjudul: '',
  urutan: '',
  aktif: '1',
});
assert.equal(updated.status, 200, 'PUT /api/carousel harus 200');
assert.equal(updated.data.judul, 'CI 2');
assert.equal(updated.data.aktif, 1);

const deleted = await request('DELETE', `/api/carousel/${created.data.id}`);
assert.equal(deleted.status, 200, 'DELETE /api/carousel harus 200');

const after = await request('GET', '/api/carousel');
assert.equal(after.data.length, initialCount, 'seed tidak boleh dobel');

const users = await request('GET', '/api/users');
assert.equal(users.status, 200, 'GET /api/users harus 200');
assert.ok(users.data.every((user) => !('password' in user)), 'password tidak boleh ikut terkirim');

const login = await request('POST', '/api/auth/login', {
  email: 'ci-admin@example.com',
  password: 'ci-password',
});
assert.equal(login.status, 200, 'login admin harus 200');
assert.equal(login.data.role, 'admin');

console.log('Smoke test OK');

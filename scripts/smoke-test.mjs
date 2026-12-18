import assert from 'node:assert/strict';

const base = process.env.BASE_URL || 'http://127.0.0.1:3000';

async function request(method, path, body, options = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (options.ip) headers['X-Forwarded-For'] = options.ip;
  if (options.cookie) headers['Cookie'] = options.cookie;
  const res = await fetch(base + path, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);
  return { status: res.status, data, cookie: res.headers.get('set-cookie')?.split(';')[0] };
}

const seed = await request('GET', '/api/carousel');
assert.equal(seed.status, 200, 'GET /api/carousel harus 200');
const initialCount = seed.data.length;
assert.ok(initialCount > 0, 'seed carousel harus terisi');

const adminLogin = await request(
  'POST', '/api/auth/login',
  { email: 'ci-admin@example.com', password: 'ci-password' },
  { ip: '198.51.100.1' }
);
assert.equal(adminLogin.status, 200, 'login admin harus 200');
assert.equal(adminLogin.data.role, 'admin');
const admin = adminLogin.cookie;

const editorLogin = await request(
  'POST', '/api/auth/login',
  { email: 'ci-editor@example.com', password: 'ci-password' },
  { ip: '198.51.100.2' }
);
assert.equal(editorLogin.status, 200, 'login editor harus 200');
const editor = editorLogin.cookie;

for (const path of ['/pengumuman/1', '/kegiatan/1', '/galeri/1']) {
  const page = await request('GET', path);
  assert.equal(page.status, 200, `GET ${path} harus 200`);
}
const badId = await request('GET', '/pengumuman/abc');
assert.equal(badId.status, 404, 'id bukan angka harus 404');

const created = await request('POST', '/api/carousel', {
  image: '/ci.webp', judul: 'CI', subjudul: null, urutan: '', aktif: '0',
}, { cookie: admin });
assert.equal(created.status, 201, 'POST /api/carousel harus 201');
assert.equal(created.data.urutan, 0, 'urutan kosong harus jadi 0');
assert.equal(created.data.aktif, 0, 'aktif "0" harus jadi 0');

const updated = await request('PUT', `/api/carousel/${created.data.id}`, {
  image: '/ci.webp', judul: 'CI 2', subjudul: '', urutan: '', aktif: '1',
}, { cookie: admin });
assert.equal(updated.status, 200, 'PUT /api/carousel harus 200');
assert.equal(updated.data.judul, 'CI 2');
assert.equal(updated.data.aktif, 1);

const deleted = await request('DELETE', `/api/carousel/${created.data.id}`, undefined, { cookie: admin });
assert.equal(deleted.status, 200, 'DELETE /api/carousel harus 200');

const after = await request('GET', '/api/carousel');
assert.equal(after.data.length, initialCount, 'seed tidak boleh dobel');

const users = await request('GET', '/api/users', undefined, { cookie: admin });
assert.equal(users.status, 200, 'GET /api/users harus 200');
assert.ok(users.data.every((user) => !('password' in user)), 'password tidak boleh ikut terkirim');

const denied = await request('POST', '/api/users', {
  nama: 'X', email: 'x@example.com', password: 'password123', role: 'admin',
}, { ip: '198.51.100.2', cookie: editor });
assert.equal(denied.status, 403, 'editor tidak boleh membuat user');

const newUser = await request('POST', '/api/users', {
  nama: 'Editor CI', email: 'ci-editor2@example.com', password: 'password123', role: 'editor',
}, { cookie: admin });
assert.equal(newUser.status, 201, 'admin boleh membuat user');
const newLogin = await request('POST', '/api/auth/login', {
  email: 'ci-editor2@example.com', password: 'password123',
}, { ip: '198.51.100.3' });
assert.equal(newLogin.status, 200, 'password user baru harus tersimpan sebagai hash');

for (let i = 0; i < 5; i++) {
  const failed = await request('POST', '/api/auth/login', {
    email: 'ci-admin@example.com', password: 'salah',
  }, { ip: '203.0.113.99' });
  assert.equal(failed.status, 401, `gagal ke-${i + 1} harus 401`);
}
const locked = await request('POST', '/api/auth/login', {
  email: 'ci-admin@example.com', password: 'ci-password',
}, { ip: '203.0.113.99' });
assert.equal(locked.status, 429, 'percobaan ke-6 harus 429');

console.log('Smoke test OK');

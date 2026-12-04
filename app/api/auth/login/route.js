import { cookies } from 'next/headers';
import { SignJWT } from 'jose';
import bcrypt from 'bcryptjs';
import { getUserByEmail } from '../../../../lib/data/users';
import { query } from '../../../../lib/db';

const secret = new TextEncoder().encode(process.env.SESSION_SECRET || 'hmti-secret-key');
const DUMMY_HASH = '$2b$10$1q6SCPf3RdkFOV/Wdhk4VeuZzLZ7ReScGk/snW9G6A7spRfIzaVHK';
const MAX_FAILURES = 5;

function clientIp(request) {
  // x-real-ip dan segmen terakhir XFF diisi proxy, bukan nilai yang bisa dipalsukan klien.
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = request.headers.get('x-real-ip')
    || (forwarded ? forwarded.split(',').at(-1).trim() : null)
    || 'unknown';
  return ip.slice(0, 64);
}

async function getAttempt(ip) {
  const [row] = await query`
    SELECT failed_count, block_level, locked_until FROM login_attempts WHERE ip = ${ip}
  `;
  return row || { locked_until: null };
}

async function recordFailure(ip) {
  await query`
    INSERT INTO login_attempts (ip, failed_count, block_level, locked_until, updated_at)
    VALUES (${ip}, 1, 0, NULL, CURRENT_TIMESTAMP)
    ON CONFLICT (ip) DO UPDATE SET
      failed_count = CASE WHEN login_attempts.failed_count + 1 >= ${MAX_FAILURES}
        THEN 0 ELSE login_attempts.failed_count + 1 END,
      block_level = CASE WHEN login_attempts.failed_count + 1 >= ${MAX_FAILURES}
        THEN login_attempts.block_level + 1 ELSE login_attempts.block_level END,
      locked_until = CASE WHEN login_attempts.failed_count + 1 >= ${MAX_FAILURES}
        THEN CURRENT_TIMESTAMP + make_interval(
          secs => CASE WHEN login_attempts.block_level = 0 THEN 30 ELSE login_attempts.block_level * 300 END
        )
        ELSE login_attempts.locked_until END,
      updated_at = CURRENT_TIMESTAMP
  `;
}

async function clearAttempts(ip) {
  await query`DELETE FROM login_attempts WHERE ip = ${ip}`;
}

export async function POST(request) {
  const ip = clientIp(request);
  const attempt = await getAttempt(ip);

  if (attempt.locked_until && new Date(attempt.locked_until).getTime() > Date.now()) {
    const retryAfter = Math.ceil((new Date(attempt.locked_until).getTime() - Date.now()) / 1000);
    return Response.json(
      { message: `Terlalu banyak percobaan login. Coba lagi dalam ${retryAfter} detik.` },
      { status: 429, headers: { 'Retry-After': String(retryAfter), 'Cache-Control': 'no-store' } }
    );
  }

  const { email, password } = await request.json();
  const user = await getUserByEmail(email);
  // Hash dummy menjaga waktu respons tetap sama untuk email yang tidak ada.
  const valid = await bcrypt.compare(String(password ?? ''), user?.password || DUMMY_HASH);

  if (!user || !valid) {
    await recordFailure(ip);
    return Response.json(
      { message: 'Email atau password salah' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  await clearAttempts(ip);

  const token = await new SignJWT({ id: user.id, nama: user.nama, role: user.role })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('8h')
    .sign(secret);

  const cookieStore = await cookies();
  cookieStore.set('admin_session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 8,
    path: '/',
  });

  return Response.json(
    { message: 'Login berhasil', role: user.role },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}

import { cookies } from 'next/headers';
import { jwtVerify } from 'jose';

const secret = new TextEncoder().encode(process.env.SESSION_SECRET || 'hmti-secret-key');

export async function requireAuth() {
  const cookieStore = await cookies();
  const token = cookieStore.get('admin_session')?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload;
  } catch {
    return null;
  }
}

export function unauthorized() {
  return Response.json({ message: 'Unauthorized' }, { status: 401 });
}

export function forbidden() {
  return Response.json({ message: 'Hanya admin yang bisa mengelola user' }, { status: 403 });
}

import bcrypt from 'bcryptjs';
import { getUsersData, createUser } from '../../../lib/data/users';
import { requireAuth, unauthorized, forbidden } from '../../../lib/auth';

export async function GET() {
  const session = await requireAuth();
  if (!session) return unauthorized();
  if (session.role !== 'admin') return forbidden();
  return Response.json(await getUsersData());
}

export async function POST(request) {
  const session = await requireAuth();
  if (!session) return unauthorized();
  if (session.role !== 'admin') return forbidden();
  const { nama, email, password, role } = await request.json();
  if (!nama || !email || !password) return Response.json({ message: 'Nama, email, dan password wajib diisi' }, { status: 400 });
  if (password.length < 8) return Response.json({ message: 'Password minimal 8 karakter' }, { status: 400 });
  const item = await createUser({ nama, email, password: await bcrypt.hash(password, 10), role });
  return Response.json(item, { status: 201 });
}

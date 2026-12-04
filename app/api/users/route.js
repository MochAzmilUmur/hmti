import { getUsersData, createUser } from '../../../lib/data/users';
import { requireAuth, unauthorized } from '../../../lib/auth';

export async function GET() {
  if (!await requireAuth()) return unauthorized();
  return Response.json(await getUsersData());
}

export async function POST(request) {
  if (!await requireAuth()) return unauthorized();
  const { nama, email, password, role } = await request.json();
  if (!nama || !email || !password) return Response.json({ message: 'Nama, email, dan password wajib diisi' }, { status: 400 });
  const item = await createUser({ nama, email, password, role });
  return Response.json(item, { status: 201 });
}

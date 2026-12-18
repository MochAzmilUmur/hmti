import { getUserById, updateUser, deleteUser } from '../../../../lib/data/users';
import { requireAuth, unauthorized, forbidden } from '../../../../lib/auth';

export async function GET(request, { params }) {
  const session = await requireAuth();
  if (!session) return unauthorized();
  if (session.role !== 'admin') return forbidden();
  const { id } = await params;
  const item = await getUserById(id);
  if (!item) return Response.json({ message: 'Tidak ditemukan' }, { status: 404 });
  return Response.json(item);
}

export async function PUT(request, { params }) {
  const session = await requireAuth();
  if (!session) return unauthorized();
  if (session.role !== 'admin') return forbidden();
  const { id } = await params;
  const body = await request.json();
  const updated = await updateUser(id, body);
  if (!updated) return Response.json({ message: 'Tidak ditemukan' }, { status: 404 });
  return Response.json(updated);
}

export async function DELETE(request, { params }) {
  const session = await requireAuth();
  if (!session) return unauthorized();
  if (session.role !== 'admin') return forbidden();
  const { id } = await params;
  const success = await deleteUser(id);
  if (!success) return Response.json({ message: 'Tidak ditemukan' }, { status: 404 });
  return Response.json({ message: 'Berhasil dihapus' });
}

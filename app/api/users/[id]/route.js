import { getUserById, updateUser, deleteUser } from '../../../../lib/data/users';
import { requireAuth, unauthorized } from '../../../../lib/auth';

export async function GET(request, { params }) {
  if (!await requireAuth()) return unauthorized();
  const { id } = await params;
  const item = await getUserById(id);
  if (!item) return Response.json({ message: 'Tidak ditemukan' }, { status: 404 });
  return Response.json(item);
}

export async function PUT(request, { params }) {
  if (!await requireAuth()) return unauthorized();
  const { id } = await params;
  const body = await request.json();
  const updated = await updateUser(id, body);
  if (!updated) return Response.json({ message: 'Tidak ditemukan' }, { status: 404 });
  return Response.json(updated);
}

export async function DELETE(request, { params }) {
  if (!await requireAuth()) return unauthorized();
  const { id } = await params;
  const success = await deleteUser(id);
  if (!success) return Response.json({ message: 'Tidak ditemukan' }, { status: 404 });
  return Response.json({ message: 'Berhasil dihapus' });
}

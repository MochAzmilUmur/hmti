import { getKegiatanById, updateKegiatan, deleteKegiatan } from '../../../../lib/data/kegiatan';
import { requireAuth, unauthorized } from '../../../../lib/auth';

export async function GET(request, { params }) {
  const { id } = await params;
  const item = await getKegiatanById(id);
  if (!item) return Response.json({ message: 'Tidak ditemukan' }, { status: 404 });
  return Response.json(item);
}

export async function PUT(request, { params }) {
  if (!await requireAuth()) return unauthorized();
  const { id } = await params;
  const body = await request.json();
  const updated = await updateKegiatan(id, body);
  if (!updated) return Response.json({ message: 'Tidak ditemukan' }, { status: 404 });
  return Response.json(updated);
}

export async function DELETE(request, { params }) {
  if (!await requireAuth()) return unauthorized();
  const { id } = await params;
  const success = await deleteKegiatan(id);
  if (!success) return Response.json({ message: 'Tidak ditemukan' }, { status: 404 });
  return Response.json({ message: 'Berhasil dihapus' });
}

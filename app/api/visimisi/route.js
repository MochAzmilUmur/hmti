import { getVisiMisiData, createVisiMisi } from '../../../lib/data/visimisi';
import { requireAuth, unauthorized } from '../../../lib/auth';

export async function GET() {
  return Response.json(await getVisiMisiData());
}

export async function POST(request) {
  if (!await requireAuth()) return unauthorized();
  const { tipe, konten, urutan } = await request.json();
  if (!tipe || !konten) return Response.json({ message: 'Tipe dan konten wajib diisi' }, { status: 400 });
  const item = await createVisiMisi({ tipe, konten, urutan });
  return Response.json(item, { status: 201 });
}

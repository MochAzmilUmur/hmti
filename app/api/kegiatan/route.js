import { getKegiatanData, createKegiatan } from '../../../lib/data/kegiatan';
import { requireAuth, unauthorized } from '../../../lib/auth';

export async function GET() {
  return Response.json(await getKegiatanData());
}

export async function POST(request) {
  if (!await requireAuth()) return unauthorized();
  const { title, description, date, location, image } = await request.json();
  if (!title || !date) return Response.json({ message: 'Field wajib tidak lengkap' }, { status: 400 });
  const item = await createKegiatan({ title, description, date, location, image });
  return Response.json(item, { status: 201 });
}

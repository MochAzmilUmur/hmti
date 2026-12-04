import { getPengumumanData, createPengumuman } from '../../../lib/data/pengumuman';
import { requireAuth, unauthorized } from '../../../lib/auth';

export async function GET() {
  return Response.json(await getPengumumanData());
}

export async function POST(request) {
  if (!await requireAuth()) return unauthorized();
  const { title, content, date, image, status } = await request.json();
  if (!title || !content || !date) return Response.json({ message: 'Field wajib tidak lengkap' }, { status: 400 });
  const item = await createPengumuman({ title, content, date, image, status: status || 'aktif' });
  return Response.json(item, { status: 201 });
}

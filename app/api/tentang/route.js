import { getTentangData, createTentang } from '../../../lib/data/tentang';
import { requireAuth, unauthorized } from '../../../lib/auth';

export async function GET() {
  return Response.json(await getTentangData());
}

export async function POST(request) {
  if (!await requireAuth()) return unauthorized();
  const { paragraf, foto } = await request.json();
  if (!paragraf) return Response.json({ message: 'Paragraf wajib diisi' }, { status: 400 });
  const item = await createTentang({ paragraf, foto });
  return Response.json(item, { status: 201 });
}

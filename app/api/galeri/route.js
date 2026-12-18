import { getGaleriData, createGaleri } from '../../../lib/data/galeri';
import { requireAuth, unauthorized } from '../../../lib/auth';

export async function GET() {
  return Response.json(await getGaleriData());
}

export async function POST(request) {
  if (!await requireAuth()) return unauthorized();
  const { title, description, category, year, image } = await request.json();
  if (!title || !category || !year) {
    return Response.json({ message: 'Field wajib tidak lengkap' }, { status: 400 });
  }
  const item = await createGaleri({ title, description, category, year, image });
  return Response.json(item, { status: 201 });
}

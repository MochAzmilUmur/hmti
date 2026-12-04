import { getPresidentData, createPresident } from '../../../lib/data/president';
import { requireAuth, unauthorized } from '../../../lib/auth';

export async function GET() {
  return Response.json(await getPresidentData());
}

export async function POST(request) {
  if (!await requireAuth()) return unauthorized();
  const { nama, gelar_jabatan, masa_jabatan, foto, motto, visi } = await request.json();
  if (!nama) return Response.json({ message: 'Nama wajib diisi' }, { status: 400 });
  const item = await createPresident({ nama, gelar_jabatan, masa_jabatan, foto, motto, visi });
  return Response.json(item, { status: 201 });
}

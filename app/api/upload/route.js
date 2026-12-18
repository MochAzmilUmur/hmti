import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { randomUUID } from 'crypto';
import { createClient } from '@supabase/supabase-js';
import { requireAuth, unauthorized } from '../../../lib/auth';
import { toWebp } from '../../../lib/image';

const MAX_SIZE = 2 * 1024 * 1024; // 2MB
const MAX_BODY = MAX_SIZE + 256 * 1024; // beri ruang untuk overhead multipart

async function uploadLocal(buffer) {
  const filename = `${randomUUID()}.webp`;
  const uploadDir = join(process.cwd(), 'public', 'uploads');
  await mkdir(uploadDir, { recursive: true });
  await writeFile(join(uploadDir, filename), buffer);
  return `/uploads/${filename}`;
}

async function uploadSupabase(buffer) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );
  const filename = `${randomUUID()}.webp`;
  const { error } = await supabase.storage
    .from('uploads')
    .upload(filename, buffer, { contentType: 'image/webp', cacheControl: '3600' });
  if (error) throw new Error(error.message);
  const { data } = supabase.storage.from('uploads').getPublicUrl(filename);
  return data.publicUrl;
}

export async function POST(request) {
  if (!await requireAuth()) return unauthorized();

  const declared = Number(request.headers.get('content-length') || 0);
  if (declared > MAX_BODY) {
    return Response.json({ message: 'Ukuran file melebihi 2MB' }, { status: 413 });
  }

  const formData = await request.formData();
  const file = formData.get('file');

  if (!file) return Response.json({ message: 'File tidak ditemukan' }, { status: 400 });
  if (file.size > MAX_SIZE) {
    return Response.json({ message: 'Ukuran file melebihi 2MB' }, { status: 413 });
  }

  try {
    const webp = await toWebp(Buffer.from(await file.arrayBuffer()));
    const url = process.env.NODE_ENV === 'development'
      ? await uploadLocal(webp)
      : await uploadSupabase(webp);
    return Response.json({ url });
  } catch (err) {
    const isInputError = /gambar|Format file/i.test(err.message);
    return Response.json({ message: err.message }, { status: isInputError ? 400 : 500 });
  }
}

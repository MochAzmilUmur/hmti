import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { createClient } from '@supabase/supabase-js';
import { requireAuth, unauthorized } from '../../../lib/auth';

const MAX_SIZE = 2 * 1024 * 1024; // 2MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

async function uploadLocal(file, buffer, ext) {
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const uploadDir = join(process.cwd(), 'public', 'uploads');
  await mkdir(uploadDir, { recursive: true });
  await writeFile(join(uploadDir, filename), buffer);
  return `/uploads/${filename}`;
}

async function uploadSupabase(file, buffer, ext) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const { error } = await supabase.storage
    .from('uploads')
    .upload(filename, buffer, { contentType: file.type, cacheControl: '3600' });
  if (error) throw new Error(error.message);
  const { data } = supabase.storage.from('uploads').getPublicUrl(filename);
  return data.publicUrl;
}

export async function POST(request) {
  if (!await requireAuth()) return unauthorized();

  const formData = await request.formData();
  const file = formData.get('file');

  if (!file) return Response.json({ message: 'File tidak ditemukan' }, { status: 400 });
  if (!ALLOWED_TYPES.includes(file.type)) {
    return Response.json({ message: 'Format file tidak didukung. Gunakan JPG, PNG, WebP, atau GIF' }, { status: 400 });
  }
  if (file.size > MAX_SIZE) {
    return Response.json({ message: 'Ukuran file melebihi 2MB' }, { status: 400 });
  }

  const ext = file.name.split('.').pop().toLowerCase();
  const buffer = Buffer.from(await file.arrayBuffer());
  const isLocal = process.env.NODE_ENV === 'development';

  try {
    const url = isLocal
      ? await uploadLocal(file, buffer, ext)
      : await uploadSupabase(file, buffer, ext);
    return Response.json({ url });
  } catch (err) {
    return Response.json({ message: err.message }, { status: 500 });
  }
}

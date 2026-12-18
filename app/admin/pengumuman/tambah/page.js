import AdminForm from '../../../../components/admin/AdminForm';

export const metadata = { title: 'Tambah Pengumuman - Admin HMTI' };

const fields = [
  { name: 'title', label: 'Judul Pengumuman', required: true, placeholder: 'Pendaftaran Anggota Baru...' },
  {
    name: 'content', label: 'Isi Pengumuman', type: 'textarea', required: true, rows: 14,
    placeholder: 'Tulis isi pengumuman...\n\nPisahkan paragraf dengan satu baris kosong.',
    hint: 'Teks ini tampil sebagai isi artikel. Pisahkan paragraf dengan satu baris kosong.',
  },
  { name: 'date', label: 'Tanggal', type: 'date', required: true },
  { name: 'image', label: 'Gambar', type: 'image' },
  {
    name: 'status', label: 'Status', type: 'select', required: true,
    options: [
      { value: 'aktif', label: 'Aktif' },
      { value: 'arsip', label: 'Arsip' },
    ],
  },
];

export default function TambahPengumumanPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Tambah Pengumuman</h1>
        <p className="text-sm text-muted mt-1">Buat pengumuman baru</p>
      </div>
      <div className="bg-paper rounded-xl shadow-card border border-rule p-6">
        <AdminForm
          fields={fields}
          apiEndpoint="/api/pengumuman"
          method="POST"
          redirectTo="/admin/pengumuman"
        />
      </div>
    </div>
  );
}

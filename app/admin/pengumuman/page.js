import Link from 'next/link';
import { getPengumumanData } from '../../../lib/data/pengumuman';
import DeleteButton from '../../../components/admin/DeleteButton';

export const dynamic = 'force-dynamic';

export const metadata = { title: 'Kelola Pengumuman - Admin HMTI' };

export default async function AdminPengumumanPage() {
  const pengumuman = await getPengumumanData();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink">Pengumuman</h1>
          <p className="text-sm text-muted mt-1">{pengumuman.length} pengumuman terdaftar</p>
        </div>
        <Link
          href="/admin/pengumuman/tambah"
          className="flex items-center gap-2 px-4 py-2 bg-brand hover:bg-brand-deep text-brand-ink text-sm font-medium rounded-lg transition-colors"
        >
          <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Tambah Pengumuman
        </Link>
      </div>

      <div className="bg-paper rounded-xl shadow-card border border-rule overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-paper-2 text-left text-muted border-b border-rule">
                <th className="px-6 py-3 font-medium">No</th>
                <th className="px-6 py-3 font-medium">Gambar</th>
                <th className="px-6 py-3 font-medium">Judul</th>
                <th className="px-6 py-3 font-medium">Tanggal</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {pengumuman.map((item, index) => (
                <tr key={item.id} className="hover:bg-paper-2 transition-colors">
                  <td className="px-6 py-4 text-muted">{index + 1}</td>
                  <td className="px-6 py-4">
                    {item.image ? (
                      <img src={item.image} alt={item.title} className="w-10 h-12 object-cover rounded-lg" style={{aspectRatio:'3/4'}} />
                    ) : (
                      <div className="w-10 h-12 rounded-lg bg-paper-2 flex items-center justify-center text-muted">
                        <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-ink">{item.title}</p>
                    <p className="text-xs text-muted mt-0.5 line-clamp-1">{item.content}</p>
                  </td>
                  <td className="px-6 py-4 text-muted">{item.date ? new Date(item.date).toISOString().slice(0, 10) : '-'}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      item.status === 'aktif'
                        ? 'bg-success-soft text-success'
                        : 'bg-paper-2 text-muted'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/pengumuman/${item.id}`}
                        className="text-muted hover:text-brand font-medium transition-colors"
                      >
                        Lihat
                      </Link>
                      <Link
                        href={`/admin/pengumuman/${item.id}/edit`}
                        className="text-brand hover:text-brand-deep font-medium transition-colors"
                      >
                        Edit
                      </Link>
                      <DeleteButton id={item.id} apiPath="/api/pengumuman" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

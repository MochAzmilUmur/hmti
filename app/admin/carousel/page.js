import Link from 'next/link';
import { getCarouselData } from '../../../lib/data/carousel';
import DeleteButton from '../../../components/admin/DeleteButton';

export const dynamic = 'force-dynamic';

export const metadata = { title: 'Carousel - Admin HMTI' };

export default async function AdminCarouselPage() {
  const data = await getCarouselData();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink">Carousel</h1>
          <p className="text-sm text-muted mt-1">{data.length} slide terdaftar</p>
        </div>
        <Link href="/admin/carousel/tambah" className="flex items-center gap-2 px-4 py-2 bg-brand hover:bg-brand-deep text-brand-ink text-sm font-medium rounded-lg transition-colors">
          <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Tambah Slide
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
                <th className="px-6 py-3 font-medium">Subjudul</th>
                <th className="px-6 py-3 font-medium">Urutan</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {data.length === 0 && (
                <tr><td colSpan={7} className="px-6 py-10 text-center text-muted">Belum ada slide</td></tr>
              )}
              {data.map((item, i) => (
                <tr key={item.id} className="hover:bg-paper-2">
                  <td className="px-6 py-4 text-muted">{i + 1}</td>
                  <td className="px-6 py-4">
                    <img src={item.image} alt={item.judul} className="w-20 h-12 object-cover rounded-lg" />
                  </td>
                  <td className="px-6 py-4 font-medium text-ink">{item.judul || '-'}</td>
                  <td className="px-6 py-4 text-muted max-w-xs line-clamp-1">{item.subjudul || '-'}</td>
                  <td className="px-6 py-4 text-muted">{item.urutan}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${item.aktif ? 'bg-success-soft text-success' : 'bg-paper-2 text-muted'}`}>
                      {item.aktif ? 'Aktif' : 'Nonaktif'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Link href={`/admin/carousel/${item.id}/edit`} className="text-brand hover:text-brand-deep font-medium">Edit</Link>
                      <DeleteButton id={item.id} apiPath="/api/carousel" />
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

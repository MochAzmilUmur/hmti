import Link from 'next/link';
import { getTentangData } from '../../../lib/data/tentang';
import DeleteButton from '../../../components/admin/DeleteButton';

export const dynamic = 'force-dynamic';

export const metadata = { title: 'Deskripsi HMTI - Admin HMTI' };

export default async function AdminTentangPage() {
  const data = await getTentangData();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink">Deskripsi HMTI</h1>
          <p className="text-sm text-muted mt-1">{data.length} paragraf terdaftar</p>
        </div>
        <Link href="/admin/tentang/tambah" className="flex items-center gap-2 px-4 py-2 bg-brand hover:bg-brand-deep text-brand-ink text-sm font-medium rounded-lg transition-colors">
          <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Tambah Paragraf
        </Link>
      </div>

      <div className="bg-paper rounded-xl shadow-card border border-rule overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-paper-2 text-left text-muted border-b border-rule">
              <th className="px-6 py-3 font-medium">No</th>
              <th className="px-6 py-3 font-medium">Foto</th>
              <th className="px-6 py-3 font-medium">Paragraf</th>              
              <th className="px-6 py-3 font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rule">
            {data.length === 0 && (
              <tr><td colSpan={4} className="px-6 py-10 text-center text-muted">Belum ada data</td></tr>
            )}
            {data.map((item, i) => (
              <tr key={item.id} className="hover:bg-paper-2">
                <td className="px-6 py-4 text-muted">{i + 1}</td>
                <td className="px-6 py-4">
                  {item.foto ? (
                    <img src={item.foto} alt="foto" className="w-12 h-12 object-cover rounded-lg" />
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-paper-2 flex items-center justify-center text-muted">
                      <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 text-ink-2 max-w-sm line-clamp-2">{item.paragraf}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Link href={`/admin/tentang/${item.id}/edit`} className="text-brand hover:text-brand-deep font-medium">Edit</Link>
                    <DeleteButton id={item.id} apiPath="/api/tentang" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

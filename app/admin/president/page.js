import Link from 'next/link';
import Image from 'next/image';
import { getPresidentData } from '../../../lib/data/president';
import DeleteButton from '../../../components/admin/DeleteButton';

export const dynamic = 'force-dynamic';

export const metadata = { title: 'Kelola President - Admin HMTI' };

export default async function AdminPresidentPage() {
  const presidents = await getPresidentData();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink">President</h1>
          <p className="text-sm text-muted mt-1">{presidents.length} president terdaftar</p>
        </div>
        <Link
          href="/admin/president/tambah"
          className="flex items-center gap-2 px-4 py-2 bg-brand hover:bg-brand-deep text-brand-ink text-sm font-medium rounded-lg transition-colors"
        >
          <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Tambah President
        </Link>
      </div>

      <div className="space-y-4">
        {presidents.length === 0 && (
          <div className="bg-paper rounded-xl border border-rule px-6 py-10 text-center text-muted">
            Belum ada data president
          </div>
        )}
        {presidents.map((item) => (
          <div key={item.id} className="bg-paper rounded-xl shadow-card border border-rule p-6 flex gap-6">
            {/* Foto */}
            <div className="flex-shrink-0">
              {item.foto ? (
                <div className="relative w-24 h-24 rounded-xl overflow-hidden border border-rule">
                  <Image src={item.foto} alt={item.nama} fill className="object-cover" unoptimized />
                </div>
              ) : (
                <div className="w-24 h-24 rounded-xl bg-paper-2 flex items-center justify-center text-brand text-2xl font-bold">
                  {item.nama?.charAt(0)}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              {item.gelar_jabatan && (
                <p className="text-xs text-brand font-medium mb-0.5">{item.gelar_jabatan}</p>
              )}
              <h2 className="text-lg font-bold text-ink">{item.nama}</h2>
              {item.masa_jabatan && (
                <p className="text-sm text-muted mt-0.5">Masa Jabatan {item.masa_jabatan}</p>
              )}
              {item.motto && (
                <p className="text-sm text-ink-2 italic mt-2 line-clamp-2">"{item.motto}"</p>
              )}
              {item.visi && (
                <p className="text-sm text-muted mt-1 line-clamp-2">{item.visi}</p>
              )}
            </div>

            {/* Aksi */}
            <div className="flex flex-col gap-2 flex-shrink-0">
              <Link
                href={`/admin/president/${item.id}/edit`}
                className="px-4 py-1.5 text-sm text-brand hover:text-brand-deep font-medium border border-brand-line rounded-lg hover:bg-paper-2 transition-colors text-center"
              >
                Edit
              </Link>
              <DeleteButton id={item.id} apiPath="/api/president" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

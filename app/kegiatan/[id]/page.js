import { notFound } from 'next/navigation';
import ArticleView from '../../../components/ArticleView';
import { getKegiatanById } from '../../../lib/data/kegiatan';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) return {};
  const item = await getKegiatanById(id);
  if (!item) return {};

  const description = (item.description || '').replace(/\s+/g, ' ').slice(0, 160);
  return {
    title: `${item.title} - HMTI Polteksi`,
    description,
    alternates: { canonical: `/kegiatan/${id}` },
    openGraph: {
      type: 'article',
      url: `/kegiatan/${id}`,
      title: item.title,
      description,
      images: item.image ? [{ url: item.image }] : [],
    },
  };
}

export default async function KegiatanDetailPage({ params }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();

  const item = await getKegiatanById(id);
  if (!item) notFound();

  const tanggal = item.date
    ? new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
    : '';

  return (
    <ArticleView
      backHref="/#activities"
      backLabel="Kembali ke kegiatan"
      title={item.title}
      meta={['Kegiatan', tanggal, item.location].filter(Boolean)}
      image={item.image}
      imageAlt={item.title}
    >
      {item.description}
    </ArticleView>
  );
}

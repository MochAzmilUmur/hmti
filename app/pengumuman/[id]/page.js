import { notFound } from 'next/navigation';
import ArticleView from '../../../components/ArticleView';
import { getPengumumanById } from '../../../lib/data/pengumuman';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) return {};
  const item = await getPengumumanById(id);
  if (!item) return {};

  const description = (item.content || '').replace(/\s+/g, ' ').slice(0, 160);
  return {
    title: `${item.title} - HMTI Polteksi`,
    description,
    alternates: { canonical: `/pengumuman/${id}` },
    openGraph: {
      type: 'article',
      url: `/pengumuman/${id}`,
      title: item.title,
      description,
      images: item.image ? [{ url: item.image }] : [],
    },
  };
}

export default async function PengumumanDetailPage({ params }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();

  const item = await getPengumumanById(id);
  if (!item) notFound();

  const tanggal = item.date
    ? new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
    : '';

  return (
    <ArticleView
      backHref="/#pengumuman"
      backLabel="Kembali ke pengumuman"
      title={item.title}
      meta={['Pengumuman', tanggal]}
      image={item.image}
      imageAlt={item.title}
    >
      {item.content}
    </ArticleView>
  );
}

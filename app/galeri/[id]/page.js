import { notFound } from 'next/navigation';
import ArticleView from '../../../components/ArticleView';
import { getGaleriById } from '../../../lib/data/galeri';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) return {};
  const item = await getGaleriById(id);
  if (!item) return {};

  const description = (item.description || '').replace(/\s+/g, ' ').slice(0, 160);
  return {
    title: `${item.title} - HMTI Polteksi`,
    description,
    alternates: { canonical: `/galeri/${id}` },
    openGraph: {
      type: 'article',
      url: `/galeri/${id}`,
      title: item.title,
      description,
      images: item.image ? [{ url: item.image }] : [],
    },
  };
}

export default async function GaleriDetailPage({ params }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();

  const item = await getGaleriById(id);
  if (!item) notFound();

  return (
    <ArticleView
      backHref="/galeri"
      backLabel="Kembali ke galeri"
      title={item.title}
      meta={['Karya', item.category, item.year]}
      image={item.image}
      imageAlt={item.title}
    >
      {item.description}
    </ArticleView>
  );
}

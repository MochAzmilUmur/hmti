import '../styles/tokens.css';
import '../styles/globals.css';
import '../styles/base.css';

export const metadata = {
  title: 'HMTI Polteksi - Himpunan Mahasiswa Teknologi Informasi',
  description:
    'Website resmi Himpunan Mahasiswa Teknologi Informasi (HMTI) Polteksi. Dapatkan informasi terbaru seputar kegiatan, galeri karya, dan program studi IT di Polteksi.',
  keywords: 'hmti polteksi, teknologi informasi polteksi, himpunan mahasiswa IT, polteksi',
  icons: {
    icon: '/assets/HMTI.webp',
    shortcut: '/assets/HMTI.webp',
    apple: '/assets/HMTI.webp',
  },
  openGraph: {
    title: 'HMTI Polteksi - Teknologi Informasi',
    description: 'Portal resmi mahasiswa Teknologi Informasi Polteksi.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}

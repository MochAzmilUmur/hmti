export default function Footer() {
  const startYear = 2024;
  const currentYear = new Date().getFullYear();
  const yearRange = startYear === currentYear ? `${startYear}` : `${startYear}–${currentYear}`;

  return (
    <footer className="bg-ink text-brand-ink py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-semibold mb-4">HMTI Polteksi</h3>
            <p className="text-brand-soft text-sm">Himpunan Mahasiswa Teknologi Informasi Politeknik Semen Indonesia</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">Informasi Dan Media Sosial</h3>
            <a href="https://www.instagram.com/hmti_polteksi/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-brand-soft hover:text-brand-ink transition-colors duration-300">
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
              </svg>
              <span>hmti_polteksi</span>
            </a>
            <div className="mt-2">
              <a href="mailto:hmtipolteksi@gmail.com" className="inline-flex items-center gap-2 text-brand-soft hover:text-brand-soft transition-colors duration-300">
                <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
                <span className="text-sm">hmtipolteksi@gmail.com</span>
              </a>
            </div>
            <p className="text-brand-soft text-sm mt-2">Telp: (0343) 123456</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">Alamat</h3>
            <p className="text-brand-soft text-sm">
              Politeknik Semen Indonesia<br />
              Jl. Kartini No.25 C, Kesemen, Sukorame, Kec. Gresik, Kabupaten Gresik, Jawa Timur
            </p>
          </div>
        </div>
        <div className="border-t border-rule-dark pt-8 text-center">
          <p className="text-brand-soft text-sm"> Developed With ❤️  by TI COMMUNITY</p>
          <p className="text-brand-soft text-sm"> &copy; {yearRange} HIMPUNAN MAHASISWA TEKNOLOGI INFORMASI POLITEKNIK SEMEN INDONESIA. All rights reserved.</p>

        </div>
      </div>
    </footer>
  );
}

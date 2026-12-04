'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';


const Navbar = () => {
  const activePath = usePathname();
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className={`fixed w-full z-50 transition-colors duration-150 ${scrollPosition > 50 ? 'bg-paper shadow-card py-2' : 'py-4'}`}>
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <div className="flex items-center">
            <img 
              src="/assets/HMTI.webp" 
              alt="Logo HMTI" 
              className="h-12 w-12 object-contain"
            />

        </div>
        
        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8">
          <li>
            <Link 
              href="/" 
              className={`font-medium transition-colors ${
                activePath === '/' 
                  ? (scrollPosition > 50 ? 'text-brand' : 'text-brand-soft') 
                  : (scrollPosition > 50 ? 'text-ink-2 hover:text-brand' : 'text-brand-ink hover:text-brand-soft')
              }`}
            >
              Beranda
            </Link>
          </li>
          <li>
            <Link 
              href="/galeri" 
              className={`font-medium transition-colors ${
                activePath === '/galeri' 
                  ? (scrollPosition > 50 ? 'text-brand' : 'text-brand-soft') 
                  : (scrollPosition > 50 ? 'text-ink-2 hover:text-brand' : 'text-brand-ink hover:text-brand-soft')
              }`}
            >
              Galeri Karya
            </Link>
          </li>
          <li>
            <a 
              href="https://smb.polteksi.ac.id/" 
              target="_blank"
              rel="noopener noreferrer"
              className={`font-medium transition-colors ${scrollPosition > 50 ? 'text-ink-2 hover:text-brand' : 'text-brand-ink hover:text-brand-soft'}`}
            >
              Informasi Pendaftaran Mahasiswa
            </a>
          </li>
        </ul>
        
        {/* Mobile Menu Button */}
        <button 
          onClick={toggleMenu}
          aria-label={isMenuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={isMenuOpen}
          className={`md:hidden ${scrollPosition > 50 ? 'text-brand-deep' : 'text-brand-ink'}`}
        >
          <svg aria-hidden="true" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      
      {/* Mobile Menu */}
      <div className={`md:hidden absolute left-0 right-0 top-full bg-paper shadow-lift transition-[opacity,transform] duration-200 ease-out ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'}`}>
        <div className="container mx-auto px-4 py-3">
          <ul className="space-y-3">
            <li>
              <Link 
                href="/" 
                className={`block py-2 transition-colors ${
                  activePath === '/' 
                    ? 'text-brand font-semibold' 
                    : 'text-ink-2 hover:text-brand'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Beranda
              </Link>
            </li>
            <li>
              <Link 
                href="/galeri" 
                className={`block py-2 transition-colors ${
                  activePath === '/galeri' 
                    ? 'text-brand font-semibold' 
                    : 'text-ink-2 hover:text-brand'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Galeri Karya
              </Link>
            </li>
            <li>
              <a 
                href="https://smb.polteksi.ac.id/" 
                target="_blank"
                rel="noopener noreferrer"
                className="block py-2 transition-colors text-ink-2 hover:text-brand"
                onClick={() => setIsMenuOpen(false)}
              >
                Informasi Pendaftaran Mahasiswa
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
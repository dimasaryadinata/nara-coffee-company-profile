import React, { useEffect, useState } from 'react';
import { Coffee, Menu, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/naraData';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Tentang Kami', href: '#tentang-kami' },
  { label: 'Produk dan Harga', href: '#produk-harga' },
  { label: 'Foto Galeri', href: '#galeri' },
  { label: 'Lokasi', href: '#lokasi' },
  { label: 'Kontak', href: '#kontak' },
];

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappDirect = buildWhatsAppUrl(
    'Halo NARA COFFEE! Saya ingin memesan minuman.'
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-2.5' : 'py-4'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Navigasi utama"
          className={`flex items-center justify-between rounded-full border transition-all duration-500 px-4 py-2.5 sm:px-6 ${
            scrolled
              ? 'border-[#E6DFD5]/90 bg-[#FBF9F6]/90 shadow-[0_12px_36px_-14px_rgba(28,24,21,0.12)] backdrop-blur-xl'
              : 'border-[#E6DFD5]/60 bg-[#FBF9F6]/75 backdrop-blur-md'
          }`}
        >
          {/* Brand Logo */}
          <a
            href="#home"
            className="group flex items-center gap-2.5 text-[#1C1815] focus:outline-none"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1C1815] text-[#FBF9F6] transition-transform duration-300 group-hover:scale-105">
              <Coffee className="h-4 w-4 stroke-[1.8]" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-[15px] font-bold tracking-[0.14em] uppercase">
                NARA
              </span>
              <span className="font-mono text-[10px] tracking-[0.22em] text-[#635B53] uppercase">
                Coffee
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-5 lg:flex xl:gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative whitespace-nowrap text-[13px] font-medium text-[#635B53] transition-colors duration-200 hover:text-[#1C1815] after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#C86D44] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Buka keranjang pesanan"
              className="relative flex h-10 items-center gap-1.5 rounded-full border border-[#E6DFD5] bg-[#FBF9F6] px-3.5 text-sm font-medium text-[#1C1815] transition-all duration-200 hover:border-[#C86D44]/50 hover:bg-[#F4EFEA] cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 text-[#1C1815]" />
              <span className="hidden sm:inline text-xs font-semibold">
                Keranjang
              </span>
              {cartCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C86D44] px-1.5 font-mono text-[11px] font-medium text-white">
                  {cartCount}
                </span>
              )}
            </button>

            <a
              href={whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-[#1C1815] px-4 py-2.5 text-xs font-semibold text-[#FBF9F6] transition-all duration-300 hover:bg-[#5F7458] hover:shadow-md sm:inline-flex"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Pesan WA</span>
            </a>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E6DFD5] bg-[#FBF9F6] text-[#1C1815] lg:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="mt-2 rounded-3xl border border-[#E6DFD5] bg-[#FBF9F6]/95 p-5 shadow-xl backdrop-blur-xl lg:hidden">
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl px-4 py-3 text-sm font-semibold text-[#1C1815] transition-colors hover:bg-[#F4EFEA]"
                >
                  {link.label}
                </a>
              ))}
              <div className="my-2 h-px bg-[#E6DFD5]" />
              <div className="flex items-center justify-between px-4 py-1 text-xs text-[#635B53]">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#5F7458] animate-pulse-dot" />
                  Buka Setiap Hari • 07.00 – 22.00 WIB
                </span>
              </div>
              <a
                href={whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5F7458] py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#4e6148]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Pesan via WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

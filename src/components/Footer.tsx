import React, { useState } from 'react';
import {
  ArrowRight,
  Camera,
  Check,
  Coffee,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  OPERATING_HOURS,
  SAMPLE_LOCATION,
  SOCIAL_LINKS,
} from '../data/naraData';
import { Reveal } from './Reveal';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const whatsappUrl = buildWhatsAppUrl(
    'Halo NARA COFFEE! Saya ingin memesan kopi atau bertanya mengenai menu.'
  );

  return (
    <footer className="bg-[#1C1815] text-[#FBF9F6]">
      {/* Final Editorial Callout Band */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-8 rounded-[30px] border border-white/10 bg-white/[0.03] p-8 sm:p-12 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C86D44]">
                  NARA COFFEE — Good Coffee, Better Moments.
                </span>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Siap menikmati racikan{' '}
                  <span className="font-serif italic font-normal text-[#C86D44]">
                    hari ini?
                  </span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#E6DFD5]/75 sm:text-base">
                  Kunjungi bar kami atau pesan lebih dulu lewat WhatsApp agar
                  minuman Anda siap setibanya Anda di NARA COFFEE.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#5F7458] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#4e6148]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Pesan via WhatsApp</span>
                </a>
                <a
                  href="#produk-harga"
                  className="inline-flex items-center rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-[#FBF9F6] transition-colors hover:bg-white/10"
                >
                  Lihat Menu
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FBF9F6] text-[#1C1815]">
                <Coffee className="h-4 w-4 stroke-[1.8]" />
              </span>
              <div className="flex flex-col leading-none">
                <span className="text-[15px] font-bold tracking-[0.14em] uppercase">
                  NARA
                </span>
                <span className="font-mono text-[10px] tracking-[0.22em] text-[#E6DFD5]/60 uppercase">
                  Coffee
                </span>
              </div>
            </div>
            <p className="mt-4 font-serif text-lg italic text-[#C86D44]">
              Good Coffee, Better Moments.
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#E6DFD5]/70">
              Kedai kopi modern dengan kopi spesialti, matcha seremonial, dan
              beragam sajian non-kopi dalam suasana hangat yang nyaman.
            </p>
            <div className="mt-5 flex items-start gap-2 text-xs text-[#E6DFD5]/75">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C86D44]" />
              <span>
                {SAMPLE_LOCATION.label}: {SAMPLE_LOCATION.address}
              </span>
            </div>
          </div>

          {/* Navigation & Hours */}
          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#E6DFD5]/50">
                Navigasi
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#E6DFD5]/80">
                <li>
                  <a href="#home" className="transition-colors hover:text-[#C86D44]">
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#tentang-kami"
                    className="transition-colors hover:text-[#C86D44]"
                  >
                    Tentang Kami
                  </a>
                </li>
                <li>
                  <a
                    href="#produk-harga"
                    className="transition-colors hover:text-[#C86D44]"
                  >
                    Produk dan Harga
                  </a>
                </li>
                <li>
                  <a href="#galeri" className="transition-colors hover:text-[#C86D44]">
                    Foto Galeri
                  </a>
                </li>
                <li>
                  <a href="#lokasi" className="transition-colors hover:text-[#C86D44]">
                    Lokasi
                  </a>
                </li>
                <li>
                  <a href="#kontak" className="transition-colors hover:text-[#C86D44]">
                    Kontak
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#E6DFD5]/50">
                Jam Buka
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#E6DFD5]/80">
                {OPERATING_HOURS.map((item) => (
                  <li key={item.day}>
                    <span className="block text-xs text-[#E6DFD5]/50">
                      {item.day}
                    </span>
                    <span className="font-mono text-xs sm:text-sm">
                      {item.hours}
                    </span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-6 font-mono text-xs uppercase tracking-widest text-[#E6DFD5]/50">
                Sosial Media
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#E6DFD5]/80">
                {SOCIAL_LINKS.map((s) => (
                  <li key={s.platform}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C86D44]"
                    >
                      <Camera className="h-3 w-3 text-[#C86D44]" />
                      <span>
                        {s.platform}: {s.handle}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#E6DFD5]/50">
              Info Menu &amp; Promo
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#E6DFD5]/75">
              Dapatkan kabar terbaru seputar rilis biji kopi musiman, menu
              non-kopi terbaru, dan promo spesial NARA COFFEE.
            </p>

            {subscribed ? (
              <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-[#5F7458]/40 bg-[#5F7458]/15 px-4 py-3 text-sm text-[#E6DFD5]">
                <Check className="h-4 w-4 text-[#5F7458]" />
                <span>Terima kasih! Email Anda telah terdaftar.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-5 flex gap-2">
                <label htmlFor="footer-email" className="sr-only">
                  Alamat email
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-[#FBF9F6] placeholder:text-[#E6DFD5]/40 focus:border-[#C86D44] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Daftar info menu"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C86D44] text-white transition-colors hover:bg-[#b55e37] cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#E6DFD5]/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} NARA COFFEE. Seluruh hak cipta
            dilindungi.
          </p>
          <p className="font-serif italic text-sm text-[#E6DFD5]/70">
            Good Coffee, Better Moments.
          </p>
        </div>
      </div>
    </footer>
  );
};

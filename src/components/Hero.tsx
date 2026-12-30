import React from 'react';
import {
  ArrowRight,
  Clock,
  Coffee,
  Leaf,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/naraData';
import { Reveal } from './Reveal';

export const Hero: React.FC = () => {
  const whatsappOrderUrl = buildWhatsAppUrl(
    'Halo NARA COFFEE! Saya ingin pesan kopi atau minuman non-kopi.'
  );

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      {/* Subtle architectural ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full bg-gradient-to-br from-[#C86D44]/10 via-[#E6DFD5]/30 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-[#5F7458]/10 via-[#F4EFEA]/50 to-transparent blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <Reveal delay={40}>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E6DFD5] bg-[#F4EFEA]/85 px-4 py-1.5 text-xs font-medium text-[#635B53]">
                <span className="h-2 w-2 rounded-full bg-[#5F7458] animate-pulse-dot" />
                <span className="font-mono tracking-wider uppercase text-[11px] text-[#1C1815]">
                  NARA COFFEE • Buka Setiap Hari
                </span>
                <span className="hidden text-[#E6DFD5] sm:inline">|</span>
                <span className="hidden sm:inline text-[#635B53]">
                  Mulai 07.00 WIB
                </span>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <h1 className="mt-7 text-[2.75rem] font-semibold leading-[1.06] tracking-[-0.03em] text-[#1C1815] sm:text-[3.75rem] lg:text-[4.25rem]">
                Good Coffee,{' '}
                <span className="font-serif italic font-normal text-[#C86D44]">
                  Better Moments.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#635B53] sm:text-lg">
                NARA COFFEE menghadirkan pengalaman minum kopi dan sajian
                non-kopi berkualitas dalam ruang yang tenang dan hangat. Nikmati
                espresso single-origin, seduhan manual V60, hingga matcha
                seremonial untuk menemani setiap momen berharga Anda.
              </p>
            </Reveal>

            <Reveal delay={280}>
              <div className="mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4">
                <a
                  href="#produk-harga"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#1C1815] px-7 py-4 text-sm font-semibold text-[#FBF9F6] shadow-sm transition-all duration-300 hover:bg-[#C86D44] hover:shadow-lg"
                >
                  <span>Lihat Produk &amp; Harga</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>

                <a
                  href={whatsappOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[#5F7458]/40 bg-[#5F7458] px-7 py-4 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#4c5e46] hover:shadow-md"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Pesan via WhatsApp</span>
                </a>
              </div>
            </Reveal>

            {/* Quick Proof Strip */}
            <Reveal delay={360}>
              <div className="mt-12 grid grid-cols-3 gap-4 border-t border-[#E6DFD5] pt-8 sm:max-w-lg">
                <div>
                  <div className="flex items-center gap-1.5 font-mono text-lg font-medium text-[#1C1815] sm:text-xl">
                    <span>Rp 29rb</span>
                    <Coffee className="h-4 w-4 text-[#C86D44]" />
                  </div>
                  <p className="mt-1 text-xs leading-snug text-[#635B53]">
                    Mulai dari harga bersahabat
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 font-mono text-lg font-medium text-[#1C1815] sm:text-xl">
                    <span>50/50</span>
                    <Leaf className="h-4 w-4 text-[#5F7458]" />
                  </div>
                  <p className="mt-1 text-xs leading-snug text-[#635B53]">
                    Kopi &amp; Non-Kopi pilihan
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 font-mono text-lg font-medium text-[#1C1815] sm:text-xl">
                    <span>22.00</span>
                    <Clock className="h-4 w-4 text-[#C86D44]" />
                  </div>
                  <p className="mt-1 text-xs leading-snug text-[#635B53]">
                    Buka hingga malam hari
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Photography Showcase */}
          <div className="lg:col-span-6">
            <Reveal variant="scale" delay={180}>
              <div className="relative">
                {/* Main Cafe Architectural Photo */}
                <div className="relative overflow-hidden rounded-[28px] border border-[#E6DFD5] bg-[#F4EFEA] shadow-[0_32px_64px_-24px_rgba(28,24,21,0.18)]">
                  <img
                    src="/images/hero-cafe.jpg"
                    alt="Interior kedai NARA COFFEE dengan cahaya matahari hangat dan meja kayu ek"
                    className="h-[380px] w-full object-cover transition-transform duration-700 hover:scale-[1.03] sm:h-[500px] lg:h-[560px]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#1C1815]/45 via-[#1C1815]/10 to-transparent"
                  />
                </div>

                {/* Floating Now Pouring Glass Card */}
                <div className="animate-float absolute bottom-4 left-4 right-4 sm:bottom-7 sm:left-7 sm:right-auto sm:max-w-[335px]">
                  <div className="rounded-2xl border border-white/40 bg-[#FBF9F6]/92 p-4 shadow-[0_20px_40px_-15px_rgba(28,24,21,0.22)] backdrop-blur-xl">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-widest text-[#C86D44]">
                        <Sparkles className="h-3 w-3" />
                        Sajian Hari Ini
                      </span>
                      <span className="rounded-full bg-[#5F7458]/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#5F7458]">
                        Fresh Roast
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-semibold text-[#1C1815]">
                      Aceh Gayo Single Origin &amp; Uji Matcha Cloud
                    </p>
                    <p className="mt-1 text-xs text-[#635B53]">
                      Seduhan kopi yang bersih berdampingan dengan teh hijau
                      seremonial lembut.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

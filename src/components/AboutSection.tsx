import React from 'react';
import { Clock, Coffee, HeartHandshake, Leaf, Sparkles, Wifi } from 'lucide-react';
import { OPERATING_HOURS } from '../data/naraData';
import { Reveal } from './Reveal';

export const AboutSection: React.FC = () => {
  return (
    <section id="tentang-kami" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#C86D44]">
                Tentang Kami
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#1C1815] sm:text-5xl">
                Lebih dari sekadar kedai kopi—ruang untuk{' '}
                <span className="font-serif italic font-normal text-[#C86D44]">
                  momen terbaik
                </span>{' '}
                Anda.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#635B53] sm:text-base">
              Berangkat dari keyakinan sederhana bahwa secangkir minuman yang
              diracik tulus mampu mengubah suasana hari. NARA COFFEE memadukan
              biji kopi pilihan Nusantara, teh seremonial Jepang, dan interior
              yang nyaman untuk bekerja maupun bersantai.
            </p>
          </div>
        </Reveal>

        {/* Bento Grid */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Card 1: Kopi Spesialti & Manual Brew (Span 7) */}
          <Reveal delay={60} className="lg:col-span-7">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-[#E6DFD5] bg-[#F4EFEA] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-20px_rgba(28,24,21,0.14)] sm:flex-row">
              <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FBF9F6] text-[#C86D44] shadow-xs">
                    <Coffee className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold tracking-tight text-[#1C1815]">
                    Biji Pilihan &amp; Seduhan Presisi
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#635B53]">
                    Kami bekerja langsung dengan roaster lokal untuk menyangrai
                    biji Aceh Gayo, Flores, dan Ethiopia setiap minggu. Diseduh
                    sebagai espresso lembut maupun manual brew V60 yang bersih.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {['Single Origin', 'Fresh Roast', 'Susu Nabati & Sapi'].map(
                    (note) => (
                      <span
                        key={note}
                        className="rounded-full border border-[#E6DFD5] bg-[#FBF9F6] px-3 py-1 font-mono text-[11px] text-[#635B53]"
                      >
                        {note}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="relative h-64 w-full shrink-0 overflow-hidden sm:h-auto sm:w-[46%]">
                <img
                  src="/images/espresso-craft.jpg"
                  alt="Menuang susu hangat ke dalam cangkir keramik espresso NARA COFFEE"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </article>
          </Reveal>

          {/* Card 2: Sajian Non-Kopi Premium (Span 5) */}
          <Reveal delay={140} className="lg:col-span-5">
            <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-[#E6DFD5] bg-[#FBF9F6] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-20px_rgba(28,24,21,0.14)]">
              <div className="relative h-56 overflow-hidden">
                <img
                  src="/images/matcha-signature.jpg"
                  alt="Uji Matcha Cloud Latte dan Hojicha Latte di meja kayu"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#FBF9F6]/90 px-3 py-1 font-mono text-[11px] font-medium text-[#5F7458] backdrop-blur-md">
                  <Leaf className="h-3.5 w-3.5" />
                  Sajian Non-Kopi
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-[#1C1815]">
                    Matcha Seremonial &amp; Botani
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#635B53]">
                    Tidak sedang ingin minum kopi? Menu non-kopi kami diracik
                    dengan standar yang sama: Uji Matcha asli, Kyoto Hojicha,
                    Black Sesame, hingga Spiced Chai tanpa kafein.
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-3 text-xs font-medium text-[#5F7458]">
                  <span>Bahan alami pilihan</span>
                  <span>•</span>
                  <span>Manis seimbang</span>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Card 3: Suasana Hangat & Nyaman (Span 5) */}
          <Reveal delay={180} className="lg:col-span-5">
            <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-[#E6DFD5] bg-[#FBF9F6] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-20px_rgba(28,24,21,0.14)]">
              <div className="relative h-56 overflow-hidden">
                <img
                  src="/images/study-lounge.jpg"
                  alt="Sudut duduk nyaman dengan kursi kayu ek dan pencahayaan hangat"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#1C1815]/85 px-3 py-1 font-mono text-[11px] text-[#FBF9F6] backdrop-blur-md">
                  <Wifi className="h-3.5 w-3.5 text-[#C86D44]" />
                  Wi-Fi Cepat &amp; Stopkontak
                </span>
              </div>

              <div className="p-7">
                <h3 className="text-2xl font-semibold tracking-tight text-[#1C1815]">
                  Nyaman untuk Bekerja &amp; Berbincang
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#635B53]">
                  Desain ruang yang memadukan kayu ek hangat, pencahayaan
                  lembut, serta alunan musik akustik. Ideal untuk bertemu rekan,
                  membaca buku, atau menyelesaikan pekerjaan dengan tenang.
                </p>
                <div className="mt-5 flex flex-wrap gap-3 text-xs font-medium text-[#1C1815]">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4EFEA] px-3 py-1.5">
                    <HeartHandshake className="h-3.5 w-3.5 text-[#C86D44]" />
                    Pelayanan ramah
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4EFEA] px-3 py-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-[#5F7458]" />
                    Area indoor &amp; semi-outdoor
                  </span>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Card 4: Filosofi & Jam Operasional (Span 7) */}
          <Reveal delay={240} className="lg:col-span-7">
            <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] bg-[#1C1815] p-8 text-[#FBF9F6] shadow-[0_24px_54px_-20px_rgba(28,24,21,0.4)] sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#C86D44]/20 blur-3xl"
              />

              <div className="relative">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 font-mono text-[11px] uppercase tracking-widest text-[#E6DFD5]">
                    <Clock className="h-3.5 w-3.5 text-[#C86D44]" />
                    Filosofi &amp; Jam Buka
                  </span>
                  <span className="rounded-full bg-[#5F7458]/20 px-3 py-1 font-mono text-xs text-[#9dc492]">
                    Good Coffee, Better Moments.
                  </span>
                </div>

                <h3 className="mt-7 max-w-lg text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  Menemani dari kopi pagi hingga{' '}
                  <span className="font-serif italic font-normal text-[#C86D44]">
                    obrolan malam.
                  </span>
                </h3>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#E6DFD5]/80 sm:text-base">
                  Kami buka setiap hari agar Anda selalu punya tempat singgah
                  yang dapat diandalkan. Pesan langsung di bar atau manfaatkan
                  layanan pemesanan WhatsApp untuk ambil di tempat tanpa antre.
                </p>
              </div>

              <div className="relative mt-8 grid gap-4 border-t border-white/10 pt-7 sm:grid-cols-3">
                {OPERATING_HOURS.map((item) => (
                  <div key={item.day}>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#E6DFD5]/60">
                      {item.day}
                    </span>
                    <p className="mt-1 font-mono text-base font-medium text-[#FBF9F6] sm:text-lg">
                      {item.hours}
                    </p>
                  </div>
                ))}
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#E6DFD5]/60">
                    Dine-In &amp; Takeaway
                  </span>
                  <p className="mt-1 font-mono text-base font-medium text-[#C86D44] sm:text-lg">
                    Siap Tiap Hari
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

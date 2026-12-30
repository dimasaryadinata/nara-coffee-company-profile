import React from 'react';
import { Clock, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { OPERATING_HOURS, SAMPLE_LOCATION } from '../data/naraData';
import { Reveal } from './Reveal';

export const LocationSection: React.FC = () => {
  return (
    <section id="lokasi" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#C86D44]">
                Lokasi
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#1C1815] sm:text-5xl">
                Temukan kami &amp;{' '}
                <span className="font-serif italic font-normal text-[#C86D44]">
                  singgah sejenak.
                </span>
              </h2>
            </div>

            <span className="inline-flex items-center gap-2 self-start rounded-full border border-[#C86D44]/30 bg-[#C86D44]/10 px-4 py-1.5 font-mono text-xs font-medium text-[#C86D44] md:self-auto">
              <MapPin className="h-3.5 w-3.5" />
              {SAMPLE_LOCATION.label}: Kemang, Jakarta Selatan
            </span>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Info Card */}
          <Reveal delay={80} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-[28px] border border-[#E6DFD5] bg-[#F4EFEA]/80 p-7 sm:p-9">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#FBF9F6] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#5F7458]">
                  <span className="h-2 w-2 rounded-full bg-[#5F7458] animate-pulse-dot" />
                  {SAMPLE_LOCATION.label}
                </div>

                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-[#1C1815]">
                  {SAMPLE_LOCATION.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#635B53] sm:text-base">
                  {SAMPLE_LOCATION.address}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#635B53]">
                  {SAMPLE_LOCATION.landmark}
                </p>

                {/* Operating Hours Box */}
                <div className="mt-7 rounded-2xl border border-[#E6DFD5] bg-[#FBF9F6] p-5">
                  <div className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-[#C86D44]">
                    <Clock className="h-4 w-4" />
                    <span>Jam Operasional</span>
                  </div>
                  <div className="mt-4 space-y-2.5">
                    {OPERATING_HOURS.map((item) => (
                      <div
                        key={item.day}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-[#635B53]">{item.day}</span>
                        <span className="font-mono font-medium text-[#1C1815]">
                          {item.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={SAMPLE_LOCATION.mapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1C1815] px-6 py-3.5 text-sm font-semibold text-[#FBF9F6] transition-all duration-300 hover:bg-[#C86D44]"
                >
                  <Navigation className="h-4 w-4" />
                  <span>Petunjuk Arah Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Embedded Google Maps */}
          <Reveal delay={160} className="lg:col-span-7">
            <div className="relative h-[360px] overflow-hidden rounded-[28px] border border-[#E6DFD5] bg-[#F4EFEA] shadow-[0_24px_48px_-20px_rgba(28,24,21,0.14)] sm:h-[440px] lg:h-full lg:min-h-[440px]">
              {/* Clear Sample Location Badge Overlay */}
              <div className="pointer-events-none absolute top-4 left-4 z-10 rounded-full border border-[#E6DFD5] bg-[#FBF9F6]/95 px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#1C1815] shadow-sm backdrop-blur-md">
                Peta Google Maps ({SAMPLE_LOCATION.label})
              </div>

              <iframe
                title="Peta Lokasi Contoh NARA COFFEE di Jl. Kemang Raya, Jakarta Selatan"
                src={SAMPLE_LOCATION.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

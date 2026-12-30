import React from 'react';
import { Coffee, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/naraData';
import { Reveal } from './Reveal';

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      aria-label="Testimoni Pelanggan"
      className="border-t border-[#E6DFD5] bg-[#F4EFEA]/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#C86D44]">
                Cerita Pengunjung
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#1C1815] sm:text-5xl">
                Disukai penikmat kopi &amp;{' '}
                <span className="font-serif italic font-normal text-[#5F7458]">
                  sajian non-kopi.
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-3 self-start rounded-full border border-[#E6DFD5] bg-[#FBF9F6] px-4 py-2.5 shadow-xs md:self-auto">
              <div className="flex items-center gap-0.5 text-[#C86D44]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <span className="font-mono text-xs font-medium text-[#1C1815]">
                4.9 / 5.0
              </span>
              <span className="text-xs text-[#635B53]">dari 640+ ulasan</span>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => {
            const avatarBg =
              item.accentColor === 'matcha'
                ? 'bg-[#5F7458] text-white'
                : item.accentColor === 'terracotta'
                ? 'bg-[#C86D44] text-white'
                : 'bg-[#1C1815] text-[#FBF9F6]';

            return (
              <Reveal key={item.id} delay={idx * 90} className="flex">
                <figure className="flex w-full flex-col justify-between rounded-[26px] border border-[#E6DFD5] bg-[#FBF9F6] p-7 transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_22px_44px_-20px_rgba(28,24,21,0.14)] sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Quote className="h-6 w-6 shrink-0 text-[#C86D44]/40" />
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4EFEA] px-3 py-1 font-mono text-[10px] font-medium text-[#635B53]">
                        <Coffee className="h-3 w-3 text-[#C86D44]" />
                        {item.favoriteDrink}
                      </span>
                    </div>

                    <blockquote className="mt-6 text-[15px] leading-relaxed text-[#1C1815]">
                      “{item.quote}”
                    </blockquote>
                  </div>

                  <figcaption className="mt-8 flex items-center gap-3.5 border-t border-[#E6DFD5]/80 pt-5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold ${avatarBg}`}
                    >
                      {item.initials}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#1C1815]">
                        {item.name}
                      </div>
                      <div className="text-xs text-[#635B53]">{item.role}</div>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

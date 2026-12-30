import React, { useEffect, useState } from 'react';
import { Camera, Expand, X } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryPhoto } from '../data/naraData';
import { Reveal } from './Reveal';

export const GallerySection: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    if (!selectedPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPhoto]);

  return (
    <section id="galeri" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#C86D44]">
                Foto Galeri
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#1C1815] sm:text-5xl">
                Cuplikan suasana &amp;{' '}
                <span className="font-serif italic font-normal text-[#C86D44]">
                  racikan harian
                </span>{' '}
                kami.
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#E6DFD5] bg-[#F4EFEA]/80 px-4 py-2 text-xs font-medium text-[#635B53]">
              <Camera className="h-4 w-4 text-[#C86D44]" />
              <span>Klik foto untuk memperbesar</span>
            </div>
          </div>
        </Reveal>

        {/* Responsive Editorial Grid */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_PHOTOS.map((photo, index) => (
            <Reveal
              key={photo.id}
              delay={index * 70}
              className={photo.span === 'wide' ? 'sm:col-span-2 lg:col-span-2' : ''}
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(photo)}
                className="group relative block h-full w-full overflow-hidden rounded-[24px] border border-[#E6DFD5] bg-[#F4EFEA] text-left shadow-xs transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-20px_rgba(28,24,21,0.18)] cursor-pointer"
              >
                <div className="relative h-64 w-full overflow-hidden sm:h-72 lg:h-80">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1C1815]/75 via-[#1C1815]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                  />

                  <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#FBF9F6]/85 text-[#1C1815] opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <h3 className="text-lg font-semibold text-[#FBF9F6]">
                      {photo.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#E6DFD5]/85 sm:text-sm">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={() => setSelectedPhoto(null)}
            className="absolute inset-0 bg-[#1C1815]/80 backdrop-blur-sm"
          />
          <div className="relative z-10 w-full max-w-4xl overflow-hidden rounded-[28px] border border-white/15 bg-[#1C1815] shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Tutup pratinjau foto"
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#FBF9F6] text-[#1C1815] shadow-md transition-colors hover:bg-[#C86D44] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              className="max-h-[72vh] w-full object-cover"
            />
            <div className="flex flex-col justify-between gap-2 p-6 text-[#FBF9F6] sm:flex-row sm:items-center">
              <div>
                <h3 className="text-xl font-semibold">{selectedPhoto.title}</h3>
                <p className="mt-1 text-sm text-[#E6DFD5]/80">
                  {selectedPhoto.caption}
                </p>
              </div>
              <span className="font-mono text-xs text-[#C86D44]">
                NARA COFFEE Gallery
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

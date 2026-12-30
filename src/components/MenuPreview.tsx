import React, { useMemo, useState } from 'react';
import { Check, Coffee, Leaf, MessageCircle, Plus, Sparkles } from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatRupiah,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
} from '../data/naraData';
import { Reveal } from './Reveal';

interface MenuPreviewProps {
  onAddToTray: (item: MenuItem) => void;
}

const CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: 'all', label: 'Semua Menu' },
  { id: 'coffee', label: 'Kopi & Espresso' },
  { id: 'non-coffee', label: 'Non-Kopi & Matcha' },
  { id: 'seasonal', label: 'Seasonal' },
];

export const MenuPreview: React.FC<MenuPreviewProps> = ({ onAddToTray }) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleAdd = (item: MenuItem) => {
    onAddToTray(item);
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 1200);
  };

  return (
    <section
      id="produk-harga"
      className="relative border-y border-[#E6DFD5] bg-[#F4EFEA]/55 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Controls */}
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#C86D44]">
                Produk dan Harga
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#1C1815] sm:text-5xl">
                Pilihan kopi &amp;{' '}
                <span className="font-serif italic font-normal text-[#5F7458]">
                  non-kopi
                </span>{' '}
                terbaik kami.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#635B53] sm:text-base">
                Semua minuman diracik segar saat dipesan. Tersedia pilihan susu
                sapi segar maupun susu oat. Tambahkan ke keranjang atau pesan
                langsung melalui WhatsApp.
              </p>
            </div>

            {/* Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter menu berdasarkan kategori"
              className="inline-flex flex-wrap gap-1.5 rounded-full border border-[#E6DFD5] bg-[#FBF9F6] p-1.5 shadow-xs"
            >
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 sm:text-sm cursor-pointer ${
                      isActive
                        ? 'bg-[#1C1815] text-[#FBF9F6] shadow-xs'
                        : 'text-[#635B53] hover:bg-[#F4EFEA] hover:text-[#1C1815]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Menu Grid */}
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {filteredItems.map((item, idx) => {
            const isAdded = justAddedId === item.id;
            const isNonCoffee = item.caffeine !== 'Berkafein';
            const directWaUrl = buildWhatsAppUrl(
              `Halo NARA COFFEE! Saya ingin pesan 1x ${item.name} (${formatRupiah(
                item.price
              )}).`
            );

            return (
              <Reveal key={item.id} delay={idx * 45}>
                <article className="group flex h-full flex-col justify-between rounded-[22px] border border-[#E6DFD5] bg-[#FBF9F6] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C86D44]/40 hover:shadow-[0_18px_36px_-18px_rgba(28,24,21,0.12)] sm:p-7">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${
                            isNonCoffee
                              ? 'bg-[#5F7458]/12 text-[#5F7458]'
                              : 'bg-[#C86D44]/12 text-[#C86D44]'
                          }`}
                        >
                          {isNonCoffee ? (
                            <Leaf className="h-3 w-3" />
                          ) : (
                            <Coffee className="h-3 w-3" />
                          )}
                          {item.caffeine}
                        </span>

                        <span className="font-mono text-[11px] text-[#635B53]">
                          {item.temperature}
                        </span>

                        {item.badge && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#E6DFD5] bg-[#F4EFEA] px-2.5 py-0.5 text-[10px] font-semibold text-[#1C1815]">
                            <Sparkles className="h-2.5 w-2.5 text-[#C86D44]" />
                            {item.badge}
                          </span>
                        )}
                      </div>

                      <span className="shrink-0 font-mono text-base font-semibold text-[#1C1815] sm:text-lg">
                        {formatRupiah(item.price)}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#1C1815] transition-colors group-hover:text-[#C86D44]">
                      {item.name}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#635B53]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6DFD5]/80 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {item.notes.map((note) => (
                        <span
                          key={note}
                          className="rounded-full bg-[#F4EFEA] px-2.5 py-1 font-mono text-[11px] text-[#635B53]"
                        >
                          {note}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={directWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`Pesan ${item.name} via WhatsApp`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#5F7458]/35 bg-[#5F7458]/10 px-3.5 py-2 text-xs font-semibold text-[#5F7458] transition-colors hover:bg-[#5F7458] hover:text-white"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>WA</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => handleAdd(item)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                          isAdded
                            ? 'bg-[#5F7458] text-white'
                            : 'bg-[#1C1815] text-[#FBF9F6] hover:bg-[#C86D44]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Ditambahkan</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" />
                            <span>Tambah</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

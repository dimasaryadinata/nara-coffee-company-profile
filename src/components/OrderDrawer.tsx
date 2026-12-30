import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, formatRupiah, MenuItem } from '../data/naraData';

export interface CartEntry {
  item: MenuItem;
  quantity: number;
  milk: string;
}

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  entries: CartEntry[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onUpdateMilk: (id: string, milk: string) => void;
  onClearCart: () => void;
}

const MILK_OPTIONS = ['Susu Oat', 'Susu Segar', 'Tanpa Susu'];

export const OrderDrawer: React.FC<OrderDrawerProps> = ({
  isOpen,
  onClose,
  entries,
  onUpdateQuantity,
  onUpdateMilk,
  onClearCart,
}) => {
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setOrderPlaced(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = entries.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );

  const handleCheckoutWhatsApp = () => {
    const lines = entries.map(
      (e) =>
        `- ${e.quantity}x ${e.item.name} (${e.milk}) — ${formatRupiah(
          e.item.price * e.quantity
        )}`
    );
    const message = [
      'Halo NARA COFFEE! Saya ingin memesan:',
      ...lines,
      `Total: ${formatRupiah(subtotal)}`,
      '',
      'Mohon konfirmasi kesiapan pesanan saya. Terima kasih!',
    ].join('\n');

    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
    setOrderPlaced(true);
    onClearCart();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang Pesanan NARA COFFEE"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#1C1815]/45 backdrop-blur-xs transition-opacity"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E6DFD5] bg-[#FBF9F6] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E6DFD5] px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#C86D44]" />
            <h2 className="text-lg font-semibold text-[#1C1815]">
              Keranjang Pesanan
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup keranjang"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6DFD5] bg-[#F4EFEA] text-[#1C1815] transition-colors hover:bg-[#1C1815] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {orderPlaced ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#5F7458]/15 text-[#5F7458]">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-2xl font-semibold text-[#1C1815]">
                Pesanan diteruskan ke WhatsApp!
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#635B53]">
                Silakan kirim pesan WhatsApp yang telah disiapkan agar tim
                barista NARA COFFEE langsung memproses pesanan Anda.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-7 rounded-full bg-[#1C1815] px-7 py-3 text-sm font-semibold text-[#FBF9F6] transition-colors hover:bg-[#C86D44] cursor-pointer"
              >
                Kembali ke Beranda
              </button>
            </div>
          ) : entries.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F4EFEA] text-[#635B53]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#1C1815]">
                Keranjang masih kosong
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-[#635B53]">
                Pilih kopi atau minuman non-kopi favorit Anda dari menu Produk
                dan Harga untuk memesan via WhatsApp.
              </p>
              <a
                href="#produk-harga"
                onClick={onClose}
                className="mt-6 rounded-full border border-[#1C1815]/20 bg-[#F4EFEA] px-6 py-2.5 text-sm font-semibold text-[#1C1815] transition-colors hover:bg-[#1C1815] hover:text-[#FBF9F6]"
              >
                Lihat Produk &amp; Harga
              </a>
            </div>
          ) : (
            <div className="space-y-4">
              {entries.map(({ item, quantity, milk }) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#E6DFD5] bg-white p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-semibold text-[#1C1815]">
                        {item.name}
                      </h4>
                      <span className="font-mono text-xs text-[#635B53]">
                        {formatRupiah(item.price * quantity)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 rounded-full border border-[#E6DFD5] bg-[#F4EFEA] px-2 py-1">
                      <button
                        type="button"
                        aria-label={`Kurangi jumlah ${item.name}`}
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="flex h-6 w-6 items-center justify-center rounded-full text-[#1C1815] hover:bg-white cursor-pointer"
                      >
                        {quantity === 1 ? (
                          <Trash2 className="h-3 w-3 text-[#C86D44]" />
                        ) : (
                          <Minus className="h-3 w-3" />
                        )}
                      </button>
                      <span className="w-4 text-center font-mono text-xs font-semibold">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Tambah jumlah ${item.name}`}
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="flex h-6 w-6 items-center justify-center rounded-full text-[#1C1815] hover:bg-white cursor-pointer"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  {/* Pilihan Susu */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {MILK_OPTIONS.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => onUpdateMilk(item.id, m)}
                        className={`rounded-full px-2.5 py-1 font-mono text-[10px] transition-colors cursor-pointer ${
                          milk === m
                            ? 'bg-[#1C1815] text-[#FBF9F6]'
                            : 'bg-[#F4EFEA] text-[#635B53] hover:text-[#1C1815]'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {entries.length > 0 && !orderPlaced && (
          <div className="border-t border-[#E6DFD5] bg-[#F4EFEA]/60 px-6 py-5">
            <div className="flex items-center justify-between text-base font-semibold text-[#1C1815]">
              <span>Total Pesanan</span>
              <span className="font-mono text-lg">{formatRupiah(subtotal)}</span>
            </div>
            <button
              type="button"
              onClick={handleCheckoutWhatsApp}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5F7458] py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#4e6148] cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Kirim Pesanan via WhatsApp</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};

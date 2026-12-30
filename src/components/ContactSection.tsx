import React, { useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Clock,
  MessageCircle,
  Send,
  Share2,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  OPERATING_HOURS,
  SOCIAL_LINKS,
  WHATSAPP_DISPLAY,
} from '../data/naraData';
import { Reveal } from './Reveal';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const whatsappQuickOrder = buildWhatsAppUrl(
    'Halo NARA COFFEE! Saya ingin memesan kopi / minuman untuk diambil atau diantar.'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSent(true);
  };

  const handleSendViaWhatsApp = () => {
    const text = `Halo NARA COFFEE!\nNama: ${name || '-'}\nNo. HP: ${
      phone || '-'
    }\nPesan/Pesanan: ${message || 'Ingin bertanya tentang menu.'}`;
    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="kontak"
      className="border-t border-[#E6DFD5] bg-[#F4EFEA]/45 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#C86D44]">
              Kontak &amp; Pemesanan
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#1C1815] sm:text-5xl">
              Pesan cepat via WhatsApp atau{' '}
              <span className="font-serif italic font-normal text-[#5F7458]">
                hubungi kami.
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#635B53] sm:text-base">
              Ingin memesan minuman lebih awal, reservasi meja, atau kerja sama
              acara? Tim barista kami siap melayani setiap hari.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left WhatsApp & Social Card */}
          <Reveal delay={80} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-[28px] bg-[#1C1815] p-8 text-[#FBF9F6] shadow-[0_24px_54px_-20px_rgba(28,24,21,0.38)] sm:p-9">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#C86D44]">
                  <MessageCircle className="h-3.5 w-3.5" />
                  Layanan WhatsApp Resmi
                </span>

                <h3 className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl">
                  Pesan langsung tanpa antre
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#E6DFD5]/75">
                  Chat langsung ke nomor WhatsApp NARA COFFEE untuk pemesanan
                  pickup maupun pertanyaan seputar menu harian.
                </p>

                <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#E6DFD5]/60">
                    Nomor WhatsApp (Placeholder)
                  </span>
                  <p className="mt-1 font-mono text-xl font-semibold text-[#FBF9F6]">
                    {WHATSAPP_DISPLAY}
                  </p>
                </div>

                <a
                  href={whatsappQuickOrder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#5F7458] px-6 py-4 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#4e6148]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Pesan Sekarang via WhatsApp</span>
                </a>
              </div>

              {/* Operating Hours & Social Media */}
              <div className="mt-8 space-y-5 border-t border-white/10 pt-6">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#E6DFD5]/60">
                    <Clock className="h-3.5 w-3.5 text-[#C86D44]" />
                    <span>Jam Operasional</span>
                  </div>
                  <div className="mt-2 space-y-1 text-sm text-[#E6DFD5]/90">
                    {OPERATING_HOURS.map((item) => (
                      <div
                        key={item.day}
                        className="flex items-center justify-between"
                      >
                        <span>{item.day}</span>
                        <span className="font-mono">{item.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#E6DFD5]/60">
                    <Share2 className="h-3.5 w-3.5 text-[#C86D44]" />
                    <span>Media Sosial</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {SOCIAL_LINKS.map((social) => (
                      <a
                        key={social.platform}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[#FBF9F6] transition-colors hover:border-[#C86D44] hover:text-[#C86D44]"
                      >
                        <Camera className="h-3 w-3" />
                        <span>
                          {social.platform}: {social.handle}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Message Form */}
          <Reveal delay={160} className="lg:col-span-7">
            <div className="flex h-full flex-col justify-center rounded-[28px] border border-[#E6DFD5] bg-[#FBF9F6] p-7 sm:p-10">
              {sent ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#5F7458]/15 text-[#5F7458]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold text-[#1C1815]">
                    Terima kasih, {name}!
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#635B53]">
                    Pesan Anda telah kami catat. Jika ingin balasan lebih cepat,
                    Anda juga dapat langsung meneruskannya ke WhatsApp kami.
                  </p>
                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleSendViaWhatsApp}
                      className="inline-flex items-center gap-2 rounded-full bg-[#5F7458] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4e6148] cursor-pointer"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Kirim ke WhatsApp</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setName('');
                        setPhone('');
                        setMessage('');
                      }}
                      className="rounded-full border border-[#E6DFD5] bg-[#F4EFEA] px-6 py-3 text-sm font-semibold text-[#1C1815] transition-colors hover:bg-[#1C1815] hover:text-white cursor-pointer"
                    >
                      Tulis Pesan Baru
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight text-[#1C1815]">
                      Kirim Pesan atau Pertanyaan
                    </h3>
                    <p className="mt-1 text-sm text-[#635B53]">
                      Tanyakan ketersediaan biji kopi, pemesanan acara, atau
                      reservasi meja.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[11px] uppercase tracking-wider text-[#635B53]"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Nadia Kusuma"
                        className="mt-1.5 w-full rounded-xl border border-[#E6DFD5] bg-white px-4 py-3 text-sm text-[#1C1815] placeholder:text-[#635B53]/50 focus:border-[#C86D44] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block font-mono text-[11px] uppercase tracking-wider text-[#635B53]"
                      >
                        Nomor WhatsApp / Telepon
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="0812-xxxx-xxxx"
                        className="mt-1.5 w-full rounded-xl border border-[#E6DFD5] bg-white px-4 py-3 text-sm text-[#1C1815] placeholder:text-[#635B53]/50 focus:border-[#C86D44] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#635B53]"
                    >
                      Pesan / Detail Pesanan
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Halo NARA COFFEE, saya ingin memesan..."
                      className="mt-1.5 w-full rounded-2xl border border-[#E6DFD5] bg-white px-4 py-3 text-sm text-[#1C1815] placeholder:text-[#635B53]/50 focus:border-[#C86D44] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1C1815] px-6 py-3.5 text-sm font-semibold text-[#FBF9F6] transition-all hover:bg-[#C86D44] cursor-pointer sm:flex-none"
                    >
                      <Send className="h-4 w-4" />
                      <span>Kirim Pesan</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleSendViaWhatsApp}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#5F7458]/40 bg-[#5F7458]/10 px-6 py-3.5 text-sm font-semibold text-[#5F7458] transition-all hover:bg-[#5F7458] hover:text-white cursor-pointer sm:flex-none"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Lanjut ke WhatsApp</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

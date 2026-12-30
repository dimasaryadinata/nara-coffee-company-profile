import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { MenuPreview } from './components/MenuPreview';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { LocationSection } from './components/LocationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CartEntry, OrderDrawer } from './components/OrderDrawer';
import { buildWhatsAppUrl, MenuItem } from './data/naraData';

export function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [isTrayOpen, setIsTrayOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const progress = Math.min(
        100,
        Math.max(0, (window.scrollY / docHeight) * 100)
      );
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleAddToTray = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      const noMilkByDefault =
        item.id.includes('yuzu') || item.id.includes('v60');
      return [
        ...prev,
        {
          item,
          quantity: 1,
          milk: noMilkByDefault ? 'Tanpa Susu' : 'Susu Oat',
        },
      ];
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.item.id === id
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleUpdateMilk = (id: string, milk: string) => {
    setCart((prev) =>
      prev.map((entry) =>
        entry.item.id === id ? { ...entry, milk } : entry
      )
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const totalItems = cart.reduce((acc, entry) => acc + entry.quantity, 0);

  const floatingWaUrl = buildWhatsAppUrl(
    'Halo NARA COFFEE! Saya ingin memesan minuman.'
  );

  return (
    <div className="relative min-h-screen bg-[#FBF9F6] text-[#1C1815]">
      {/* Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 z-[60] h-[2.5px] bg-gradient-to-r from-[#C86D44] to-[#5F7458] transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <Navbar cartCount={totalItems} onOpenCart={() => setIsTrayOpen(true)} />

      <main>
        <Hero />
        <AboutSection />
        <MenuPreview onAddToTray={handleAddToTray} />
        <GallerySection />
        <TestimonialsSection />
        <LocationSection />
        <ContactSection />
      </main>

      <Footer />

      {/* Floating WhatsApp Quick Order Button */}
      <a
        href={floatingWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Pesan cepat via WhatsApp"
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#5F7458] px-4 py-3 text-xs font-semibold text-white shadow-[0_14px_30px_-8px_rgba(28,24,21,0.35)] transition-all duration-300 hover:scale-105 hover:bg-[#4e6148] sm:right-7 sm:bottom-7 sm:px-5 sm:py-3.5 sm:text-sm"
      >
        <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" />
        <span className="hidden sm:inline">Pesan via WhatsApp</span>
        <span className="sm:hidden">WhatsApp</span>
      </a>

      {/* Interactive Order Drawer */}
      <OrderDrawer
        isOpen={isTrayOpen}
        onClose={() => setIsTrayOpen(false)}
        entries={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onUpdateMilk={handleUpdateMilk}
        onClearCart={handleClearCart}
      />
    </div>
  );
}

export default App;

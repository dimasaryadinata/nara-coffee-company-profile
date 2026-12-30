export type MenuCategory = 'all' | 'coffee' | 'non-coffee' | 'seasonal';

export type CaffeineLevel = 'Berkafein' | 'Rendah Kafein' | 'Tanpa Kafein';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'all'>;
  price: number;
  description: string;
  notes: string[];
  caffeine: CaffeineLevel;
  temperature: 'Panas / Dingin' | 'Dingin' | 'Panas';
  badge?: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  span?: 'tall' | 'wide' | 'normal';
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  favoriteDrink: string;
  initials: string;
  accentColor: 'terracotta' | 'matcha' | 'umber';
}

export const WHATSAPP_NUMBER = '6281234567890';
export const WHATSAPP_DISPLAY = '+62 812-3456-7890';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

export const OPERATING_HOURS = [
  { day: 'Senin – Jumat', hours: '07.00 – 22.00 WIB' },
  { day: 'Sabtu – Minggu', hours: '08.00 – 23.00 WIB' },
];

export const SAMPLE_LOCATION = {
  label: 'Lokasi Contoh',
  name: 'NARA COFFEE Flagship Bar',
  address: 'Jl. Kemang Raya No. 48, Bangka, Mampang Prapatan, Jakarta Selatan 12730',
  landmark: 'Bersebelahan dengan Taman Kemang, parkir mobil & motor tersedia.',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Jl.+Kemang+Raya,+Jakarta+Selatan&output=embed',
  mapsDirectUrl:
    'https://www.google.com/maps/search/?api=1&query=Jl.+Kemang+Raya+Jakarta+Selatan',
};

export const SOCIAL_LINKS = [
  {
    platform: 'Instagram',
    handle: '@naracoffee.id',
    url: 'https://instagram.com/naracoffee.id',
  },
  {
    platform: 'TikTok',
    handle: '@naracoffee.id',
    url: 'https://tiktok.com/@naracoffee.id',
  },
  {
    platform: 'WhatsApp',
    handle: WHATSAPP_DISPLAY,
    url: buildWhatsAppUrl(
      'Halo NARA COFFEE, saya ingin bertanya atau memesan menu.'
    ),
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'nara-oat-cortado',
    name: 'NARA Velvet Oat Cortado',
    category: 'coffee',
    price: 38000,
    description:
      'Double ristretto biji pilihan Aceh Gayo & Ethiopia dipadukan dengan susu oat lembut yang di-steam sempurna. Seimbang dan creamy.',
    notes: ['Cokelat Hitam', 'Hazelnut', 'Halus'],
    caffeine: 'Berkafein',
    temperature: 'Panas / Dingin',
    badge: 'Favorit Bar',
  },
  {
    id: 'kyoto-matcha-cloud',
    name: 'Uji Matcha Cloud Latte',
    category: 'non-coffee',
    price: 42000,
    description:
      'Matcha seremonial grade Uji yang dikocok langsung dengan chasen, dituangkan di atas susu oat dingin dan foam vanila gurih.',
    notes: ['Umami Segar', 'Vanila Ringan', 'Lembut'],
    caffeine: 'Rendah Kafein',
    temperature: 'Dingin',
    badge: 'Terlaris',
  },
  {
    id: 'single-origin-v60',
    name: 'Manual Brew V60 Single Origin',
    category: 'coffee',
    price: 35000,
    description:
      'Seduhan manual presisi pada suhu 93°C menggunakan biji Toraja atau Flores pilihan untuk karakter buah yang bersih dan aromatik.',
    notes: ['Buah Tropis', 'Gula Aren', 'Aromatik'],
    caffeine: 'Berkafein',
    temperature: 'Panas / Dingin',
  },
  {
    id: 'roasted-hojicha-latte',
    name: 'Kyoto Roasted Hojicha Latte',
    category: 'non-coffee',
    price: 39000,
    description:
      'Teh hijau panggang khas Kyoto dengan aroma karamel dan cokelat panggang yang menenangkan—nikmat diminum pagi hingga malam.',
    notes: ['Karamel Panggang', 'Malt', 'Menenangkan'],
    caffeine: 'Rendah Kafein',
    temperature: 'Panas / Dingin',
    badge: 'Pilihan Sore',
  },
  {
    id: 'kopi-susu-nara',
    name: 'Es Kopi Susu Gula Aren NARA',
    category: 'coffee',
    price: 29000,
    description:
      'Racikan khas Nusantara: espresso house blend segar, susu pilihan, dan sirup gula aren organik buatan sendiri yang legit tanpa rasa enek.',
    notes: ['Gula Aren Asli', 'Creamy', 'Bold'],
    caffeine: 'Berkafein',
    temperature: 'Dingin',
    badge: 'Klasik Lokal',
  },
  {
    id: 'yuzu-espresso-tonic',
    name: 'Yuzu Blossom Espresso Tonic',
    category: 'seasonal',
    price: 44000,
    description:
      'Espresso floral yang dituang perlahan di atas air tonik dingin dan perasan yuzu segar dengan sentuhan daun rosemary.',
    notes: ['Sitrus Yuzu', 'Segar Berkarbonasi', 'Floral'],
    caffeine: 'Berkafein',
    temperature: 'Dingin',
    badge: 'Seasonal',
  },
  {
    id: 'cardamom-honey-chai',
    name: 'Spiced Cardamom Oat Chai',
    category: 'non-coffee',
    price: 36000,
    description:
      'Seduhan rempah kapulaga hijau, jahe segar, kayu manis, dan madu hutan bersama susu oat hangat—100% bebas kafein.',
    notes: ['Kapulaga', 'Jahe Hangat', 'Madu Alami'],
    caffeine: 'Tanpa Kafein',
    temperature: 'Panas / Dingin',
  },
  {
    id: 'black-sesame-creme',
    name: 'Black Sesame Oat Cream',
    category: 'seasonal',
    price: 42000,
    description:
      'Pasta wijen hitam panggang yang gurih dipadukan dengan susu oat dingin bertekstur beludru. Tersedia tanpa kopi atau dengan ekstra espresso.',
    notes: ['Wijen Panggang', 'Gurih Manis', 'Velvety'],
    caffeine: 'Tanpa Kafein',
    temperature: 'Panas / Dingin',
    badge: 'Menu Terbatas',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g1',
    src: '/images/hero-cafe.jpg',
    alt: 'Interior kedai kopi NARA COFFEE dengan meja kayu ek dan bar batu travertine',
    title: 'Ruang Bar & Meja Kayu Ek',
    caption: 'Cahaya pagi alami dan suasana tenang untuk menikmati kopi.',
    span: 'wide',
  },
  {
    id: 'g2',
    src: '/images/pour-over-bar.jpg',
    alt: 'Barista menyeduh kopi manual brew V60 di bar batu travertine',
    title: 'Seduhan Manual V60',
    caption: 'Setiap cangkir diseduh segar sesuai karakter biji pilihan.',
  },
  {
    id: 'g3',
    src: '/images/matcha-signature.jpg',
    alt: 'Uji Matcha Cloud Latte dan Hojicha Latte dingin di atas meja kayu',
    title: 'Koleksi Matcha & Non-Kopi',
    caption: 'Teh hijau seremonial Uji dan hojicha panggang autentik.',
  },
  {
    id: 'g4',
    src: '/images/espresso-craft.jpg',
    alt: 'Proses menuang susu oat lembut ke dalam cangkir keramik espresso',
    title: 'Tekstur Susu & Espresso',
    caption: 'Perpaduan crema keemasan dengan pilihan susu sapi maupun nabati.',
  },
  {
    id: 'g5',
    src: '/images/pastry-table.jpg',
    alt: 'Croissant mentega hangat bersama es kopi susu dan flat white di meja',
    title: 'Teman Minum Kopi',
    caption: 'Croissant renyah yang dipanggang setiap pagi mendampingi seduhan Anda.',
  },
  {
    id: 'g6',
    src: '/images/study-lounge.jpg',
    alt: 'Sudut duduk nyaman dengan kursi kain hangat dan pencahayaan lembut',
    title: 'Sudut Santai & Bekerja',
    caption: 'Kursi ergonomis dan sudut akustik tenang untuk berbincang maupun fokus.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Suasananya tenang sekali tapi tetap terasa hangat. Saya paling suka Matcha Cloud-nya karena rasa matchanya autentik, tidak kemanisan, dan nyaman untuk bekerja seharian.',
    name: 'Nadia Kusuma',
    role: 'Arsitek & Desainer Interior',
    favoriteDrink: 'Uji Matcha Cloud Latte',
    initials: 'NK',
    accentColor: 'matcha',
  },
  {
    id: 't2',
    quote:
      'Salah satu kedai kopi dengan V60 paling konsisten di Jakarta Selatan. Baristanya ramah menjelaskan profil rasa biji kopi lokal, dan Es Kopi Susu Gula Aren-nya pas banget.',
    name: 'Raka Pratama',
    role: 'Product Manager',
    favoriteDrink: 'Manual Brew V60 Single Origin',
    initials: 'RP',
    accentColor: 'terracotta',
  },
  {
    id: 't3',
    quote:
      'Pilihan menu non-kopinya benar-benar dipikirkan dengan serius. Kalau datang sore bersama teman, Roasted Hojicha dan Black Sesame-nya selalu jadi favorit kami.',
    name: 'Clarissa Tan',
    role: 'Konsultan Kreatif',
    favoriteDrink: 'Kyoto Roasted Hojicha Latte',
    initials: 'CT',
    accentColor: 'umber',
  },
];

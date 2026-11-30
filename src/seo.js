// =====================================================================
//  SEO — judul & deskripsi tiap halaman (untuk Google dan saat link dibagikan).
//  File ini dipakai di browser DAN oleh scripts/prerender.mjs saat build.
//
//  SITE_URL = domain resmi website (tanpa garis miring di akhir).
// =====================================================================
import { BRAND, FAQ, SERVICES } from './data.js';

export const SITE_URL = 'https://pulanggawecreativestudio.com';

export const OG_IMAGE = '/og-image.jpg';

const NAME = 'Pulang Gawe Studio';

// Halaman yang didaftarkan ke Google. path → judul & deskripsi (ID utama, EN cadangan).
export const ROUTES = [
  {
    path: '/',
    title: {
      id: 'Pulang Gawe Studio — Jasa Kelola Social Media & Creative Agency',
      en: 'Pulang Gawe Studio — Social Media Management & Creative Agency',
    },
    desc: {
      id: 'Jasa kelola social media (Instagram & TikTok) untuk brand dan UMKM di Jabodetabek: content plan, desain, video Reels, posting, sampai laporan. Juga jasa website, wedding photography, foto produk, dan digital ads.',
      en: 'Social media management (Instagram & TikTok) for brands in Greater Jakarta: content plans, design, Reels, posting and reports. Plus websites, wedding photography, product photography and digital ads.',
    },
    h1: 'Jasa Kelola Social Media & Creative Agency',
    priority: '1.0',
  },
  {
    path: '/services',
    title: { id: 'Layanan — Social Media, Website, Foto & Digital Ads | Pulang Gawe Studio', en: 'Services — Social Media, Websites, Photography & Ads | Pulang Gawe Studio' },
    desc: {
      id: 'Semua layanan Pulang Gawe Studio: social media management, pembuatan website, wedding photography, foto produk, dan digital ads marketing dalam satu tim.',
      en: 'All Pulang Gawe Studio services: social media management, website development, wedding photography, product photography and digital ads, in one team.',
    },
    h1: 'Layanan Pulang Gawe Studio',
    priority: '0.9',
  },
  {
    path: '/pricing',
    title: { id: 'Harga Jasa Kelola Social Media | Pulang Gawe Studio', en: 'Social Media Management Pricing | Pulang Gawe Studio' },
    desc: {
      id: 'Daftar harga paket jasa kelola Instagram & TikTok: jumlah konten, video Reels, caption, penjadwalan, dan laporan bulanan. Pilih paket sesuai kebutuhan brand kamu.',
      en: 'Instagram & TikTok management packages: content count, Reels, captions, scheduling and monthly reports. Pick the plan that fits your brand.',
    },
    h1: 'Harga Jasa Kelola Social Media',
    priority: '0.9',
  },
  {
    path: '/pricing/web',
    title: { id: 'Harga Jasa Pembuatan Website | Pulang Gawe Studio', en: 'Website Development Pricing | Pulang Gawe Studio' },
    desc: {
      id: 'Paket jasa pembuatan website untuk bisnis dan brand: landing page, company profile, desain responsif, dan siap tampil di Google.',
      en: 'Website development packages for businesses and brands: landing pages, company profiles, responsive design, ready for Google.',
    },
    h1: 'Harga Jasa Pembuatan Website',
    priority: '0.8',
  },
  {
    path: '/pricing/wedding',
    title: { id: 'Harga Wedding Photography Jabodetabek | Pulang Gawe Studio', en: 'Wedding Photography Pricing, Greater Jakarta | Pulang Gawe Studio' },
    desc: {
      id: 'Paket wedding photography dan videografi untuk akad, resepsi, dan prewedding di area Jabodetabek.',
      en: 'Wedding photography and video packages for ceremonies, receptions and pre-wedding shoots in Greater Jakarta.',
    },
    h1: 'Harga Wedding Photography',
    priority: '0.8',
  },
  {
    path: '/pricing/product',
    title: { id: 'Harga Jasa Foto Produk | Pulang Gawe Studio', en: 'Product Photography Pricing | Pulang Gawe Studio' },
    desc: {
      id: 'Paket jasa foto produk untuk katalog, marketplace, dan konten social media. Hasil rapi, konsisten, dan siap jualan.',
      en: 'Product photography packages for catalogs, marketplaces and social media. Clean, consistent, ready to sell.',
    },
    h1: 'Harga Jasa Foto Produk',
    priority: '0.8',
  },
  {
    path: '/pricing/ads',
    title: { id: 'Harga Jasa Iklan Digital (Digital Ads) | Pulang Gawe Studio', en: 'Digital Ads Management Pricing | Pulang Gawe Studio' },
    desc: {
      id: 'Paket jasa digital ads marketing: riset audiens, materi iklan, pengaturan kampanye, dan laporan performa iklan.',
      en: 'Digital ads packages: audience research, ad creatives, campaign setup and performance reports.',
    },
    h1: 'Harga Jasa Digital Ads',
    priority: '0.8',
  },
  {
    path: '/work',
    title: { id: 'Portofolio & Studi Kasus | Pulang Gawe Studio', en: 'Portfolio & Case Studies | Pulang Gawe Studio' },
    desc: {
      id: 'Contoh hasil kerja Pulang Gawe Studio: desain feed, video Reels, logo, motion graphics, dan studi kasus Skymoon dengan reels hingga 389 ribu views.',
      en: 'Work by Pulang Gawe Studio: feed design, Reels, logos, motion graphics and the Skymoon case study with reels up to 389K views.',
    },
    h1: 'Portofolio Pulang Gawe Studio',
    priority: '0.8',
  },
  {
    path: '/about',
    title: { id: 'Tentang Kami | Pulang Gawe Studio', en: 'About Us | Pulang Gawe Studio' },
    desc: {
      id: 'Kenali tim Pulang Gawe Studio, creative agency yang fokus membantu brand tumbuh lewat social media, dan cara kerja kami dari konsultasi sampai laporan.',
      en: 'Meet the Pulang Gawe Studio team, a creative agency helping brands grow through social media, and how we work from consultation to reporting.',
    },
    h1: 'Tentang Pulang Gawe Studio',
    priority: '0.6',
  },
  {
    path: '/faq',
    title: { id: 'FAQ — Pertanyaan Seputar Jasa Kami | Pulang Gawe Studio', en: 'FAQ | Pulang Gawe Studio' },
    desc: {
      id: 'Jawaban untuk pertanyaan yang sering ditanyakan: isi layanan social media management, sistem pembayaran, lama pengerjaan, dan cara memulai.',
      en: 'Answers to common questions: what social media management includes, payment, timelines and how to get started.',
    },
    h1: 'Pertanyaan yang Sering Ditanyakan',
    priority: '0.6',
  },
  {
    path: '/contact',
    title: { id: 'Kontak & Konsultasi Gratis | Pulang Gawe Studio', en: 'Contact & Free Consultation | Pulang Gawe Studio' },
    desc: {
      id: 'Hubungi Pulang Gawe Studio lewat WhatsApp untuk konsultasi gratis seputar social media, website, foto, dan iklan digital.',
      en: 'Contact Pulang Gawe Studio on WhatsApp for a free consultation on social media, websites, photography and digital ads.',
    },
    h1: 'Hubungi Pulang Gawe Studio',
    priority: '0.7',
  },
];

/** Cari data SEO untuk alamat tertentu. /pricing/social = /pricing. */
export function routeFor(path, param) {
  let full = param ? `${path}/${param}` : path;
  if (full === '/pricing/social') full = '/pricing';
  return ROUTES.find((r) => r.path === full) || ROUTES.find((r) => r.path === path) || ROUTES[0];
}

/** Data terstruktur (schema.org) untuk Google: profil bisnis + FAQ. */
export function jsonLd(site, path) {
  const org = {
    '@type': 'ProfessionalService',
    '@id': `${site}/#business`,
    name: NAME,
    alternateName: 'Pulang Gawe',
    description: ROUTES[0].desc.id,
    url: `${site}/`,
    logo: `${site}/logo-dark.png`,
    image: `${site}${OG_IMAGE}`,
    telephone: `+${BRAND.whatsapp}`,
    email: BRAND.email,
    priceRange: 'Rp',
    areaServed: ['Jakarta', 'Bogor', 'Depok', 'Tangerang', 'Bekasi', 'Indonesia'].map((n) => ({ '@type': 'Place', name: n })),
    sameAs: [BRAND.instagram, BRAND.tiktok],
    knowsAbout: ['Social Media Management', 'Instagram', 'TikTok', 'Content Creation', 'Website Development', 'Wedding Photography', 'Product Photography', 'Digital Advertising'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Layanan Pulang Gawe Studio',
      itemListElement: SERVICES.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title.id, description: s.desc.id },
      })),
    },
  };
  const graph = [
    org,
    { '@type': 'WebSite', '@id': `${site}/#website`, url: `${site}/`, name: NAME, inLanguage: 'id-ID', publisher: { '@id': `${site}/#business` } },
  ];
  if (path === '/faq') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q.id, acceptedAnswer: { '@type': 'Answer', text: f.a.id } })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

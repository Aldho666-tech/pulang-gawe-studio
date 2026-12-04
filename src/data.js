// =====================================================================
//  SEMUA TEKS, HARGA & KONTEN WEBSITE ADA DI SINI.
//  Teks dua bahasa ditulis sebagai { id: 'Indonesia', en: 'English' }.
// =====================================================================

// Lokasi gambar. Sekarang memakai gambar dari website lama.
// Kalau gambar sudah dipindah ke folder /public, ganti jadi: const IMG = './';
export const IMG = 'https://pgstudio.netlify.app/';

// Gambar diperkecil & diubah ke WebP otomatis oleh Vercel (lihat "images" di vercel.json),
// supaya ringan di HP. Saat dibuka di komputer sendiri (localhost) memakai file asli.
// Lebar yang boleh dipakai: 384, 640, 828, 1200.
const LOCAL = typeof window === 'undefined' || /^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(window.location.hostname) || window.location.protocol === 'file:';
export const pic = (src, w) => (LOCAL || !src.startsWith('http') ? src : `/_vercel/image?url=${encodeURIComponent(src)}&w=${w}&q=75`);


export const BRAND = {
  name: 'Pulang Gawe Studio',
  // Logo dari file kamu (ada di folder public/)
  logo: '/logo-dark.png', // teks gelap, untuk latar putih
  logoLight: '/logo-light.png', // teks putih, untuk latar gelap
  mark: '/logo-mark.png', // ikon PG saja
  markLight: '/logo-mark-light.png', // ikon PG untuk latar gelap (animasi loading)
  textLight: '/logo-text-light.png', // tulisan logo untuk latar gelap (animasi loading)
  team: pic(IMG + 'orang%20berempat.png', 1200),
  whatsapp: '62895610851104',
  whatsappLabel: '+62 895-6108-51104',
  email: 'pulanggawestudiocreative@gmail.com',
  instagram: 'https://www.instagram.com/pulanggawe_/',
  instagramHandle: '@pulanggawe_',
  tiktok: 'https://www.tiktok.com/@pulanggawee',
  tiktokHandle: '@pulanggawee',
};

export const wa = (text) =>
  `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text || 'Halo Pulang Gawe Studio, saya mau konsultasi.')}`;

/* ---------------------------- NAVIGASI ---------------------------- */
export const NAV = [
  { path: '/about', label: { id: 'Tentang', en: 'About' } },
  { path: '/services', label: { id: 'Layanan', en: 'Services' } },
  { path: '/work', label: { id: 'Portofolio', en: 'Work' } },
  { path: '/pricing', label: { id: 'Harga', en: 'Pricing' } },
  { path: '/faq', label: { id: 'FAQ', en: 'FAQ' } },
  { path: '/contact', label: { id: 'Kontak', en: 'Contact' } },
];

/* ---------------------------- TEKS UMUM ---------------------------- */
export const UI = {
  cta: { id: 'Konsultasi gratis', en: 'Free consultation' },
  contact: { id: 'Hubungi kami', en: 'Contact us' },
  seePricing: { id: 'Lihat harga', en: 'See pricing' },
  seeServices: { id: 'Lihat layanan', en: 'Our services' },
  seeAll: { id: 'Lihat semua', en: 'See all' },
  seeWork: { id: 'Lihat portofolio', en: 'See our work' },
  learnMore: { id: 'Selengkapnya', en: 'Learn more' },
  ask: { id: 'Tanya layanan ini', en: 'Ask about this' },
  scroll: { id: 'Scroll', en: 'Scroll' },
  backTop: { id: 'Kembali ke atas', en: 'Back to top' },
  rights: { id: 'Semua hak dilindungi.', en: 'All rights reserved.' },
  ctaBand: {
    label: { id: 'Siap mulai?', en: 'Ready to start?' },
    title: { id: 'Yuk bikin sesuatu yang hebat, kerja bareng?', en: "Let's make something great, together?" },
    sub: { id: 'Konsultasi pertama gratis. Ceritakan brand kamu, kami bantu susun langkah berikutnya.', en: 'The first consultation is free. Tell us about your brand and we will map out the next steps.' },
  },
  footer: {
    about: { id: 'Creative agency yang fokus mengelola social media brand, plus website, fotografi, dan digital ads.', en: 'A creative agency focused on managing brand social media, plus websites, photography and digital ads.' },
    menu: { id: 'Menu', en: 'Menu' },
    follow: { id: 'Ikuti kami', en: 'Follow us' },
    talk: { id: 'Ngobrol', en: 'Talk to us' },
  },
};

/* ---------------------------- BERANDA ---------------------------- */
export const HOME = {
  label: { id: 'Creative agency · Tangerang', en: 'Creative agency · Tangerang' },
  line1: { id: 'Kami bikin brand', en: 'We make your brand' },
  line2: { id: 'kamu ramai dibicarakan', en: 'the talk of the feed' },
  giant: 'creative',
  sub: {
    id: 'Creative agency di Tangerang yang meng-handle brand kamu dari social media sampai website — konten, foto, dan iklan, semua dalam satu tim.',
    en: 'A Tangerang-based creative agency that handles your brand from social media to websites — content, photos and ads, all in one team.',
  },
  statement: {
    id: 'Kami percaya brand yang konsisten akan diingat. Karena itu kami fokus mengelola social media — dari content plan, desain, video, sampai laporan — supaya kamu bisa fokus menjalankan bisnis.',
    en: 'We believe consistent brands get remembered. That is why we focus on managing social media — from content plans, design and video to reporting — so you can focus on running your business.',
  },
  servicesLabel: { id: 'Apa yang kami kerjakan', en: 'What we do' },
  workLabel: { id: 'Karya pilihan', en: 'Selected work' },
  testiLabel: { id: 'Kata klien', en: 'Client words' },
};

/* ---------------------------- TENTANG ---------------------------- */
export const ABOUT = {
  label: { id: 'Tentang kami', en: 'About us' },
  title: { id: 'Tim kecil, kerja serius, hasil nyata.', en: 'A small team, serious work, real results.' },
  intro: {
    id: 'Pulang Gawe Studio adalah creative agency asal Indonesia yang fokus mengelola social media brand.',
    en: 'Pulang Gawe Studio is an Indonesian creative agency focused on managing brand social media.',
  },
  story: {
    id: 'Kami mulai dari satu hal sederhana: banyak pemilik usaha punya produk bagus, tapi tidak punya waktu untuk mengurus konten. Sekarang kami membantu brand dan personal tampil rapi dan konsisten — lewat social media, website, fotografi, dan iklan digital — dikerjakan oleh satu tim yang saling paham.',
    en: 'We started with one simple observation: many business owners have great products but no time to manage content. Today we help brands and individuals look polished and consistent — through social media, websites, photography and digital ads — handled by one team that works closely together.',
  },
  stats: [
    { value: 2, suffix: '+', label: { id: 'Tahun pengalaman', en: 'Years of experience' } },
    { value: 100, suffix: '+', label: { id: 'Klien terlayani', en: 'Clients served' } },
    { value: 100, suffix: '+', label: { id: 'Projek selesai', en: 'Projects completed' } },
    { value: 5, suffix: '', label: { id: 'Layanan utama', en: 'Core services' } },
  ],
  valuesLabel: { id: 'Cara kami bekerja', en: 'How we work' },
  values: [
    { title: { id: 'Satu tim untuk semua', en: 'One team for everything' }, desc: { id: 'Social media, website, foto, dan iklan dikerjakan tim yang sama, jadi gaya brand kamu selalu konsisten.', en: 'Social media, web, photo and ads are handled by the same team, so your brand always looks consistent.' } },
    { title: { id: 'Fokus ke hasil', en: 'Focused on results' }, desc: { id: 'Setiap bulan ada laporan yang mudah dibaca: apa yang berhasil dan apa yang perlu diperbaiki.', en: 'Every month you get an easy-to-read report: what worked and what to improve.' } },
    { title: { id: 'Komunikasi cepat', en: 'Fast communication' }, desc: { id: 'Diskusi, revisi, dan update langsung lewat WhatsApp — tanpa ribet.', en: 'Discussions, revisions and updates happen directly on WhatsApp — no hassle.' } },
  ],
  processLabel: { id: 'Proses kerja', en: 'Our process' },
  process: [
    { title: { id: 'Konsultasi gratis', en: 'Free consultation' }, desc: { id: 'Ceritakan bisnis, target pasar, dan tujuan kamu.', en: 'Tell us about your business, audience and goals.' } },
    { title: { id: 'Riset & strategi', en: 'Research & strategy' }, desc: { id: 'Kami pelajari kompetitor dan audiens, lalu susun rencana.', en: 'We study competitors and your audience, then build a plan.' } },
    { title: { id: 'Produksi', en: 'Production' }, desc: { id: 'Konten, desain, website, foto, atau iklan dikerjakan sesuai jadwal.', en: 'Content, design, web, photo or ads are produced on schedule.' } },
    { title: { id: 'Laporan & evaluasi', en: 'Report & review' }, desc: { id: 'Hasil diukur, dilaporkan, dan diperbaiki bersama.', en: 'Results are measured, reported and improved together.' } },
  ],
};

/* ---------------------------- LAYANAN ---------------------------- */
export const SERVICES_PAGE = {
  label: { id: 'Layanan', en: 'Services' },
  title: { id: 'Semua yang brand kamu butuhkan, dalam satu tim.', en: 'Everything your brand needs, in one team.' },
  intro: { id: 'Fokus utama kami adalah social media. Di sekitarnya, kami siapkan website, foto, dan iklan supaya brand kamu tampil kuat di mana pun.', en: 'Our core focus is social media. Around it, we provide websites, photos and ads so your brand looks strong everywhere.' },
  includes: { id: 'Yang kamu dapat', en: 'What you get' },
  main: { id: 'Layanan utama', en: 'Core service' },
};

export const SERVICES = [
  {
    key: 'social',
    no: '01',
    featured: true,
    title: { id: 'Social Media Management', en: 'Social Media Management' },
    short: { id: 'Akun brand dikelola penuh, konsisten, dan terus tumbuh.', en: 'Your brand account, fully managed, consistent and growing.' },
    desc: { id: 'Akun brand kamu kami kelola penuh — dari riset dan content plan sampai posting dan laporan — supaya kamu tinggal fokus jualan.', en: 'We fully manage your brand account — from research and content planning to posting and reporting — so you can focus on selling.' },
    points: {
      id: ['Riset & content plan bulanan', 'Desain feed, carousel & story', 'Editing video Reels / TikTok', 'Copywriting & caption', 'Penjadwalan & posting', 'Laporan insight bulanan'],
      en: ['Monthly research & content plan', 'Feed, carousel & story design', 'Reels / TikTok video editing', 'Copywriting & captions', 'Scheduling & posting', 'Monthly insight report'],
    },
  },
  {
    key: 'web',
    no: '02',
    title: { id: 'Website Development', en: 'Website Development' },
    short: { id: 'Website cepat, rapi di HP, dan mudah ditemukan.', en: 'Fast websites that look great on mobile and get found.' },
    desc: { id: 'Company profile, landing page, sampai toko online yang cepat, responsif di HP, dan siap ditemukan di Google.', en: 'Company profiles, landing pages and online stores that are fast, mobile-friendly and ready to be found on Google.' },
    points: {
      id: ['Desain custom sesuai brand', 'Responsif di semua perangkat', 'SEO dasar', 'Integrasi WhatsApp & sosial media'],
      en: ['Custom design for your brand', 'Responsive on every device', 'Basic SEO', 'WhatsApp & social integration'],
    },
  },
  {
    key: 'wedding',
    no: '03',
    title: { id: 'Wedding Photography', en: 'Wedding Photography' },
    short: { id: 'Hari bahagia kamu, diabadikan dengan hangat.', en: 'Your big day, captured warmly.' },
    desc: { id: 'Mengabadikan hari bahagia kamu dengan gaya yang hangat dan natural, dari lamaran sampai resepsi.', en: 'Capturing your big day in a warm, natural style — from engagement to reception.' },
    points: {
      id: ['Prewedding & lamaran', 'Dokumentasi akad & resepsi', 'Editing warna', 'Album & file digital'],
      en: ['Pre-wedding & engagement', 'Ceremony & reception coverage', 'Color grading', 'Album & digital files'],
    },
  },
  {
    key: 'product',
    no: '04',
    title: { id: 'Product Photography', en: 'Product Photography' },
    short: { id: 'Foto produk yang bikin orang berhenti scroll.', en: 'Product photos that stop the scroll.' },
    desc: { id: 'Foto produk untuk katalog, marketplace, dan konten social media — rapi, terang, dan siap upload.', en: 'Product photos for catalogs, marketplaces and social content — clean, bright and ready to upload.' },
    points: {
      id: ['Foto katalog & marketplace', 'Konsep lifestyle / flat lay', 'Retouch siap upload'],
      en: ['Catalog & marketplace shots', 'Lifestyle / flat lay concepts', 'Upload-ready retouching'],
    },
  },
  {
    key: 'ads',
    no: '05',
    title: { id: 'Digital Ads Marketing', en: 'Digital Ads Marketing' },
    short: { id: 'Iklan tepat sasaran, budget jadi penjualan.', en: 'Targeted ads that turn budget into sales.' },
    desc: { id: 'Iklan berbayar yang tepat sasaran supaya budget kamu jadi penjualan, bukan cuma likes.', en: 'Targeted paid ads so your budget turns into sales, not just likes.' },
    points: {
      id: ['Meta Ads (Instagram & Facebook)', 'TikTok Ads & Google Ads', 'Riset audiens & A/B testing', 'Laporan hasil iklan'],
      en: ['Meta Ads (Instagram & Facebook)', 'TikTok Ads & Google Ads', 'Audience research & A/B testing', 'Ad performance report'],
    },
  },
];

/* ---------------------------- PORTOFOLIO ---------------------------- */
export const WORK_PAGE = {
  label: { id: 'Portofolio', en: 'Work' },
  title: { id: 'Beberapa karya pilihan kami.', en: 'Some of our selected work.' },
  intro: { id: 'Karya lengkap dan terbaru selalu kami unggah di Instagram.', en: 'Our full and latest work is always on Instagram.' },
  all: { id: 'Semua', en: 'All' },
  more: { id: 'Lihat lebih banyak di Instagram', en: 'See more on Instagram' },
};

export const PROJECTS = [
  { title: 'Social Media Design', tag: 'Social Media', img: pic(IMG + 'ss1.png', 828), desc: { id: 'Feed rapi, sepaket dengan content plan untuk Feeds, Story & Reels.', en: 'A tidy feed, bundled with a content plan for Feeds, Stories & Reels.' } },
  { title: 'Video Editing', tag: 'Video', img: pic(IMG + 'ss2.png', 828), desc: { id: 'Video kreatif untuk Reels & TikTok.', en: 'Creative video edits for Reels & TikTok.' } },
  { title: 'Logo Design', tag: 'Branding', img: pic(IMG + 'ss3.png', 828), desc: { id: 'Logo profesional, berkarakter, dan efektif.', en: 'Professional, distinctive and effective logos.' } },
  { title: 'Motion Graphics', tag: 'Motion', img: pic(IMG + 'ss4.png', 828), desc: { id: 'Grafis & animasi untuk peluncuran produk.', en: 'Graphics & animation for product launches.' } },
];

/* ---------------------------- HARGA ----------------------------
   CONTOH HARGA — silakan ganti angka & isi paket sesuai harga asli kamu.
   price: angka dalam Rupiah. unit: keterangan di belakang harga.          */
export const PRICING_PAGE = {
  label: { id: 'Harga', en: 'Pricing' },
  title: { id: 'Pilih paket sesuai kebutuhan.', en: 'Pick the plan that fits.' },
  intro: { id: 'Harga transparan, isi paket jelas. Semua paket bisa disesuaikan — tanya saja.', en: 'Clear prices, clear deliverables. Every plan can be customized — just ask.' },
  from: { id: 'Mulai', en: 'From' },
  popular: { id: 'Paling laris', en: 'Most popular' },
  choose: { id: 'Pilih paket ini', en: 'Choose this plan' },
  customTitle: { id: 'Butuh paket custom atau gabungan layanan?', en: 'Need a custom plan or a service bundle?' },
  customSub: { id: 'Ceritakan kebutuhanmu, kami buatkan penawaran khusus.', en: 'Tell us what you need and we will prepare a tailored quote.' },
  notesTitle: { id: 'Catatan', en: 'Notes' },
  offerTag: { id: 'Penawaran', en: 'Offer' },
  offerAsk: { id: 'Tanya harganya', en: 'Ask for the price' },
};

export const PRICING = {
  social: {
    note: { id: 'Kontrak minimal 1 bulan. Harga belum termasuk biaya iklan dan talent/model. Isi paket juga bisa disesuaikan dengan kebutuhanmu.', en: 'Minimum 1-month contract. Prices exclude ad spend and talent/models. Packages can also be tailored to your needs.' },
    offer: { id: 'Ambil kontrak 3 bulan atau lebih, dapatkan harga spesial yang lebih hemat.', en: 'Sign up for 3 months or more and get a special, lower price.' },
    tiers: [
      { name: 'Starter', price: 1500000, unit: { id: '/ bulan', en: '/ month' }, desc: { id: 'Untuk usaha yang baru mulai rapi di Instagram.', en: 'For businesses just getting started on Instagram.' }, features: { id: ['8 konten feed / bulan', '4 video Reels', 'Content plan bulanan', 'Caption & hashtag', '1x revisi per konten', 'Laporan bulanan'], en: ['8 feed posts / month', '4 Reels videos', 'Monthly content plan', 'Captions & hashtags', '1 revision per post', 'Monthly report'] } },
      { name: 'Growth', price: 3000000, popular: true, unit: { id: '/ bulan', en: '/ month' }, desc: { id: 'Untuk brand yang ingin tumbuh konsisten.', en: 'For brands that want consistent growth.' }, features: { id: ['12 konten feed / bulan', '8 video Reels / TikTok', '1x sesi foto + 50+ foto edit', 'Story harian', 'Riset kompetitor', 'Penjadwalan & posting', '2x revisi per konten', 'Laporan insight bulanan'], en: ['12 feed posts / month', '8 Reels / TikTok videos', '1 photo session + 50+ edited photos', 'Daily stories', 'Competitor research', 'Scheduling & posting', '2 revisions per post', 'Monthly insight report'] } },
      { name: 'Pro', price: 5500000, unit: { id: '/ bulan', en: '/ month' }, desc: { id: 'Untuk brand yang butuh tim konten penuh.', en: 'For brands that need a full content team.' }, features: { id: ['16 konten feed / bulan', '12 video Reels / TikTok', '2x sesi foto + 100+ foto edit', 'Instagram + TikTok', 'Admin balas komentar & DM', 'Revisi lebih fleksibel', 'Meeting evaluasi bulanan'], en: ['16 feed posts / month', '12 Reels / TikTok videos', '2 photo sessions + 100+ edited photos', 'Instagram + TikTok', 'Comment & DM handling', 'More flexible revisions', 'Monthly review meeting'] } },
    ],
  },
  web: {
    note: { id: 'Harga sudah termasuk domain .com dan hosting tahun pertama. Isi paket juga bisa disesuaikan dengan kebutuhanmu.', en: 'Prices include a .com domain and first-year hosting. Packages can also be tailored to your needs.' },
    tiers: [
      { name: 'Landing Page', price: 2500000, unit: { id: 'sekali bayar', en: 'one-time' }, desc: { id: 'Satu halaman untuk promosi produk atau jasa.', en: 'A single page to promote a product or service.' }, features: { id: ['1 halaman responsif', 'Tombol WhatsApp', 'SEO dasar', '2x revisi', 'Selesai ± 7 hari kerja'], en: ['1 responsive page', 'WhatsApp button', 'Basic SEO', '2 revisions', 'Ready in ± 7 working days'] } },
      { name: 'Company Profile', price: 4500000, popular: true, unit: { id: 'sekali bayar', en: 'one-time' }, desc: { id: 'Website lengkap untuk profil usaha.', en: 'A complete website for your business profile.' }, features: { id: ['Hingga 6 halaman', 'Desain custom sesuai brand', 'Form kontak & WhatsApp', 'SEO dasar & Google Maps', '3x revisi', 'Selesai ± 14 hari kerja'], en: ['Up to 6 pages', 'Custom brand design', 'Contact form & WhatsApp', 'Basic SEO & Google Maps', '3 revisions', 'Ready in ± 14 working days'] } },
      { name: 'Toko Online', price: 8000000, unit: { id: 'sekali bayar', en: 'one-time' }, desc: { id: 'Jualan langsung dari website sendiri.', en: 'Sell directly from your own website.' }, features: { id: ['Katalog produk', 'Keranjang & checkout', 'Integrasi pembayaran', 'Panel admin', 'Pelatihan penggunaan', 'Selesai ± 21 hari kerja'], en: ['Product catalog', 'Cart & checkout', 'Payment integration', 'Admin panel', 'Usage training', 'Ready in ± 21 working days'] } },
    ],
  },
  wedding: {
    note: { id: 'Area Jabodetabek. Di luar area dikenakan biaya transport. Isi paket juga bisa disesuaikan dengan kebutuhanmu.', en: 'Greater Jakarta area. Travel fees apply outside the area. Packages can also be tailored to your needs.' },
    tiers: [
      { name: 'Lamaran', price: 2000000, unit: { id: '/ acara', en: '/ event' }, desc: { id: 'Dokumentasi acara lamaran atau intimate.', en: 'Coverage for engagements or intimate events.' }, features: { id: ['1 fotografer', 'Hingga 4 jam', '100+ foto edit', 'File digital (Google Drive)'], en: ['1 photographer', 'Up to 4 hours', '100+ edited photos', 'Digital files (Google Drive)'] } },
      { name: 'Akad / Resepsi', price: 3500000, popular: true, unit: { id: '/ acara', en: '/ event' }, desc: { id: 'Untuk akad atau resepsi dalam satu hari.', en: 'For a ceremony or reception in one day.' }, features: { id: ['2 fotografer', 'Hingga 8 jam', '250+ foto edit', 'Video highlight 1 menit', 'File digital'], en: ['2 photographers', 'Up to 8 hours', '250+ edited photos', '1-minute highlight video', 'Digital files'] } },
      { name: 'Full Wedding', price: 6500000, unit: { id: '/ paket', en: '/ package' }, desc: { id: 'Prewedding sampai resepsi, lengkap.', en: 'Pre-wedding through reception, complete.' }, features: { id: ['Sesi prewedding', 'Akad & resepsi', '2 fotografer + 1 videografer', '400+ foto edit', 'Video cinematic 3–5 menit', 'Album cetak 20 halaman'], en: ['Pre-wedding session', 'Ceremony & reception', '2 photographers + 1 videographer', '400+ edited photos', '3–5 min cinematic video', '20-page printed album'] } },
    ],
  },
  product: {
    note: { id: 'Produk dikirim ke studio kami atau sesi di lokasi kamu (biaya transport terpisah). Isi paket juga bisa disesuaikan dengan kebutuhanmu.', en: 'Send products to our studio or book an on-site session (travel fee separate). Packages can also be tailored to your needs.' },
    tiers: [
      { name: 'Basic', price: 750000, unit: { id: '/ 10 foto', en: '/ 10 photos' }, desc: { id: 'Foto katalog latar polos.', en: 'Plain-background catalog shots.' }, features: { id: ['10 foto edit', 'Latar putih / polos', 'Siap marketplace', 'Selesai ± 3 hari'], en: ['10 edited photos', 'White / plain background', 'Marketplace-ready', 'Ready in ± 3 days'] } },
      { name: 'Standard', price: 1500000, popular: true, unit: { id: '/ 25 foto', en: '/ 25 photos' }, desc: { id: 'Katalog + konsep untuk social media.', en: 'Catalog plus social media concepts.' }, features: { id: ['25 foto edit', 'Latar polos + lifestyle', 'Properti styling dasar', 'Siap feed Instagram', 'Selesai ± 5 hari'], en: ['25 edited photos', 'Plain + lifestyle shots', 'Basic styling props', 'Instagram-feed ready', 'Ready in ± 5 days'] } },
      { name: 'Premium', price: 2750000, unit: { id: '/ 50 foto', en: '/ 50 photos' }, desc: { id: 'Untuk launching atau katalog besar.', en: 'For launches or large catalogs.' }, features: { id: ['50 foto edit', 'Konsep kreatif custom', 'Model tangan / flat lay', '3 video pendek produk', 'Selesai ± 7 hari'], en: ['50 edited photos', 'Custom creative concept', 'Hand model / flat lay', '3 short product videos', 'Ready in ± 7 days'] } },
    ],
  },
  ads: {
    note: { id: 'Harga adalah biaya jasa pengelolaan, belum termasuk budget iklan yang dibayar ke platform. Isi paket juga bisa disesuaikan dengan kebutuhanmu.', en: 'Prices are management fees and exclude the ad budget paid to the platform. Packages can also be tailored to your needs.' },
    offer: { id: 'Ambil kontrak 3 bulan atau lebih, dapatkan harga spesial yang lebih hemat.', en: 'Sign up for 3 months or more and get a special, lower price.' },
    tiers: [
      { name: 'Starter Ads', price: 1000000, unit: { id: '/ bulan', en: '/ month' }, desc: { id: 'Satu platform, satu tujuan.', en: 'One platform, one goal.' }, features: { id: ['1 platform (Meta / TikTok)', '2 campaign aktif', 'Riset audiens', 'Laporan bulanan'], en: ['1 platform (Meta / TikTok)', '2 active campaigns', 'Audience research', 'Monthly report'] } },
      { name: 'Growth Ads', price: 2000000, popular: true, unit: { id: '/ bulan', en: '/ month' }, desc: { id: 'Untuk mengejar penjualan rutin.', en: 'For steady sales growth.' }, features: { id: ['2 platform', 'Hingga 5 campaign', 'Desain materi iklan', 'A/B testing', 'Laporan 2 mingguan'], en: ['2 platforms', 'Up to 5 campaigns', 'Ad creative design', 'A/B testing', 'Bi-weekly report'] } },
      { name: 'Scale Ads', price: 3500000, unit: { id: '/ bulan', en: '/ month' }, desc: { id: 'Untuk budget iklan besar.', en: 'For larger ad budgets.' }, features: { id: ['Meta, TikTok & Google', 'Campaign tanpa batas', 'Video iklan', 'Retargeting & pixel', 'Laporan mingguan'], en: ['Meta, TikTok & Google', 'Unlimited campaigns', 'Video ads', 'Retargeting & pixel', 'Weekly report'] } },
    ],
  },
};

/* ---------------------------- TESTIMONI ---------------------------- */
export const TESTIMONIALS = [
  { quote: { id: 'Untuk social media saya menjadi rapih, design product oke, design sesuai dengan trend sekarang dan untuk logo kreatif.', en: 'My social media became tidy, the product design is great, it follows current trends, and the logo is creative.' }, name: 'Fadil', role: 'CEO of Polance' },
  { quote: { id: 'Pengerjaan rapih sesuai dengan ekspektasi saya.', en: 'Neat work that matched my expectations.' }, name: 'Farhan', role: 'Owner of SP Management' },
  { quote: { id: 'Editing videonya so far rapih, kreatif, sesuai dengan apa yang saya inginkan.', en: 'The video editing has been neat and creative, exactly what I wanted.' }, name: 'Natya Shina', role: 'Influencer' },
];

/* ---------------------------- FAQ ---------------------------- */
export const FAQ_PAGE = {
  label: { id: 'FAQ', en: 'FAQ' },
  title: { id: 'Pertanyaan yang sering ditanyakan.', en: 'Frequently asked questions.' },
  intro: { id: 'Belum ketemu jawabannya? Tanya langsung di WhatsApp.', en: 'Can’t find your answer? Ask us on WhatsApp.' },
};

export const FAQ = [
  { q: { id: 'Apa saja yang termasuk dalam Social Media Management?', en: 'What is included in Social Media Management?' }, a: { id: 'Riset dan content plan bulanan, desain feed/carousel/story, editing video Reels atau TikTok, caption, penjadwalan posting, sampai laporan insight bulanan. Detail jumlah konten ada di halaman Harga.', en: 'Monthly research and content plan, feed/carousel/story design, Reels or TikTok editing, captions, scheduling and a monthly insight report. Content quantities are listed on the Pricing page.' } },
  { q: { id: 'Bagaimana sistem pembayarannya?', en: 'How does payment work?' }, a: { id: 'Untuk layanan bulanan, pembayaran di awal bulan. Untuk projek seperti website dan fotografi, DP 50% di awal dan pelunasan saat hasil diserahkan.', en: 'Monthly services are paid at the start of each month. For projects like websites and photography, 50% is paid upfront and the rest on delivery.' } },
  { q: { id: 'Apakah bisa ambil satu layanan saja?', en: 'Can I take just one service?' }, a: { id: 'Bisa. Semua layanan bisa diambil terpisah, atau digabung supaya lebih hemat dan hasilnya lebih konsisten.', en: 'Yes. Every service can be taken on its own, or bundled for better value and consistency.' } },
  { q: { id: 'Berapa lama sampai hasilnya terlihat?', en: 'How soon will I see results?' }, a: { id: 'Website dan foto selesai sesuai jadwal di paket. Untuk social media dan iklan, perkembangan biasanya terlihat setelah konten berjalan konsisten beberapa minggu, dan kami pantau lewat laporan.', en: 'Websites and photos are delivered on the schedule in your plan. For social media and ads, progress usually shows after a few weeks of consistent content, tracked in our reports.' } },
  { q: { id: 'Bagaimana cara memulai?', en: 'How do I get started?' }, a: { id: 'Hubungi kami lewat WhatsApp atau isi form di halaman Kontak. Kami jadwalkan konsultasi gratis, lalu kirim penawaran. Setelah disetujui, tim langsung mulai.', en: 'Message us on WhatsApp or fill in the form on the Contact page. We will schedule a free consultation and send a proposal. Once approved, the team starts right away.' } },
];

/* ---------------------------- KONTAK ---------------------------- */
export const CONTACT_PAGE = {
  label: { id: 'Kontak', en: 'Contact' },
  title: { id: 'Ceritakan brand kamu.', en: 'Tell us about your brand.' },
  intro: { id: 'Isi form singkat ini — pesannya langsung terkirim ke WhatsApp kami.', en: 'Fill in this short form — it goes straight to our WhatsApp.' },
  name: { id: 'Nama kamu', en: 'Your name' },
  business: { id: 'Nama usaha / brand', en: 'Business / brand name' },
  service: { id: 'Layanan yang dibutuhkan', en: 'Service needed' },
  message: { id: 'Ceritakan kebutuhanmu', en: 'Tell us what you need' },
  send: { id: 'Kirim via WhatsApp', en: 'Send via WhatsApp' },
  other: { id: 'Belum tahu / lainnya', en: 'Not sure / other' },
  direct: { id: 'Atau hubungi langsung', en: 'Or reach us directly' },
};

/* ---------------------------- GALERI HERO (Circular Carousel) ---------------------------- */
export const HERO_GALLERY = [
  { src: pic(IMG + 'orang%20berempat.png', 384), alt: 'Tim Pulang Gawe Studio', title: 'Tim Pulang Gawe', subtitle: 'Studio' },
  { src: pic(IMG + 'ss1.png', 384), alt: 'Desain social media', title: 'Social Media Design' },
  { src: pic(IMG + 'ss2.png', 384), alt: 'Editing video', title: 'Video Editing' },
  { src: pic(IMG + 'ss3.png', 384), alt: 'Desain logo', title: 'Logo Design' },
  { src: pic(IMG + 'ss4.png', 384), alt: 'Motion graphics', title: 'Motion Graphics' },
];

/* ---------------------------- STUDI KASUS (Beranda) ----------------------------
   Angka diambil dari Instagram @skymoon_apartemen per 28 Nov 2026.
   Video & poster ada di public/skymoon/ (dari konten yang kami produksi).          */
export const CASE = {
  chapter: 'CH·01',
  client: 'SKYMOON × PULANG GAWE',
  onAir: { id: 'TAYANG · OKT–NOV 2026', en: 'ON AIR · OCT–NOV 2026' },
  title: 'Skymoon Apartemen',
  desc: {
    id: 'Apartemen sewaan harian di BSD, Tangerang. Kami pegang konten Instagram-nya — dan dua video tembus hampir 400 ribu views dari akun dengan 709 followers.',
    en: 'A daily-rental apartment in BSD, Tangerang. We run its Instagram content — and two videos reached almost 400K views from an account with 709 followers.',
  },
  link: 'https://www.instagram.com/skymoon_apartemen/reels/',
  linkLabel: { id: 'Lihat reels Skymoon', en: 'See Skymoon reels' },
  source: { id: 'Data Instagram @skymoon_apartemen per 28 Nov 2026', en: 'Instagram data for @skymoon_apartemen as of 28 Nov 2026' },
  platform: 'instagram',
  part: '01',
  handle: '@skymoon_apartemen',
  frames: [
    { type: 'stat', big: '885K+', lines: [{ id: 'TOTAL VIEWS', en: 'TOTAL VIEWS' }, { id: '44 REELS · OKT–NOV', en: '44 REELS · OCT–NOV' }] },
    { type: 'video', rank: '#1', views: '389K', poster: '/skymoon/top-1.jpg', href: 'https://www.instagram.com/reel/De0-lzmSM4p/' },
    { type: 'stat', label: { id: 'VIDEO TERATAS', en: 'TOP VIDEO' }, big: '389K', lines: [{ id: 'VIEWS', en: 'VIEWS' }, { id: '24K LIKES · 89 KOMENTAR', en: '24K LIKES · 89 COMMENTS' }] },
    { type: 'video', rank: '#2', views: '377K', poster: '/skymoon/top-2.jpg', href: 'https://www.instagram.com/reel/DfIT8dtyDx6/' },
    { type: 'stat', label: { id: 'VIDEO KEDUA', en: 'RUNNER-UP' }, big: '377K', lines: [{ id: 'VIEWS', en: 'VIEWS' }, { id: '32K LIKES · 50 KOMENTAR', en: '32K LIKES · 50 COMMENTS' }] },
    { type: 'video', rank: '#3', views: '76K', poster: '/skymoon/poster-top3.jpg', clip: '/skymoon/clip-top3.mp4', href: 'https://www.instagram.com/reel/DgL62CTpAAN/' },
    { type: 'stat', big: '56K+', lines: [{ id: 'LIKES DARI 2 VIDEO', en: 'LIKES FROM 2 VIDEOS' }, { id: 'DARI 709 FOLLOWERS', en: 'FROM 709 FOLLOWERS' }] },
  ],
};

// Studi kasus kedua — Fumure Indonesia (TikTok). Data per 1 Des 2026.
export const CASE_FUMURE = {
  id: 'studi-kasus-fumure',
  part: '02',
  flip: true,
  platform: 'tiktok',
  onAir: { id: 'TAYANG · 2026', en: 'ON AIR · 2026' },
  title: 'Fumure Indonesia',
  desc: {
    id: 'Akun TikTok seputar kebun, pertanian, dan alat tani. Kami pegang kontennya — satu video tembus 8,9 juta views, dan akunnya kini diikuti 44,3 ribu followers.',
    en: 'A TikTok account about orchards, farming and farm tools. We run its content — one video passed 8.9 million views, and the account now has 44.3K followers.',
  },
  link: 'https://www.tiktok.com/@fumure.indonesia',
  linkLabel: { id: 'Lihat TikTok Fumure', en: 'See Fumure on TikTok' },
  source: { id: 'Data TikTok @fumure.indonesia per 1 Des 2026', en: 'TikTok data for @fumure.indonesia as of 1 Dec 2026' },
  handle: '@fumure.indonesia',
  frames: [
    { type: 'stat', big: '11.1M+', lines: [{ id: 'TOTAL VIEWS', en: 'TOTAL VIEWS' }, { id: 'DARI 2 VIDEO', en: 'FROM 2 VIDEOS' }] },
    { type: 'video', rank: '#1', views: '8.9M', poster: '/fumure/poster-1.jpg', clip: '/fumure/clip-1.mp4', href: 'https://www.tiktok.com/@fumure.indonesia/video/7666383808760909076' },
    { type: 'stat', label: { id: 'VIDEO TERATAS', en: 'TOP VIDEO' }, big: '8.9M', lines: [{ id: 'VIEWS', en: 'VIEWS' }, { id: '226K LIKES · 4K KOMENTAR', en: '226K LIKES · 4K COMMENTS' }] },
    { type: 'video', rank: '#2', views: '2.2M', poster: '/fumure/poster-2.jpg', clip: '/fumure/clip-2.mp4', href: 'https://www.tiktok.com/@fumure.indonesia/video/7591801868490116372' },
    { type: 'stat', label: { id: 'VIDEO KEDUA', en: 'RUNNER-UP' }, big: '2.2M', lines: [{ id: 'VIEWS', en: 'VIEWS' }, { id: '35.9K LIKES · 573 KOMENTAR', en: '35.9K LIKES · 573 COMMENTS' }] },
    { type: 'stat', big: '44.3K', lines: [{ id: 'FOLLOWERS', en: 'FOLLOWERS' }, { id: '364.5K LIKES TOTAL', en: '364.5K TOTAL LIKES' }] },
  ],
};

// Arsip Visual — desain feed Instagram klien (gambar di public/feed)
const FEED_BRANDS = [
  { key: 'batara', name: 'Batara Parkview' },
  { key: 'benhill', name: '' }, // desain tetap tampil, tanpa keterangan nama klien
  { key: 'collins', name: 'Collins Boulevard' },
  { key: 'tv2', name: 'Triraksa Village 2' },
];
export const FEED_CLIENTS = FEED_BRANDS.map((b) => b.name).filter(Boolean);
// 6 desain per klien, diselang-seling supaya klien tidak menumpuk berurutan
export const FEED = Array.from({ length: 6 }, (_, n) =>
  FEED_BRANDS.map((b) => ({ src: `/feed/${b.key}-${n + 1}.webp`, client: b.name }))
).flat();

/* ======================================================================
   HALAMAN KHUSUS SEO: Jasa Kelola Sosial Media Tangerang
   (alamat: /jasa-kelola-sosial-media-tangerang)
   ====================================================================== */
export const LOCAL_SOCIAL = {
  path: '/jasa-kelola-sosial-media-tangerang',
  label: { id: 'Jasa kelola sosial media · Tangerang', en: 'Social media management · Tangerang' },
  title: { id: 'Jasa Kelola Sosial Media Tangerang & BSD', en: 'Social Media Management in Tangerang & BSD' },
  intro: {
    id: 'Pulang Gawe Studio adalah creative agency di Tangerang yang mengelola Instagram dan TikTok bisnismu dari nol sampai rutin jalan: rencana konten, desain feed, video Reels, foto, posting, sampai laporan bulanan.',
    en: 'Pulang Gawe Studio is a Tangerang creative agency that runs your Instagram and TikTok end to end: content plans, feed design, Reels, photos, posting and monthly reports.',
  },
  whyTitle: { id: 'Kenapa pakai jasa kelola sosmed di Tangerang?', en: 'Why hire a social media team in Tangerang?' },
  why: [
    {
      t: { id: 'Tim dekat, bisa ketemu langsung', en: 'A nearby team you can meet' },
      d: { id: 'Kami berbasis di Tangerang, jadi sesi foto dan video di tempat usahamu — di BSD, Serpong, Karawaci, Cikupa, atau sekitarnya — lebih mudah diatur.', en: 'We are based in Tangerang, so photo and video shoots at your place — BSD, Serpong, Karawaci, Cikupa and nearby — are easy to schedule.' },
    },
    {
      t: { id: 'Satu tim dari sosmed sampai website', en: 'One team from social to web' },
      d: { id: 'Konten, foto produk, iklan, dan website ditangani satu tim, jadi tampilan brand kamu konsisten di mana-mana.', en: 'Content, product photos, ads and websites are handled by one team, so your brand looks consistent everywhere.' },
    },
    {
      t: { id: 'Sudah terbukti di Tangerang', en: 'Proven in Tangerang' },
      d: { id: 'Akun Skymoon Apartemen di BSD yang kami kelola punya reels hingga 389 ribu views dari akun dengan ratusan followers.', en: 'The Skymoon Apartment account in BSD that we manage has reels reaching 389K views from an account with a few hundred followers.' },
    },
  ],
  getTitle: { id: 'Yang kamu dapat', en: 'What you get' },
  get: {
    id: ['Riset brand & kompetitor', 'Content plan bulanan', 'Desain feed Instagram', 'Video Reels & TikTok', 'Sesi foto & foto edit', 'Caption & hashtag', 'Jadwal posting rutin', 'Balas komentar & DM (paket Pro)', 'Laporan performa bulanan', 'Saran iklan berbayar'],
    en: ['Brand & competitor research', 'Monthly content plan', 'Instagram feed design', 'Reels & TikTok videos', 'Photo sessions & edited photos', 'Captions & hashtags', 'Regular posting schedule', 'Comment & DM replies (Pro plan)', 'Monthly performance report', 'Paid ads recommendations'],
  },
  priceTitle: { id: 'Harga jasa kelola sosial media Tangerang', en: 'Social media management pricing in Tangerang' },
  priceNote: { id: 'Isi paket bisa disesuaikan dengan kebutuhanmu. Kontrak 3 bulan atau lebih dapat harga spesial.', en: 'Packages can be tailored to your needs. Contracts of 3 months or more get a special price.' },
  areaTitle: { id: 'Area layanan', en: 'Service area' },
  areaText: { id: 'Kami melayani bisnis di seluruh Tangerang Raya dan Jabodetabek. Untuk area di luar itu, konten tetap bisa kami kelola dari jarak jauh.', en: 'We serve businesses across Greater Tangerang and Jabodetabek. Outside that area, we can still manage your content remotely.' },
  areas: ['Kota Tangerang', 'Tangerang Selatan', 'BSD City', 'Serpong', 'Gading Serpong', 'Alam Sutera', 'Karawaci', 'Lippo Village', 'Cikupa', 'Cikokol', 'Ciledug', 'Bintaro', 'Pamulang', 'Cisauk', 'Tigaraksa', 'Jakarta Barat'],
  stepsTitle: { id: 'Cara kerja kami', en: 'How we work' },
  steps: [
    { t: { id: 'Konsultasi gratis', en: 'Free consultation' }, d: { id: 'Ngobrol lewat WhatsApp atau ketemu langsung di Tangerang untuk kenal bisnis dan targetmu.', en: 'Chat on WhatsApp or meet in Tangerang so we understand your business and goals.' } },
    { t: { id: 'Strategi & content plan', en: 'Strategy & content plan' }, d: { id: 'Kami susun gaya visual, pilar konten, dan jadwal posting untuk satu bulan.', en: 'We set the visual style, content pillars and a one-month posting schedule.' } },
    { t: { id: 'Produksi konten', en: 'Content production' }, d: { id: 'Sesi foto dan video, desain feed, edit Reels, dan tulis caption — kamu tinggal approve.', en: 'Photo and video shoots, feed design, Reels editing and captions — you just approve.' } },
    { t: { id: 'Posting & laporan', en: 'Posting & reporting' }, d: { id: 'Konten diposting rutin, lalu tiap bulan kamu dapat laporan dan rencana perbaikan.', en: 'Content goes out on schedule, and every month you get a report and next steps.' } },
  ],
  faqTitle: { id: 'Pertanyaan seputar jasa kelola sosmed Tangerang', en: 'Questions about social media management in Tangerang' },
  faq: [
    { q: { id: 'Berapa harga jasa kelola sosial media di Tangerang?', en: 'How much does social media management cost in Tangerang?' }, a: { id: 'Di Pulang Gawe Studio paketnya mulai Rp1,5 juta per bulan (Starter), Rp3 juta (Growth, sudah termasuk sesi foto dan 50+ foto edit), dan Rp5,5 juta (Pro). Isi paket bisa disesuaikan dengan kebutuhanmu.', en: 'At Pulang Gawe Studio plans start at Rp1.5M per month (Starter), Rp3M (Growth, including a photo session and 50+ edited photos) and Rp5.5M (Pro). Packages can be tailored.' } },
    { q: { id: 'Apakah bisa sesi foto dan video di lokasi usaha saya?', en: 'Can you shoot photos and videos at my place?' }, a: { id: 'Bisa. Kami berbasis di Tangerang, jadi sesi di BSD, Serpong, Karawaci, Cikupa, Alam Sutera, dan sekitarnya bisa langsung dijadwalkan.', en: 'Yes. We are based in Tangerang, so shoots in BSD, Serpong, Karawaci, Cikupa, Alam Sutera and nearby can be scheduled directly.' } },
    { q: { id: 'Platform apa saja yang dikelola?', en: 'Which platforms do you manage?' }, a: { id: 'Instagram dan TikTok. Paket Pro mengelola keduanya sekaligus, termasuk balas komentar dan DM.', en: 'Instagram and TikTok. The Pro plan covers both, including comment and DM replies.' } },
    { q: { id: 'Berapa lama minimal kontraknya?', en: 'What is the minimum contract?' }, a: { id: 'Minimal 1 bulan. Untuk hasil yang terasa, kami sarankan minimal 3 bulan — dan kontrak 3 bulan atau lebih dapat harga spesial.', en: 'One month minimum. For real results we recommend at least 3 months — and 3+ month contracts get a special price.' } },
    { q: { id: 'Apakah Pulang Gawe juga bisa buat website?', en: 'Do you also build websites?' }, a: { id: 'Bisa. Kami creative agency yang meng-handle dari sosial media sampai website, termasuk landing page, company profile, dan toko online.', en: 'Yes. We handle everything from social media to websites, including landing pages, company profiles and online stores.' } },
  ],
  giant: { id: 'tangerang', en: 'tangerang' },
};

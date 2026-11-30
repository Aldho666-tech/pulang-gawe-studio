# Website Pulang Gawe Studio

Website multi-halaman bergaya Crafto "Web Agency", minimalis, dengan parallax dan animasi bergaya
**React Bits**, serta pilihan bahasa **Indonesia / English** (tombol ID | EN di navbar).

Halaman (tiap tab navbar punya halaman sendiri):
Beranda `#/` · Tentang `#/about` · Layanan `#/services` · Portofolio `#/work` ·
Harga `#/pricing` (per layanan: `#/pricing/social`, `/web`, `/wedding`, `/product`, `/ads`) · FAQ `#/faq` · Kontak `#/contact`

Animasi: SplitText, BlurText, DecryptedText, TrueFocus, ScrollReveal, CountUp, FlowingMenu,
ScrollVelocity, StarBorder, GlareHover, SpotlightCard, TiltedCard, Magnet, ClickSpark, Aurora,
GooeyNav-style pill, CircularText badge, parallax gambar & kata raksasa, transisi tirai antar halaman.

## Deploy ke Vercel
Konfigurasi sudah ada di `vercel.json` (Vite, build `bun run build`, hasil di `dist`).

**Cara 1 — lewat GitHub (disarankan)**
1. Upload folder ini ke repository GitHub (folder `node_modules` & `dist` otomatis diabaikan lewat `.gitignore`).
2. Buka vercel.com → Add New → Project → pilih repository-nya → Deploy. Pengaturan terbaca otomatis.
3. Setiap kali ada perubahan yang di-push ke GitHub, Vercel memperbarui website sendiri.

**Cara 2 — lewat Terminal**
```bash
bun install          # sekali saja, menyelaraskan bun.lock
bunx vercel          # login & buat project (pertama kali)
bunx vercel --prod   # tayangkan ke domain utama
```

## Lihat langsung (tanpa install)
Buka `dist/index.html` di browser. Untuk online: drag & drop folder `dist` ke Netlify.

## Edit & kembangkan (butuh Node.js)
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil baru ada di dist/
```

## Mengubah isi — cukup di `src/data.js`
- Teks dua bahasa ditulis `{ id: '...', en: '...' }`
- **HARGA (`PRICING`) masih CONTOH** — ganti angka & isi paket sesuai harga asli
- Nomor WhatsApp, Instagram, TikTok → `BRAND`
- Warna → `:root` di `src/index.css`
- Logo → `public/logo-dark.png` (latar putih), `logo-light.png` (latar gelap), `logo-mark.png` (ikon)
- Foto portofolio & tim masih diambil dari website lama; salin ke `public/` lalu ubah `IMG` jadi `'./'`

## Struktur
```
src/
  data.js            ← semua konten, harga, terjemahan
  lib.jsx            ← bahasa, router halaman, Parallax
  App.jsx            ← daftar halaman
  pages/             ← Home, About, Services, Work, Pricing, Faq, Contact
  sections/Layout.jsx← Header, Footer, PageHeader, CTA, Preloader
  components/        ← animasi (TextAnimations, Fx, Interactive, Crafto, Backgrounds)
```

## SEO (supaya mudah ditemukan di Google)

- **Domain:** buka `src/seo.js`, ganti `SITE_URL` dengan domain asli kamu (mis. `https://pulanggawe.com`).
  (Sudah diisi: https://pulanggawecreativestudio.com)
- **Judul & deskripsi tiap halaman** juga ada di `src/seo.js` — ubah di sana kalau mau ganti kata kunci.
- Saat `bun run build`, `scripts/prerender.mjs` otomatis membuat halaman HTML per alamat
  (`/about`, `/pricing/wedding`, …), `sitemap.xml`, dan `robots.txt`.
- **Setelah online:**
  1. Daftarkan website di Google Search Console (https://search.google.com/search-console),
     pilih "URL prefix", verifikasi dengan meta tag (tempel di `index.html`, sudah ada tempatnya).
  2. Kirim sitemap: `https://domainkamu.com/sitemap.xml`.
  3. Buat / klaim **Google Business Profile** (https://business.google.com) dengan nama
     "Pulang Gawe Studio" — ini yang paling berpengaruh untuk pencarian lokal seperti
     "jasa kelola instagram tangerang".
  4. Pasang link website di bio Instagram & TikTok.

## Gambar ringan di HP

Gambar dari website lama diperkecil & diubah ke WebP otomatis oleh Vercel
(pengaturan `images` di `vercel.json`, fungsi `pic()` di `src/data.js`).
Saat dibuka di localhost memakai gambar asli.

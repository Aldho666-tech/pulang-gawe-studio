// Dijalankan otomatis setelah `vite build` (lihat package.json).
// Membuat file HTML per halaman (about.html, pricing/web.html, ...) yang sudah berisi
// judul, deskripsi, canonical, Open Graph, data terstruktur, dan isi teks dasar,
// supaya Google bisa membaca tiap halaman tanpa menunggu JavaScript.
// Juga membuat sitemap.xml dan robots.txt.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROUTES, SITE_URL, OG_IMAGE, jsonLd } from '../src/seo.js';
import { NAV, SERVICES } from '../src/data.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, process.argv[2] || 'dist');

// Domain: SITE_URL di env (opsional) > nilai di src/seo.js
const site = (process.env.SITE_URL || SITE_URL).replace(/\/$/, '');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Aman dijalankan berulang: isi SEO lama dihapus dulu sebelum diisi ulang
const template = readFileSync(join(dist, 'index.html'), 'utf8')
  .replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, '<!--seo-->')
  .replace(/<div id="root"><!--fb-->[\s\S]*?<!--\/fb--><\/div>/, '<div id="root"></div>');

const navHtml = [{ path: '/', label: { id: 'Beranda' } }, ...NAV]
  .map((n) => `<a href="${n.path}">${esc(n.label.id)}</a>`)
  .join(' · ');

for (const r of ROUTES) {
  const url = `${site}${r.path === '/' ? '/' : r.path}`;
  const head = [
    `<title>${esc(r.title.id)}</title>`,
    `<meta name="description" content="${esc(r.desc.id)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Pulang Gawe Studio" />`,
    `<meta property="og:locale" content="id_ID" />`,
    `<meta property="og:title" content="${esc(r.title.id)}" />`,
    `<meta property="og:description" content="${esc(r.desc.id)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${site}${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(r.title.id)}" />`,
    `<meta name="twitter:description" content="${esc(r.desc.id)}" />`,
    `<meta name="twitter:image" content="${site}${OG_IMAGE}" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd(site, r.path)).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');

  // Isi teks dasar di dalam #root. React menggantinya begitu halaman dimuat,
  // jadi pengunjung tetap melihat tampilan yang sama.
  const services = r.path === '/' || r.path === '/services'
    ? `<ul>${SERVICES.map((s) => `<li><strong>${esc(s.title.id)}</strong> — ${esc(s.desc.id)}</li>`).join('')}</ul>`
    : '';
  const body = `<div class="seo-fallback"><h1>${esc(r.h1)}</h1><p>${esc(r.desc.id)}</p>${services}<nav>${navHtml}</nav></div>`;

  const html = template
    .replace(/\n\s*<title>[\s\S]*?<\/title>/, '')
    .replace(/\n\s*<meta name="description"[^>]*>/, '')
    .replace('<!--seo-->', `<!--seo-->\n    ${head}\n    <!--/seo-->`)
    .replace('<div id="root"></div>', `<div id="root"><!--fb-->${body}<!--/fb--></div>`);

  const file = r.path === '/' ? join(dist, 'index.html') : join(dist, `${r.path.slice(1)}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

// /pricing/social = /pricing (paket yang sama)
writeFileSync(join(dist, 'pricing', 'social.html'), readFileSync(join(dist, 'pricing.html')));

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map((r) => `  <url><loc>${site}${r.path === '/' ? '/' : r.path}</loc><lastmod>${today}</lastmod><priority>${r.priority}</priority></url>`).join('\n')}
</urlset>
`
);
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);

console.log(`SEO: ${ROUTES.length} halaman, sitemap & robots.txt dibuat untuk ${site}`);

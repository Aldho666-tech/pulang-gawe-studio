// Infrastruktur: bahasa (ID/EN), router per halaman (hash), dan parallax.
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from './components/hooks';
import { routeFor, SITE_URL } from './seo';

/* ---------------- Bahasa ---------------- */
const LangCtx = createContext({ lang: 'id', setLang: () => {} });

const readLang = () => {
  try {
    const saved = localStorage.getItem('pg-lang');
    if (saved === 'id' || saved === 'en') return saved;
  } catch (e) { /* storage tidak tersedia */ }
  return 'id';
};

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(readLang);
  const setLang = (l) => {
    setLangState(l);
    try { localStorage.setItem('pg-lang', l); } catch (e) { /* abaikan */ }
  };
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  return <LangCtx.Provider value={{ lang, setLang }}>{children}</LangCtx.Provider>;
}

/** t(x): ambil teks sesuai bahasa aktif dari objek { id, en } */
export function useLang() {
  const { lang, setLang } = useContext(LangCtx);
  const t = (v) => (v && typeof v === 'object' && !Array.isArray(v) && 'id' in v ? v[lang] : v);
  return { lang, setLang, t };
}

/* ---------------- Router ----------------
   Alamat halaman biasa: / , /about , /services , /work , /pricing/social , /faq , /contact
   (alamat lama #/about otomatis dialihkan). Butuh server yang mengarahkan semua
   alamat ke index.html — sudah diatur di vercel.json dan public/_redirects. */
const parse = () => {
  const parts = window.location.pathname.split('/').filter(Boolean);
  return { path: '/' + (parts[0] || ''), param: parts[1] || null };
};

if (typeof window !== 'undefined' && window.location.hash.startsWith('#/')) {
  window.history.replaceState(null, '', window.location.hash.slice(1));
}

export function navigate(to) {
  if (to === window.location.pathname) return;
  window.history.pushState(null, '', to);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export function useRoute() {
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const on = () => setRoute(parse());
    // Semua link internal (href="/...") pindah halaman tanpa memuat ulang
    const click = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a || a.target || a.hasAttribute('download')) return;
      const href = a.getAttribute('href');
      if (!href || !href.startsWith('/') || href.startsWith('//')) return;
      if (/\.[a-z0-9]{2,4}$/i.test(href)) return; // file (gambar, pdf, dll.)
      e.preventDefault();
      navigate(href);
    };
    window.addEventListener('popstate', on);
    document.addEventListener('click', click);
    return () => {
      window.removeEventListener('popstate', on);
      document.removeEventListener('click', click);
    };
  }, []);
  return route;
}

export function Link({ to, children, className = '', ...rest }) {
  return (
    <a href={to} className={className} {...rest}>
      {children}
    </a>
  );
}

/* ---------------- SEO per halaman ---------------- */
const setMeta = (attr, key, val) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute('content', val);
};

export function useSeo(path, param, lang) {
  useEffect(() => {
    const r = routeFor(path, param);
    const url = SITE_URL + (r.path === '/' ? '/' : r.path); // selalu domain resmi, walau dibuka dari *.vercel.app
    const title = r.title[lang] || r.title.id;
    const desc = r.desc[lang] || r.desc.id;
    document.title = title;
    setMeta('name', 'description', desc);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:locale', lang === 'en' ? 'en_US' : 'id_ID');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', desc);
    let c = document.head.querySelector('link[rel="canonical"]');
    if (!c) { c = document.createElement('link'); c.rel = 'canonical'; document.head.appendChild(c); }
    c.href = url;
  }, [path, param, lang]);
}

/* ---------------- Parallax ---------------- */
function useScrollFrame(cb) {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let raf = 0;
    const run = () => { raf = 0; cb(); };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
      cancelAnimationFrame(raf);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
}

/** Bergerak naik/turun lebih lambat/cepat dari scroll. speed 0.1–0.4 */
export function Parallax({ speed = 0.15, children, className = '', as: Tag = 'div' }) {
  const ref = useRef(null);
  useScrollFrame(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.parentElement.getBoundingClientRect();
    const center = r.top + r.height / 2 - window.innerHeight / 2;
    el.style.transform = `translate3d(0, ${-center * speed}px, 0)`;
  });
  return <Tag ref={ref} className={`parallax ${className}`}>{children}</Tag>;
}

/** Gambar dalam bingkai yang bergeser pelan saat scroll */
export function ParallaxImage({ src, alt, className = '', strength = 12 }) {
  const frame = useRef(null);
  const img = useRef(null);
  useScrollFrame(() => {
    const f = frame.current;
    if (!f) return;
    const r = f.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2); // -1..1
    img.current.style.transform = `translate3d(0, ${p * strength}%, 0) scale(1.25)`;
  });
  return (
    <div ref={frame} className={`pimg ${className}`}>
      <img ref={img} src={src} alt={alt} loading="lazy" />
    </div>
  );
}

/* ---------------- Scene ----------------
   Pembungkus bagian halaman (scroll biasa, tanpa efek menumpuk). */
export function Scene({ children, className = '', id, dark = false, as: Tag = 'section' }) {
  return (
    <Tag id={id} className={`scene ${dark ? 'scene--dark' : ''}`}>
      <div className={`scene-inner ${className}`}>{children}</div>
    </Tag>
  );
}

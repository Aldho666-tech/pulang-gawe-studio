// Infrastruktur: bahasa (ID/EN), router per halaman (hash), dan parallax.
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from './components/hooks';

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

/* ---------------- Router (hash) ----------------
   Alamat halaman: #/ , #/about , #/services , #/work , #/pricing/social , #/faq , #/contact
   Hash dipakai supaya jalan di Netlify maupun dibuka langsung dari file. */
const parse = () => {
  const h = window.location.hash.replace(/^#/, '') || '/';
  const parts = h.split('/').filter(Boolean);
  return { path: '/' + (parts[0] || ''), param: parts[1] || null };
};

export function useRoute() {
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const on = () => setRoute(parse());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

export function Link({ to, children, className = '', ...rest }) {
  return (
    <a href={`#${to}`} className={className} {...rest}>
      {children}
    </a>
  );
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

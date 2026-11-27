// Animasi tambahan bergaya React Bits: DecryptedText, TrueFocus, FlowingMenu,
// StarBorder, GlareHover, AnimatedPrice.
import { useEffect, useRef, useState } from 'react';
import { useInView, prefersReducedMotion } from './hooks';

/* ---------------- DecryptedText ----------------
   Huruf acak yang "terurai" menjadi teks asli saat terlihat / di-hover. */
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export function DecryptedText({ text, className = '', speed = 30, hover = true }) {
  const ref = useRef(null);
  const inView = useInView(ref, { threshold: 0.6 });
  const [out, setOut] = useState(text);
  const timer = useRef(null);
  const run = () => {
    if (prefersReducedMotion()) return setOut(text);
    clearInterval(timer.current);
    let i = 0;
    timer.current = setInterval(() => {
      i += 0.5;
      setOut(
        [...text].map((ch, k) => (k < i || ch === ' ' ? ch : CHARS[Math.floor(Math.random() * CHARS.length)])).join('')
      );
      if (i >= text.length) clearInterval(timer.current);
    }, speed);
  };
  useEffect(() => {
    if (inView) run();
    return () => clearInterval(timer.current);
  }, [inView, text]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <span ref={ref} className={`decrypted ${className}`} onMouseEnter={hover ? run : undefined} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </span>
  );
}

/* ---------------- TrueFocus ----------------
   Fokus (kata tajam + bingkai sudut) berpindah dari kata ke kata. */
export function TrueFocus({ text, className = '', interval = 1600 }) {
  const words = text.split(' ');
  const [i, setI] = useState(0);
  const [box, setBox] = useState(null);
  const refs = useRef([]);
  const wrap = useRef(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const t = setInterval(() => setI((v) => (v + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);
  useEffect(() => {
    const el = refs.current[i];
    if (!el || !wrap.current) return;
    const p = wrap.current.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    setBox({ x: r.left - p.left, y: r.top - p.top, w: r.width, h: r.height });
  }, [i, text]);
  return (
    <span ref={wrap} className={`true-focus ${className}`}>
      {words.map((w, k) => (
        <span key={k} ref={(n) => (refs.current[k] = n)} className={`tf-word ${k === i ? 'is-focus' : ''}`}>
          {w}
        </span>
      ))}
      {box && (
        <span className="tf-frame" style={{ transform: `translate(${box.x}px, ${box.y}px)`, width: box.w, height: box.h }} aria-hidden="true">
          <i /><i /><i /><i />
        </span>
      )}
    </span>
  );
}

/* ---------------- FlowingMenu ----------------
   Baris menu; saat di-hover, pita kuning masuk dari arah kursor berisi teks berjalan. */
export function FlowingMenu({ items }) {
  return (
    <div className="flowing-menu">
      {items.map((it) => <FlowingItem key={it.href} {...it} />)}
    </div>
  );
}

function FlowingItem({ href, no, title, sub, marquee }) {
  const ref = useRef(null);
  const [state, setState] = useState({ on: false, from: 'top' });
  const edge = (e) => {
    const r = ref.current.getBoundingClientRect();
    return e.clientY - r.top < r.height / 2 ? 'top' : 'bottom';
  };
  const row = Array.from({ length: 4 }).map((_, i) => (
    <span key={i} className="fm-chunk">{marquee}<i>✦</i></span>
  ));
  return (
    <a
      ref={ref}
      href={href}
      className={`fm-item ${state.on ? 'is-on' : ''} from-${state.from}`}
      onMouseEnter={(e) => setState({ on: true, from: edge(e) })}
      onMouseLeave={(e) => setState({ on: false, from: edge(e) })}
    >
      <span className="fm-no">{no}</span>
      <span className="fm-title">{title}</span>
      <span className="fm-sub">{sub}</span>
      <span className="fm-arrow">→</span>
      <span className="fm-band" aria-hidden="true">
        <span className="fm-track">{row}{row}</span>
      </span>
    </a>
  );
}

/* ---------------- StarBorder ----------------
   Bingkai dengan cahaya yang berputar mengelilingi (dipakai di paket terlaris & tombol). */
export function StarBorder({ children, className = '', as: Tag = 'div', ...rest }) {
  return (
    <Tag className={`star-border ${className}`} {...rest}>
      <span className="sb-glow sb-glow--a" aria-hidden="true" />
      <span className="sb-glow sb-glow--b" aria-hidden="true" />
      <span className="sb-inner">{children}</span>
    </Tag>
  );
}

/* ---------------- GlareHover ----------------
   Kilau cahaya menyapu permukaan saat di-hover. */
export function GlareHover({ children, className = '', ...rest }) {
  return (
    <div className={`glare-hover ${className}`} {...rest}>
      {children}
    </div>
  );
}

/* ---------------- AnimatedPrice ----------------
   Harga menghitung naik dan berganti mulus saat paket berganti. */
export function AnimatedPrice({ value, className = '' }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    if (prefersReducedMotion()) return setShown(value);
    const start = from.current === value ? Math.round(value * 0.6) : from.current;
    let raf;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / 900);
      const e = 1 - Math.pow(1 - p, 3);
      const v = Math.round(start + (value - start) * e);
      setShown(v);
      if (p < 1) raf = requestAnimationFrame(tick);
      else from.current = value;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <span className={className}>{formatRp(shown)}</span>;
}

export const formatRp = (n) => 'Rp' + String(Math.round(n / 1000) * 1000).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

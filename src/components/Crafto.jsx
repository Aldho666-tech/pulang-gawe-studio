// Elemen khas layout Crafto "Web Agency", dibuat ulang dengan animasi bergaya React Bits:
// GiantText (kata raksasa yang bergeser saat scroll), Sunburst (garis memancar berputar),
// RotatingBadge (lencana teks melingkar), CircleLink (link dengan bulatan kuning),
// GridLines (garis grid vertikal di latar), ScrollProgress ("scroll to top" di kanan).
import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from './hooks';
import { Arrow } from './Icons';

/* ---------------- GiantText ---------------- */
export function GiantText({ text, className = '', from = 25, to = -25 }) {
  const ref = useRef(null);
  const inner = useRef(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = ref.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      inner.current.style.transform = `translate3d(${from + (to - from) * p}%,0,0)`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [from, to]);
  return (
    <div ref={ref} className={`giant ${className}`} aria-hidden="true">
      <span ref={inner}>{text}</span>
    </div>
  );
}

/* ---------------- Sunburst ---------------- */
export function Sunburst({ rays = 120, className = '' }) {
  const lines = [];
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2;
    const r1 = 100, r2 = 250;
    lines.push(
      <line key={i} x1={260 + Math.cos(a) * r1} y1={260 + Math.sin(a) * r1} x2={260 + Math.cos(a) * r2} y2={260 + Math.sin(a) * r2} />
    );
  }
  return (
    <svg className={`sunburst ${className}`} viewBox="0 0 520 520" aria-hidden="true">
      <g>{lines}</g>
    </svg>
  );
}

/* ---------------- RotatingBadge ---------------- */
export function RotatingBadge({ text, children, className = '' }) {
  const id = useRef('c' + Math.random().toString(36).slice(2, 8)).current;
  return (
    <div className={`rbadge ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="rbadge-text">
        <defs>
          <path id={id} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <text><textPath href={`#${id}`}>{text}</textPath></text>
      </svg>
      <span className="rbadge-center">{children}</span>
    </div>
  );
}

/* ---------------- CircleLink ---------------- */
export function CircleLink({ href, children, external, light }) {
  const ext = external ? { target: '_blank', rel: 'noreferrer' } : {};
  return (
    <a href={href} className={`circle-link ${light ? 'circle-link--light' : ''}`} {...ext}>
      <span className="circle-link-dot" />
      <span className="circle-link-text">{children}</span>
      <Arrow width="16" height="16" className="circle-link-arrow" />
    </a>
  );
}

/* ---------------- GridLines ---------------- */
export function GridLines() {
  return (
    <div className="gridlines" aria-hidden="true">
      <div className="gridlines-inner">
        {Array.from({ length: 9 }).map((_, i) => <span key={i} />)}
      </div>
    </div>
  );
}

/* ---------------- ScrollProgress ---------------- */
export function ScrollProgress() {
  // Diperbarui langsung ke elemen (tanpa render ulang React tiap scroll) supaya ringan di HP
  const [shown, setShown] = useState(false);
  const bar = useRef(null);
  useEffect(() => {
    let raf = 0, h = 0, lastShown = false;
    const measure = () => { h = document.documentElement.scrollHeight - window.innerHeight; };
    const update = () => {
      raf = 0;
      const p = h > 0 ? Math.min(1, window.scrollY / h) : 0;
      if (bar.current) bar.current.style.transform = `scaleY(${p})`;
      const s = p > 0.03;
      if (s !== lastShown) { lastShown = s; setShown(s); }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    const ro = new ResizeObserver(() => { measure(); on(); });
    ro.observe(document.body);
    measure(); update();
    window.addEventListener('scroll', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); ro.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return (
    <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className={`scroll-progress ${shown ? 'is-in' : ''}`} aria-label="Kembali ke atas">
      <span className="scroll-progress-label">Scroll to top</span>
      <span className="scroll-progress-bar"><span ref={bar} style={{ transform: 'scaleY(0)' }} /></span>
    </a>
  );
}

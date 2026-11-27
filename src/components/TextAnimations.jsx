// Komponen animasi teks bergaya React Bits (SplitText, BlurText, RotatingText,
// ShinyText, GradientText, ScrollReveal, CountUp) — tanpa dependensi tambahan.
import { useEffect, useRef, useState, Fragment } from 'react';
import { useInView, prefersReducedMotion } from './hooks';

/* ---------------- SplitText ---------------- */
export function SplitText({ text, as: Tag = 'span', className = '', splitBy = 'chars', stagger = 28, delay = 0, threshold = 0.2, immediate = false }) {
  const ref = useRef(null);
  const seen = useInView(ref, { threshold });
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    if (!immediate) return;
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setMounted(true)));
    return () => cancelAnimationFrame(r);
  }, [immediate]);
  const inView = immediate ? mounted : seen;
  const words = text.split(' ');
  let i = 0;
  return (
    <Tag ref={ref} className={`split ${inView ? 'is-in' : ''} ${className}`} aria-label={text}>
      {words.map((word, wi) => (
        <Fragment key={wi}>
          <span className="split-word" aria-hidden="true">
            {splitBy === 'words' ? (
              <span className="split-unit" style={{ transitionDelay: `${delay + i++ * stagger}ms` }}>{word}</span>
            ) : (
              [...word].map((ch, ci) => (
                <span key={ci} className="split-unit" style={{ transitionDelay: `${delay + i++ * stagger}ms` }}>
                  {ch}
                </span>
              ))
            )}
          </span>
          {wi < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </Tag>
  );
}

/* ---------------- BlurText ---------------- */
export function BlurText({ text, as: Tag = 'p', className = '', stagger = 60, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { threshold: 0.3 });
  const words = text.split(' ');
  return (
    <Tag ref={ref} className={`blur-text ${inView ? 'is-in' : ''} ${className}`}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="blur-word" style={{ transitionDelay: `${delay + i * stagger}ms` }}>{w}</span>
          {i < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </Tag>
  );
}

/* ---------------- RotatingText ---------------- */
export function RotatingText({ words, interval = 2400, className = '' }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const t = setInterval(() => setIdx((v) => (v + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);
  const word = words[idx];
  return (
    <span className={`rotating ${className}`} aria-live="polite">
      <span className="sr-only">{word}</span>
      <span className="rotating-inner" key={idx} aria-hidden="true">
        {[...word].map((ch, i) => (
          <span key={i} className="rotating-char" style={{ animationDelay: `${i * 35}ms` }}>
            {ch}
          </span>
        ))}
      </span>
    </span>
  );
}

/* ---------------- ShinyText ---------------- */
export function ShinyText({ text, className = '', speed = 3 }) {
  return (
    <span className={`shiny-text ${className}`} style={{ animationDuration: `${speed}s` }}>
      {text}
    </span>
  );
}

/* ---------------- GradientText ---------------- */
export function GradientText({ children, className = '' }) {
  return <span className={`gradient-text ${className}`}>{children}</span>;
}

/* ---------------- ScrollReveal ----------------
   Kata-kata menyala satu per satu mengikuti posisi scroll. */
export function ScrollReveal({ text, className = '', as: Tag = 'p' }) {
  const ref = useRef(null);
  const spans = useRef([]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      spans.current.forEach((s) => s && (s.style.opacity = 1));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // progress 0 saat atas elemen di 85% layar, 1 saat bawah elemen di 45% layar
      const start = vh * 0.85;
      const end = vh * 0.45;
      const total = r.height + (start - end);
      const p = Math.min(1, Math.max(0, (start - r.top) / total));
      const n = spans.current.length;
      spans.current.forEach((s, i) => {
        if (!s) return;
        const local = Math.min(1, Math.max(0, p * n * 1.15 - i));
        s.style.opacity = 0.14 + local * 0.86;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [text]);
  const words = text.split(' ');
  return (
    <Tag ref={ref} className={`scroll-reveal ${className}`}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span ref={(n) => (spans.current[i] = n)} className="sr-word">{w}</span>
          {i < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </Tag>
  );
}

/* ---------------- CountUp ---------------- */
export function CountUp({ to, suffix = '', duration = 2000, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { threshold: 0.5 });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) {
      setVal(to);
      return;
    }
    let raf;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      setVal(Math.round(eased * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return (
    <span ref={ref} className={className}>
      {val}
      {suffix}
    </span>
  );
}

/* ---------------- FadeContent ---------------- */
export function FadeContent({ children, className = '', delay = 0, y = 40, as: Tag = 'div', ...rest }) {
  const ref = useRef(null);
  const inView = useInView(ref, { threshold: 0.15 });
  return (
    <Tag
      ref={ref}
      className={`fade-content ${inView ? 'is-in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms`, '--fy': `${y}px` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

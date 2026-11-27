// Komponen interaktif bergaya React Bits: SpotlightCard, TiltedCard, Magnet,
// ClickSpark, Cursor.
import { useEffect, useRef, useState } from 'react';
import { isTouch, prefersReducedMotion } from './hooks';

/* ---------------- SpotlightCard ---------------- */
export function SpotlightCard({ children, className = '', color = 'rgba(251, 213, 3, 0.22)', ...rest }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`);
    ref.current.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} onMouseMove={onMove} className={`spotlight-card ${className}`} style={{ '--spot': color }} {...rest}>
      {children}
    </div>
  );
}

/* ---------------- TiltedCard ---------------- */
export function TiltedCard({ src, alt, caption, className = '', max = 12 }) {
  const ref = useRef(null);
  const [state, setState] = useState({ rx: 0, ry: 0, s: 1, cx: 0, cy: 0, hover: false });
  const onMove = (e) => {
    if (isTouch()) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setState({ rx: -py * max, ry: px * max, s: 1.03, cx: e.clientX - r.left, cy: e.clientY - r.top, hover: true });
  };
  const onLeave = () => setState({ rx: 0, ry: 0, s: 1, cx: 0, cy: 0, hover: false });
  return (
    <figure ref={ref} className={`tilted-card ${className}`} onMouseMove={onMove} onMouseLeave={onLeave}>
      <div
        className="tilted-inner"
        style={{ transform: `perspective(900px) rotateX(${state.rx}deg) rotateY(${state.ry}deg) scale(${state.s})` }}
      >
        <img src={src} alt={alt} loading="eager" />
        <div className="tilted-glare" style={{ background: `radial-gradient(circle at ${state.cx}px ${state.cy}px, rgba(255,255,255,.35), transparent 45%)`, opacity: state.hover ? 1 : 0 }} />
      </div>
      {caption && (
        <figcaption className="tilted-caption" style={{ left: state.cx, top: state.cy, opacity: state.hover ? 1 : 0 }}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/* ---------------- Magnet ---------------- */
export function Magnet({ children, padding = 60, strength = 3, className = '' }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });
  useEffect(() => {
    if (isTouch() || prefersReducedMotion()) return;
    const onMove = (e) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      if (Math.abs(dx) < r.width / 2 + padding && Math.abs(dy) < r.height / 2 + padding) {
        setPos({ x: dx / strength, y: dy / strength, active: true });
      } else setPos((p) => (p.active ? { x: 0, y: 0, active: false } : p));
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [padding, strength]);
  return (
    <span
      ref={ref}
      className={`magnet ${className}`}
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        transition: pos.active ? 'transform .25s ease-out' : 'transform .6s cubic-bezier(.2,.9,.3,1.4)',
      }}
    >
      {children}
    </span>
  );
}

/* ---------------- ClickSpark ---------------- */
export function ClickSpark({ color = '#FBD503', count = 9, radius = 26, size = 12 }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let sparks = [];
    let raf = 0;
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const draw = (t) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      sparks = sparks.filter((s) => {
        const p = (t - s.t0) / 450;
        if (p >= 1) return false;
        const e = p * (2 - p);
        const d = e * radius;
        const len = size * (1 - e);
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(s.x + d * Math.cos(s.a), s.y + d * Math.sin(s.a));
        ctx.lineTo(s.x + (d + len) * Math.cos(s.a), s.y + (d + len) * Math.sin(s.a));
        ctx.stroke();
        return true;
      });
      raf = sparks.length ? requestAnimationFrame(draw) : 0;
    };
    const onClick = (e) => {
      const t0 = performance.now();
      for (let i = 0; i < count; i++) sparks.push({ x: e.clientX, y: e.clientY, a: (2 * Math.PI * i) / count, t0 });
      if (!raf) raf = requestAnimationFrame(draw);
    };
    window.addEventListener('click', onClick);
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('click', onClick);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, [color, count, radius, size]);
  return <canvas ref={canvasRef} className="click-spark" aria-hidden="true" />;
}

/* ---------------- Cursor (dot + ring) ---------------- */
export function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const label = useRef(null);
  useEffect(() => {
    if (isTouch() || prefersReducedMotion()) return;
    document.documentElement.classList.add('has-cursor');
    let x = -100, y = -100, rx = -100, ry = -100, raf;
    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target.closest('a, button, [data-cursor]');
      ring.current.classList.toggle('is-hover', !!t);
      const text = t?.getAttribute?.('data-cursor') || '';
      ring.current.classList.toggle('is-label', !!text);
      label.current.textContent = text;
    };
    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('mousemove', onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('has-cursor');
    };
  }, []);
  return (
    <>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
      <div ref={ring} className="cursor-ring" aria-hidden="true">
        <span ref={label} />
      </div>
    </>
  );
}

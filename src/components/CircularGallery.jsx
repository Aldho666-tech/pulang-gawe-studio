// CircularGallery — galeri kartu melengkung (gaya React Bits "Circular Gallery").
// Bisa di-drag, digeser dengan tombol/keyboard, ikut berputar pelan saat halaman di-scroll,
// dan kartu bisa diklik untuk membuka gambar penuh.
import { useCallback, useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from './hooks';
import { ArrowLeft, ArrowRight } from './Icons';

export default function CircularGallery({ items, bend = 1, cardWidth = 300 }) {
  // gandakan supaya putarannya terasa tak berujung
  const list = items.length < 8 ? [...items, ...items, ...items].slice(0, Math.max(8, items.length * 2)) : items;
  const n = list.length;
  const wrap = useRef(null);
  const cards = useRef([]);
  const pos = useRef({ cur: 0, target: 0, scroll: 0 });
  const drag = useRef({ on: false, x: 0, start: 0, moved: 0 });
  const [open, setOpen] = useState(null);
  const [w, setW] = useState(cardWidth);

  useEffect(() => {
    const on = () => setW(window.innerWidth < 640 ? Math.min(220, window.innerWidth * 0.58) : cardWidth);
    on();
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, [cardWidth]);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const step = 0.3 * bend; // sudut antar kartu (radian)
    const R = (w * 1.18) / Math.sin(step); // jari-jari lingkaran
    let raf;
    let last = performance.now();
    const loop = (t) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      const p = pos.current;
      // putaran mengikuti scroll halaman saat galeri terlihat
      const el = wrap.current;
      if (el && !reduced) {
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight;
        p.scroll = ((vh - r.top) / (vh + r.height)) * 2.4;
      }
      if (!drag.current.on && !reduced) p.target += dt * 0.12; // hanyut pelan
      p.cur += (p.target - p.cur) * Math.min(1, dt * 7);
      const off = p.cur + p.scroll;
      for (let i = 0; i < n; i++) {
        const c = cards.current[i];
        if (!c) continue;
        let d = i - off;
        d = ((d % n) + n) % n;
        if (d > n / 2) d -= n;
        const a = d * step;
        const x = R * Math.sin(a);
        const y = R * (1 - Math.cos(a));
        const fade = Math.max(0, 1 - Math.max(0, Math.abs(d) - 1.6) / 1.2);
        c.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${a}rad)`;
        c.style.opacity = fade;
        c.style.zIndex = String(100 - Math.round(Math.abs(d) * 10));
        c.style.pointerEvents = fade > 0.5 ? 'auto' : 'none';
      }
      raf = visible ? requestAnimationFrame(loop) : 0;
    };
    // Hanya beranimasi saat galeri terlihat di layar (hemat baterai & lancar di HP)
    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
    }, { rootMargin: '100px' });
    if (wrap.current) io.observe(wrap.current);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [n, bend, w]);

  const nudge = (k) => {
    const p = pos.current;
    p.target = Math.round(p.target + p.scroll + k) - p.scroll;
  };

  const down = (e) => {
    drag.current = { on: true, x: e.clientX, start: pos.current.target, moved: 0 };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const move = (e) => {
    const d = drag.current;
    if (!d.on) return;
    const dx = e.clientX - d.x;
    d.moved = Math.max(d.moved, Math.abs(dx));
    pos.current.target = d.start - dx / (w * 1.15);
  };
  const up = () => {
    const d = drag.current;
    if (!d.on) return;
    d.on = false;
    if (d.moved > 6) nudge(0);
  };
  const click = (item) => {
    if (drag.current.moved > 6) return;
    setOpen(item);
  };

  const onKey = useCallback((e) => {
    if (e.key === 'Escape') setOpen(null);
  }, []);
  useEffect(() => {
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onKey]);

  return (
    <div className="cgallery">
      <div
        ref={wrap}
        className="cg-stage"
        style={{ '--cw': `${w}px` }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onPointerLeave={up}
        tabIndex={0}
        role="region"
        aria-label="Galeri karya"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') nudge(1);
          if (e.key === 'ArrowLeft') nudge(-1);
        }}
      >
        {list.map((it, i) => (
          <figure key={i} ref={(el) => (cards.current[i] = el)} className="cg-card">
            <button className="cg-img" onClick={() => click(it)} data-cursor="Buka" aria-label={it.title}>
              <img src={it.img} alt={it.title} draggable="false" loading="lazy" />
            </button>
            <figcaption>{it.title}</figcaption>
          </figure>
        ))}
      </div>
      <div className="cg-controls">
        <button onClick={() => nudge(-1)} aria-label="Sebelumnya"><ArrowLeft width="16" height="16" /></button>
        <span>Drag · Scroll</span>
        <button onClick={() => nudge(1)} aria-label="Berikutnya"><ArrowRight width="16" height="16" /></button>
      </div>

      {open && (
        <div className="cg-lightbox" onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={open.title}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={open.img} alt={open.title} />
            <figcaption>
              <strong>{open.title}</strong>
              {open.text && <span>{open.text}</span>}
            </figcaption>
          </figure>
          <button className="cg-close" onClick={() => setOpen(null)} aria-label="Tutup">×</button>
        </div>
      )}
    </div>
  );
}

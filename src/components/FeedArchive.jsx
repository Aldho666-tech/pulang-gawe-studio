// "Arsip Visual" — kartu feed Instagram yang terbang ke atas melewati teks besar
// saat discroll (terinspirasi tampilan portfolio "Visual Archive").
// Panggung menempel (sticky) setinggi layar; tiap kartu punya posisi, ukuran
// (kedalaman) dan kecepatan sendiri, jadi terasa seperti melayang di ruang 3D.
import { useEffect, useMemo, useRef } from 'react';
import { useLang } from '../lib';
import { prefersReducedMotion } from './hooks';
import { Eyebrow } from '../sections/Layout';

// Posisi kartu dibuat tersebar merata (deret "golden ratio" → tidak menumpuk di satu sisi):
// x = posisi horizontal (0 kiri – 1 kanan), d = kedalaman (0 jauh/kecil – 1 dekat/besar),
// start = kapan mulai naik (porsi scroll), r = kemiringan awal (derajat)
const makeSlots = (n) =>
  Array.from({ length: n }, (_, i) => {
    const x = (0.13 + i * 0.618034) % 1;
    const d = (0.35 + i * 0.414214) % 1;
    return { x, d, start: -0.12 + (i / (n - 1)) * 0.82, r: ((i * 37) % 15) - 7 };
  });

export default function FeedArchive({ items, clients = [], no = '04' }) {
  const { lang } = useLang();
  const section = useRef(null);
  const stage = useRef(null);
  const cards = useRef([]);

  // Pasangkan gambar ke slot; kalau gambar lebih sedikit, diulang
  const count = Math.min(24, Math.max(items.length, 12));
  const placed = useMemo(() => makeSlots(count).map((s, i) => ({ ...s, item: items[i % items.length] })), [items, count]);

  useEffect(() => {
    const sec = section.current;
    if (!sec) return;
    const reduced = prefersReducedMotion();
    let raf = 0, visible = false, W = 0, H = 0, mobile = false;

    const measure = () => {
      W = stage.current.clientWidth;
      H = stage.current.clientHeight;
      mobile = W < 700;
    };

    const render = () => {
      raf = 0;
      const r = sec.getBoundingClientRect();
      const total = sec.offsetHeight - H;
      const p = reduced ? 0.45 : Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
      placed.forEach((s, i) => {
        const el = cards.current[i];
        if (!el) return;
        const base = mobile ? W * 0.34 : Math.min(260, W * 0.17); // lebar kartu terdekat
        const w = base * (0.55 + s.d * 0.55);
        const h = w * 1.25;
        // u: 0 = baru masuk dari bawah, 1 = keluar di atas. Yang dekat bergerak lebih cepat.
        const dur = 0.36 - s.d * 0.1;
        const u = (p - s.start) / dur;
        if (mobile && i % 3 === 2) { el.style.opacity = '0'; return; } // HP: lebih sedikit kartu
        const y = H + 40 - u * (H + h + 80);
        const x = s.x * (W - w);
        const rot = s.r * (1 - u * 0.6);
        el.style.width = `${w}px`;
        el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg)`;
        el.style.opacity = u < -0.05 || u > 1.05 ? '0' : '1'; // penuh, tidak pudar
        // Makin ke atas makin blur (mulai dari tengah layar). Dibulatkan per 0,5px
        // supaya browser tidak menggambar ulang blur di setiap piksel scroll.
        const far = s.d < 0.2 ? 2.5 : 0;
        const rise = Math.max(0, Math.min(1, (u - 0.5) / 0.45));
        const blur = Math.round(Math.max(far, rise * 5) * 2) / 2;
        if (el._blur !== blur) {
          el._blur = blur;
          el.firstChild.style.filter = blur ? `blur(${blur}px)` : 'none';
        }
        el.style.zIndex = String(Math.round(s.d * 10) + (s.d > 0.5 ? 10 : 0));
      });
    };
    const on = () => { if (visible && !raf) raf = requestAnimationFrame(render); };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { measure(); on(); } }, { rootMargin: '200px' });
    io.observe(sec);
    const ro = new ResizeObserver(() => { measure(); on(); });
    ro.observe(stage.current);
    measure();
    render();
    window.addEventListener('scroll', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); };
  }, [placed]);

  return (
    <section ref={section} className="feed-archive" id="arsip-visual" aria-label={lang === 'id' ? 'Arsip desain feed Instagram' : 'Instagram feed design archive'}>
      <div ref={stage} className="fa-stage">
        <div className="fa-top container">
          <Eyebrow no={no}>{lang === 'id' ? 'Feed Instagram' : 'Instagram feed'}</Eyebrow>
        </div>

        <h2 className="fa-word" aria-hidden="true">
          {/* Kata "Visual" selalu hitam, di bahasa apa pun */}
          {lang === 'id' ? (
            <><span>Arsip</span><span className="fa-word-dark">Visual</span></>
          ) : (
            <><span className="fa-word-dark">Visual</span><span>Archive</span></>
          )}
        </h2>

        {placed.map((s, i) => (
          <figure key={i} ref={(el) => (cards.current[i] = el)} className="fa-card">
            <img src={s.item.src} alt={`Desain feed Instagram ${s.item.client}`.trim()} loading="lazy" decoding="async" draggable="false" />
          </figure>
        ))}

        <div className="fa-bottom container">
          <p>{lang === 'id' ? 'Desain feed yang kami buat untuk brand klien.' : 'Feed designs we made for client brands.'}</p>
          {clients.length > 0 && (
            <ul className="fa-clients">
              {clients.map((c) => <li key={c}>{c}</li>)}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

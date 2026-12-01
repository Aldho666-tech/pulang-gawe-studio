// "Arsip Visual" — kartu feed Instagram yang terbang ke atas melewati teks besar
// saat discroll (terinspirasi tampilan portfolio "Visual Archive").
// Panggung menempel (sticky) setinggi layar; tiap kartu punya posisi, ukuran
// (kedalaman) dan kecepatan sendiri, jadi terasa seperti melayang di ruang 3D.
import { useEffect, useMemo, useRef, useState } from 'react';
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

  // Gambar baru dipasang saat section sudah dekat (±1,5 layar), lalu langsung
  // di-decode semuanya — supaya tidak ada jeda saat kartu pertama kali muncul.
  const [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '150% 0px' });
    if (section.current) io.observe(section.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const sec = section.current;
    if (!sec) return;
    const reduced = prefersReducedMotion();
    // Browser modern: gerakan kartu diikat langsung ke scroll lewat CSS (animation-timeline),
    // dijalankan browser bersamaan dengan scroll → tidak tertinggal, mulus di HP.
    // Browser lama: dihitung JavaScript per frame (fallback di bawah).
    const css = !reduced && typeof CSS !== 'undefined' && CSS.supports('animation-timeline: view()') && CSS.supports('animation-range: contain 0% contain 100%');
    sec.classList.toggle('fa-css', css);
    let raf = 0, visible = false, W = 0, H = 0, mobile = false, top = 0, total = 1;
    const size = []; // ukuran kartu dihitung sekali per ukuran layar, bukan per frame
    const state = []; // nilai terakhir yang ditulis ke DOM, supaya tidak menulis ulang yang sama

    const measure = () => {
      if (!stage.current) return;
      W = stage.current.clientWidth;
      H = stage.current.clientHeight;
      mobile = W < 700;
      top = sec.getBoundingClientRect().top + window.scrollY;
      total = Math.max(1, sec.offsetHeight - H);
      const base = mobile ? W * 0.34 : Math.min(260, W * 0.17); // lebar kartu terdekat
      placed.forEach((s, i) => {
        const w = base * (0.55 + s.d * 0.55);
        size[i] = { w, h: w * 1.25 };
        const el = cards.current[i];
        if (el) {
          el.style.width = `${w}px`;
          el.style.zIndex = String(Math.round(s.d * 10) + (s.d > 0.5 ? 10 : 0));
          el.classList.toggle('fa-card--skip', mobile && i % 3 === 2); // HP: lebih sedikit kartu
          if (css) {
            const dur = 0.36 - s.d * 0.1;
            const h = w * 1.25;
            const st = el.style;
            st.setProperty('--x', `${(s.x * (W - w)).toFixed(1)}px`);
            st.setProperty('--y0', `${H + 40}px`);
            st.setProperty('--y1', `${-(h + 40)}px`);
            st.setProperty('--r0', `${s.r}deg`);
            st.setProperty('--r1', `${(s.r * 0.4).toFixed(2)}deg`);
            st.setProperty('--a0', `${(s.start * 100).toFixed(2)}%`);
            st.setProperty('--a1', `${((s.start + dur) * 100).toFixed(2)}%`);
            st.setProperty('--fb', s.d < 0.2 ? '2.5px' : '0px');
          }
        }
        state[i] = {};
      });
    };

    const render = () => {
      raf = 0;
      if (css) return; // CSS yang menggerakkan kartu
      const p = reduced ? 0.45 : Math.min(1, Math.max(0, (window.scrollY - top) / total));
      placed.forEach((s, i) => {
        const el = cards.current[i];
        if (!el) return;
        const st = state[i];
        const { w, h } = size[i];
        // u: 0 = baru masuk dari bawah, 1 = keluar di atas. Yang dekat bergerak lebih cepat.
        const dur = 0.36 - s.d * 0.1;
        const u = (p - s.start) / dur;
        const show = !(mobile && i % 3 === 2) && u > -0.05 && u < 1.05; // HP: lebih sedikit kartu
        if (st.show !== show) {
          st.show = show;
          el.style.visibility = show ? 'visible' : 'hidden';
          el.style.opacity = show ? '1' : '0';
        }
        if (!show) return; // kartu di luar layar tidak dihitung sama sekali
        const y = H + 40 - u * (H + h + 80);
        const x = s.x * (W - w);
        const rot = s.r * (1 - u * 0.6);
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
        // Makin ke atas makin blur (mulai dari tengah layar). Naik bertahap
        // (HP per 2px, desktop per 1px) supaya blur tidak digambar ulang tiap frame.
        const far = s.d < 0.2 ? 2.5 : 0;
        const rise = Math.max(0, Math.min(1, (u - 0.5) / 0.45));
        const step = mobile ? 2 : 1;
        const blur = Math.round(Math.max(far, rise * 5) / step) * step;
        const img = el.firstChild;
        if (img && st.blur !== blur) {
          st.blur = blur;
          img.style.filter = blur ? `blur(${blur}px)` : 'none';
        }
      });
    };
    const on = () => { if (visible && !raf) raf = requestAnimationFrame(render); };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { measure(); on(); } }, { rootMargin: '200px' });
    io.observe(sec);
    const ro = new ResizeObserver(() => { measure(); on(); });
    ro.observe(stage.current);
    ro.observe(document.body); // konten di atas berubah tinggi → posisi section diukur ulang
    measure();
    render();
    window.addEventListener('scroll', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); };
  }, [placed, near]);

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
            {near && <img src={s.item.src} alt={`Desain feed Instagram ${s.item.client}`.trim()} decoding="async" draggable="false" />}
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

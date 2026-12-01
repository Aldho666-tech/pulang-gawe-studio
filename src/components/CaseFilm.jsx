// Studi kasus (Skymoon, Fumure, ...) — gaya Pulang Gawe: judul + barisan kartu angka & video
// yang bergerak pelan di atas pita kuning miring. Video diputar saat terlihat.
import { useEffect, useRef } from 'react';
import { useLang } from '../lib';
import { SplitText, BlurText, FadeContent } from './TextAnimations';
import { prefersReducedMotion } from './hooks';
import { Eyebrow } from '../sections/Layout';
import { CircleLink } from './Crafto';
import { Instagram, TikTok } from './Icons';

function VideoCard({ f, handle, link, platform, title }) {
  const tiktok = platform === 'tiktok';
  const Icon = tiktok ? TikTok : Instagram;
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || prefersReducedMotion()) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.4 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <a className="cs-card cs-card--video" href={f.href || link} target="_blank" rel="noreferrer" data-cursor={tiktok ? 'TikTok' : 'Instagram'}>
      {f.clip ? <video ref={ref} src={f.clip} poster={f.poster} muted loop playsInline preload="none" /> : <img src={f.poster} alt={`${tiktok ? 'Video TikTok' : 'Reels'} ${title} ${f.rank} — ${f.views} views`} loading="lazy" decoding="async" />}
      {f.views && <span className="cs-views"><b>{f.rank}</b> {f.views} views</span>}
      <span className="cs-handle"><Icon width="12" height="12" /> {handle}</span>
      <span className="cs-play" aria-hidden="true">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z" /></svg>
      </span>
    </a>
  );
}

function StatCard({ f, t, tone }) {
  return (
    <div className={`cs-card cs-card--stat cs-card--${tone}`}>
      {f.label && <span className="cs-stat-label">{t(f.label)}</span>}
      <strong className="cs-stat-big">{f.big}</strong>
      <span className="cs-stat-rule" />
      {f.lines.map((l, k) => (
        <span key={k} className="cs-stat-line">{t(l)}</span>
      ))}
    </div>
  );
}

export default function CaseFilm({ data }) {
  const { t, lang } = useLang();
  const track = useRef(null);
  const st = useRef({ x: 0, hover: false });

  useEffect(() => {
    const el = track.current;
    if (!el || prefersReducedMotion()) return;
    let raf, last = performance.now(), speed = 0;
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      speed += ((st.current.hover ? 6 : 34) - speed) * Math.min(1, dt * 3);
      const half = el.scrollWidth / 3; // 3 salinan → layar lebar tetap penuh
      st.current.x = (st.current.x + speed * dt) % half;
      el.style.transform = `translate3d(${-st.current.x}px,0,0)`;
      raf = visible ? requestAnimationFrame(loop) : 0;
    };
    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
    });
    io.observe(el.parentElement);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);

  let statIndex = 0;
  const render = (keyPrefix) =>
    data.frames.map((f, i) =>
      f.type === 'video' ? (
        <VideoCard key={keyPrefix + i} f={f} handle={data.handle} link={data.link} platform={data.platform} title={data.title} />
      ) : (
        <StatCard key={keyPrefix + i} f={f} t={t} tone={statIndex++ % 2 ? 'dark' : 'yellow'} />
      )
    );

  return (
    <section className={`case-study section ${data.flip ? 'case-study--flip' : ''}`} id={data.id || 'studi-kasus'}>
      <div className="container cs-head">
        <div className="cs-head-left">
          <Eyebrow no={data.no || '03'}>{(lang === 'id' ? 'Studi kasus' : 'Case study') + (data.part ? ` · ${data.part}` : '')}</Eyebrow>
          <SplitText as="h2" key={lang + 't'} text={data.title} splitBy="words" stagger={80} className="h-xl cs-title" />
          <div className="cs-tags">
            <span>Social Media Management</span>
            <span>Content Production</span>
            <span className="cs-live"><i />{t(data.onAir)}</span>
          </div>
        </div>
        <FadeContent className="cs-head-right" delay={200}>
          <BlurText key={lang + 'd'} text={t(data.desc)} className="cs-desc" stagger={18} />
          <CircleLink href={data.link} external>{t(data.linkLabel)}</CircleLink>
        </FadeContent>
      </div>

      <div
        className="cs-band"
        onMouseEnter={() => (st.current.hover = true)}
        onMouseLeave={() => (st.current.hover = false)}
      >
        <div className="cs-window">
          <div ref={track} className="cs-track">
            {render('a')}
            {render('b')}
            {render('c')}
          </div>
        </div>
      </div>

      <div className="container cs-foot">
        <span>{t(data.source)}</span>
      </div>
    </section>
  );
}

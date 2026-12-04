import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { BRAND, NAV, UI, wa } from '../data';
import { useLang, Link, Parallax, Scene } from '../lib';
import { SplitText, BlurText } from '../components/TextAnimations';
import { DecryptedText, StarBorder } from '../components/Fx';
import { GiantText, CircleLink } from '../components/Crafto';
import { Aurora } from '../components/Backgrounds';
import { Magnet } from '../components/Interactive';
import { Arrow, Instagram, TikTok, WhatsApp } from '../components/Icons';

/* =========================== PRELOADER (animasi logo) =========================== */
export function Preloader({ onDone }) {
  const [out, setOut] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setOut(true), 2100);
    const t2 = setTimeout(onDone, 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);
  return (
    <div className={`preloader ${out ? 'is-out' : ''}`} aria-hidden="true">
      <div className="pl-logo">
        <img src={BRAND.markLight} alt="" className="pl-mark" />
        <span className="pl-text"><img src={BRAND.textLight} alt="" /></span>
      </div>
      <span className="pl-line" />
    </div>
  );
}

/* =========================== LANG SWITCH =========================== */
export function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className={`lang-switch is-${lang}`} role="group" aria-label="Language">
      <span className="lang-knob" aria-hidden="true" />
      <button onClick={() => setLang('id')} aria-pressed={lang === 'id'}>ID</button>
      <button onClick={() => setLang('en')} aria-pressed={lang === 'en'}>EN</button>
    </div>
  );
}

/* =========================== HEADER (kapsul melayang, minimalis) =========================== */
export function Header({ path }) {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [pill, setPill] = useState(null);
  const [hoverPill, setHoverPill] = useState(null);
  const linksRef = useRef(null);

  useEffect(() => {
    let lastY = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      if (y > lastY + 6 && y > 400) setHidden(true);
      else if (y < lastY - 6) setHidden(false);
      lastY = y;
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);
  useEffect(() => { setOpen(false); }, [path]);

  const box = (el) => (el ? { x: el.offsetLeft, w: el.offsetWidth } : null);
  const measure = () => setPill(box(linksRef.current?.querySelector('a.is-active')));
  useLayoutEffect(measure, [path, t(NAV[0].label)]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    if (linksRef.current) ro.observe(linksRef.current);
    return () => ro.disconnect();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <header className={`nb2 ${scrolled ? 'is-scrolled' : ''} ${hidden && !open ? 'is-hidden' : ''}`}>
        <Link to="/" className="nb2-logo" aria-label="Pulang Gawe Studio - Beranda">
          <img src={BRAND.markLight} alt="Pulang Gawe Studio" />
        </Link>
        <span className="nb2-sep" aria-hidden="true" />
        <nav ref={linksRef} className="nb2-links" aria-label="Menu" onMouseLeave={() => setHoverPill(null)}>
          {hoverPill && <span className="nb2-hover" style={{ transform: `translateX(${hoverPill.x}px)`, width: hoverPill.w }} aria-hidden="true" />}
          {pill && <span className="nb2-pill" style={{ transform: `translateX(${pill.x}px)`, width: pill.w }} aria-hidden="true" />}
          {NAV.map((l) => (
            <Link
              key={l.path}
              to={l.path}
              className={path === l.path ? 'is-active' : ''}
              onMouseEnter={(e) => setHoverPill(box(e.currentTarget))}
            >
              {t(l.label)}
            </Link>
          ))}
        </nav>
        <span className="nb2-sep" aria-hidden="true" />
        <LangSwitch />
        <a href={wa()} target="_blank" rel="noreferrer" className="nb2-cta">
          {t(UI.contact)}
          <span className="nb2-cta-arrow"><Arrow width="13" height="13" /></span>
        </a>
        <button className={`nb2-burger ${open ? 'is-open' : ''}`} onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <span /><span />
        </button>
      </header>
      <div className={`nb-menu ${open ? 'is-open' : ''}`}>
        <nav>
          <Link to="/" className={path === '/' ? 'is-active' : ''}>{t({ id: 'Beranda', en: 'Home' })}</Link>
          {NAV.map((l) => (
            <Link key={l.path} to={l.path} className={path === l.path ? 'is-active' : ''}>{t(l.label)}</Link>
          ))}
        </nav>
        <div className="nb-menu-foot">
          <LangSwitch />
          <a href={wa()} target="_blank" rel="noreferrer" className="nb-cta nb-cta--lg">{t(UI.contact)}</a>
        </div>
      </div>
    </>
  );
}

/* =========================== PAGE HEADER =========================== */
export function PageHeader({ label, title, intro, giant }) {
  const { t } = useLang();
  return (
    <Scene className="page-head">
      <div className="container page-head-inner">
        <span className="eyebrow"><DecryptedText text={t(label)} /></span>
        <SplitText as="h1" key={t(title)} text={t(title)} splitBy="words" stagger={70} className="h-xl page-title" />
        {intro && <BlurText key={t(intro)} text={t(intro)} className="page-intro" delay={300} stagger={30} />}
      </div>
      {giant && (
        <Parallax speed={0.08} className="page-head-giant">
          <GiantText text={t(giant)} from={6} to={-20} />
        </Parallax>
      )}

    </Scene>
  );
}

/* =========================== SECTION LABEL =========================== */
export function Eyebrow({ no, children }) {
  return (
    <span className="eyebrow">
      {no && <b>{no}</b>}
      <DecryptedText text={children} />
    </span>
  );
}

/* =========================== CTA BAND =========================== */
export function CtaBand() {
  const { t } = useLang();
  return (
    <Scene dark className="cta-band">
      <Aurora colors={['#FBD503', '#ED1C24', '#FFB703']} bg="#1b1b1b" speed={0.6} className="cta-aurora" />
      <div className="container cta-inner">
        <img src={BRAND.markLight} alt="" className="cta-mark" aria-hidden="true" />
        <Eyebrow>{t(UI.ctaBand.label)}</Eyebrow>
        <SplitText as="h2" key={t(UI.ctaBand.title)} text={t(UI.ctaBand.title)} splitBy="words" stagger={60} className="cta-title" />
        <p className="cta-sub">{t(UI.ctaBand.sub)}</p>
        <div className="cta-actions">
          <Magnet padding={50} strength={4}>
            <StarBorder as="a" href={wa()} target="_blank" rel="noreferrer" className="sb-btn">
              <WhatsApp width="18" height="18" /> {t(UI.cta)}
            </StarBorder>
          </Magnet>
          <CircleLink href="/pricing" light>{t(UI.seePricing)}</CircleLink>
        </div>
      </div>
    </Scene>
  );
}

/* =========================== FOOTER (kartu gelap + cahaya + tulisan raksasa) =========================== */
export function Footer() {
  const { t } = useLang();
  const socials = [
    { href: wa(), icon: <WhatsApp width="22" height="22" />, label: 'WhatsApp' },
    { href: BRAND.instagram, icon: <Instagram width="22" height="22" />, label: 'Instagram' },
    { href: BRAND.tiktok, icon: <TikTok width="22" height="22" />, label: 'TikTok' },
  ];
  return (
    <footer className="ft">
      <div className="ft-card">
        <div className="ft-glow" aria-hidden="true" />
        <div className="ft-top">
          <nav className="ft-nav">
            <Link to="/">{t({ id: 'Beranda', en: 'Home' })}</Link>
            {NAV.map((l) => <Link key={l.path} to={l.path}>{t(l.label)}</Link>)}
          </nav>
          <div className="ft-info">
            <div className="ft-social">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>{s.icon}</a>
              ))}
            </div>
            <a href={wa()} target="_blank" rel="noreferrer">WhatsApp: {BRAND.whatsappLabel}</a>
            <a href={BRAND.instagram} target="_blank" rel="noreferrer">Instagram: {BRAND.instagramHandle}</a>
            <a href={`mailto:${BRAND.email}`}>Email: {BRAND.email}</a>
            <span>Tangerang, Banten — Indonesia</span>
            <Link to="/jasa-kelola-sosial-media-tangerang" className="ft-seo-link">{t({ id: 'Jasa kelola sosial media Tangerang', en: 'Social media management in Tangerang' })} →</Link>
          </div>
        </div>
        <div className="ft-word" aria-hidden="true">
          <span>Pulang Gawe</span>
          <i className="ft-word-blur" />
        </div>
      </div>
      <div className="ft-bottom">
        <span>© {new Date().getFullYear()} Pulang Gawe Studio. {t(UI.rights)}</span>
        <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>{t(UI.backTop)} ↑</a>
      </div>
    </footer>
  );
}

/* =========================== FLOATING WA =========================== */
export function FloatingWa() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 500);
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <a href={wa()} target="_blank" rel="noreferrer" className={`float-wa ${show ? 'is-in' : ''}`} aria-label="WhatsApp">
      <WhatsApp width="26" height="26" />
    </a>
  );
}

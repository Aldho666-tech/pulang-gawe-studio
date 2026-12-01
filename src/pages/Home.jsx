import { useEffect, useState } from 'react';
import { CASE, CASE_FUMURE, FEED, FEED_CLIENTS, HERO_GALLERY, HOME, SERVICES, SERVICES_PAGE, PROJECTS, TESTIMONIALS, UI, wa } from '../data';
import { useLang, Link, Parallax, Scene } from '../lib';
import { SplitText, ScrollReveal } from '../components/TextAnimations';
import StepScroll from '../components/StepScroll';
import CircularGallery from '../components/CircularGallery';
import CircularCarousel from '../components/CircularCarousel';
import { GiantText, Sunburst, CircleLink, RotatingBadge } from '../components/Crafto';
import TextLoop from '../components/TextLoop';
import CaseFilm from '../components/CaseFilm';
import FeedArchive from '../components/FeedArchive';
import { Magnet } from '../components/Interactive';
import { Eyebrow, CtaBand } from '../sections/Layout';
import { Arrow, Spark } from '../components/Icons';

export default function Home({ ready }) {
  const { t, lang } = useLang();
  return (
    <>
      {/* ---------- 1. HERO ---------- */}
      <Scene className="hero">
        {ready && (
          <div className="hero-cc" aria-hidden="true">
            <CircularCarousel
              items={[...HERO_GALLERY, ...HERO_GALLERY, ...HERO_GALLERY]}
              preset="cylinder"
              intro="rise"
              cardWidth={200}
              aspectRatio={0.85}
              speed={14}
              captions={false}
              gap={25}
              tilt={-24}
              curve={1}
              perspective={2500}
              autoplay="drift"
              interval={3}
              direction="left"
              momentum={0.6}
              snap
              pauseOnHover
              focusOnClick
              draggable
              parallax={0.15}
              stretch={0.5}
              fadeColor="#ffffff"
              depthFade={0.75}
              innerShade={0.6}
              cornerRadius={12}
            />
          </div>
        )}
        <span className="dot dot--1" /><span className="dot dot--2" /><span className="dot dot--3" />
        <div className="hero-inner">
          {ready && (
            <>
              <Eyebrow>{t(HOME.label)}</Eyebrow>
              <div className="hero-title-wrap">
                <h1 className="hero-title">
                  <SplitText key={lang + '1'} text={t(HOME.line1)} splitBy="words" stagger={90} />
                  <br />
                  <SplitText key={lang + '2'} text={t(HOME.line2)} splitBy="words" stagger={90} delay={250} />
                </h1>
              </div>
              <p className="hero-sub">{t(HOME.sub)}</p>
              <div className="hero-actions">
                <Magnet>
                  <a href={wa()} target="_blank" rel="noreferrer" className="btn-pill btn-pill--lg">
                    {t(UI.cta)} <Arrow width="16" height="16" />
                  </a>
                </Magnet>
                <CircleLink href="/pricing">{t(UI.seePricing)}</CircleLink>
              </div>
            </>
          )}
        </div>
        <Parallax speed={0.15} className="hero-giant-wrap">
          <GiantText text={HOME.giant} className="giant--hero" from={10} to={-35} />
        </Parallax>
        <div className="hero-loop" aria-hidden="true">
          <TextLoop
            text="Pulang Gawe ✦ Creative Studio"
            shape="wave"
            speed={90}
            direction="forward"
            separator="✦"
            curviness={90}
            tilt={0}
            fontSize={46}
            fontWeight={800}
            letterSpacing={2}
            uppercase
            ribbon
            ribbonColor="#111111"
            color="#FBD503"
            ribbonWidth={86}
            edgeFade={0}
            cross={false}
            crossAngle={16}
            draggable={false}
            scrollBoost={0}
            outline={false}
            pauseOnHover
            outlineWidth={1.5}
          />
        </div>
      </Scene>

      {/* ---------- 2. PERNYATAAN ---------- */}
      <Scene className="section statement">
        <div className="container statement-grid">
          <Parallax speed={0.12}>
            <RotatingBadge text="PULANG GAWE • CREATIVE STUDIO • SOCIAL MEDIA • " className="statement-badge">
              <Spark width="28" height="28" />
            </RotatingBadge>
          </Parallax>
          <ScrollReveal key={lang} text={t(HOME.statement)} className="statement-text" />
        </div>
      </Scene>

      {/* ---------- 3. LAYANAN (scroll bertahap) ---------- */}
      <StepScroll
        eyebrow={<Eyebrow no="01">{t(HOME.servicesLabel)}</Eyebrow>}
        items={SERVICES.map((s) => ({
          no: s.no,
          tag: s.featured ? t(SERVICES_PAGE.main) : null,
          title: t(s.title),
          text: t(s.desc),
          points: t(s.points).slice(0, 4),
          action: (
            <div className="step-actions">
              <Link to={`/pricing/${s.key}`} className="btn-pill">{t(UI.seePricing)} <Arrow width="14" height="14" /></Link>
              <Link to="/services" className="text-link">{t(UI.learnMore)} →</Link>
            </div>
          ),
        }))}
      />

      {/* ---------- 4. KARYA (Circular Gallery) ---------- */}
      <Scene className="section home-work">
        <div className="container">
          <div className="row-head">
            <Eyebrow no="02">{t(HOME.workLabel)}</Eyebrow>
            <CircleLink href="/work">{t(UI.seeWork)}</CircleLink>
          </div>
        </div>
        <CircularGallery items={PROJECTS.map((p) => ({ img: p.img, title: p.title, text: t(p.desc) }))} />
      </Scene>

      {/* ---------- STUDI KASUS: SKYMOON ---------- */}
      <CaseFilm data={CASE} />
      <CaseFilm data={CASE_FUMURE} />

      {/* ---------- ARSIP VISUAL: feed Instagram terbang ---------- */}
      <FeedArchive items={FEED} clients={FEED_CLIENTS} />

      {/* ---------- 5. TESTIMONI ---------- */}
      <HomeTesti />

      {/* ---------- 6. CTA ---------- */}
      <CtaBand />
    </>
  );
}

function HomeTesti() {
  const { t } = useLang();
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setTimeout(() => setI((v) => (v + 1) % TESTIMONIALS.length), 6500);
    return () => clearTimeout(id);
  }, [i]);
  const q = TESTIMONIALS[i];
  return (
    <Scene className="section home-testi">
      <div className="container">
        <Eyebrow no="05">{t(HOME.testiLabel)}</Eyebrow>
        <div className="ht-body" key={i}>
          <SplitText as="blockquote" text={`“${t(q.quote)}”`} splitBy="words" stagger={35} immediate className="ht-quote" />
          <div className="ht-who"><strong>{q.name}</strong> <span>— {q.role}</span></div>
        </div>
        <div className="ht-dots">
          {TESTIMONIALS.map((_, k) => (
            <button key={k} className={k === i ? 'is-active' : ''} onClick={() => setI(k)} aria-label={`Testimoni ${k + 1}`} />
          ))}
        </div>
      </div>
    </Scene>
  );
}

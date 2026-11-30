import { useLayoutEffect, useRef, useState } from 'react';
import { PRICING, PRICING_PAGE, SERVICES, wa } from '../data';
import { useLang, Scene } from '../lib';
import { FadeContent } from '../components/TextAnimations';
import { StarBorder, AnimatedPrice, formatRp } from '../components/Fx';
import { SpotlightCard, Magnet } from '../components/Interactive';
import { PageHeader, CtaBand } from '../sections/Layout';
import { Check, Arrow, WhatsApp } from '../components/Icons';

export default function Pricing({ param }) {
  const { t, lang } = useLang();
  const key = PRICING[param] ? param : 'social';
  const svc = SERVICES.find((s) => s.key === key);
  const data = PRICING[key];

  // pil yang meluncur di tab layanan
  const tabsRef = useRef(null);
  const [pill, setPill] = useState(null);
  useLayoutEffect(() => {
    const el = tabsRef.current?.querySelector('.ptab.is-active');
    if (!el) return;
    setPill({ x: el.offsetLeft, w: el.offsetWidth });
  }, [key, lang]);

  return (
    <>
      <PageHeader label={PRICING_PAGE.label} title={PRICING_PAGE.title} intro={PRICING_PAGE.intro} giant={{ id: "harga", en: "pricing" }} />
      <Scene className="section section--top0 pricing">
        <div className="container">
          <div className="ptabs-wrap">
            <div className="ptabs" ref={tabsRef} role="tablist">
              {pill && <span className="ptab-pill" style={{ transform: `translateX(${pill.x}px)`, width: pill.w }} aria-hidden="true" />}
              {SERVICES.map((s) => (
                <a key={s.key} href={`/pricing/${s.key}`} role="tab" aria-selected={key === s.key} className={`ptab ${key === s.key ? 'is-active' : ''}`}>
                  {t(s.title)}
                </a>
              ))}
            </div>
          </div>

          <div className="plans" key={key}>
            {data.tiers.map((tier, i) => {
              const card = (
                <SpotlightCard className={`plan ${tier.popular ? 'plan--popular' : ''}`} color={tier.popular ? 'rgba(251,213,3,.18)' : 'rgba(251,213,3,.28)'}>
                  {tier.popular && <span className="plan-badge">{t(PRICING_PAGE.popular)}</span>}
                  <span className="plan-name">{tier.name}</span>
                  <p className="plan-desc">{t(tier.desc)}</p>
                  <div className="plan-price">
                    <small>{t(PRICING_PAGE.from)}</small>
                    <AnimatedPrice value={tier.price} className="plan-amount" />
                    <span className="plan-unit">{t(tier.unit)}</span>
                  </div>
                  <ul className="plan-features">
                    {t(tier.features).map((f) => (
                      <li key={f}><Check width="16" height="16" /> {f}</li>
                    ))}
                  </ul>
                  <a
                    href={wa(`Halo Pulang Gawe Studio, saya tertarik paket ${tier.name} (${t(svc.title)}) — ${formatRp(tier.price)} ${t(tier.unit)}.`)}
                    target="_blank"
                    rel="noreferrer"
                    className={`plan-btn ${tier.popular ? 'plan-btn--yellow' : ''}`}
                  >
                    {t(PRICING_PAGE.choose)} <Arrow width="15" height="15" />
                  </a>
                </SpotlightCard>
              );
              return (
                <FadeContent key={tier.name} delay={i * 120} y={50} className="plan-wrap">
                  {tier.popular ? <StarBorder className="plan-star">{card}</StarBorder> : card}
                </FadeContent>
              );
            })}
          </div>

          <FadeContent className="pricing-note" key={key + 'n'}>
            <strong>{t(PRICING_PAGE.notesTitle)}:</strong> {t(data.note)}
          </FadeContent>

          {data.offer && (
            <FadeContent className="pricing-offer" key={key + 'o'} delay={120}>
              <span className="pricing-offer-tag">{t(PRICING_PAGE.offerTag)}</span>
              <span className="pricing-offer-text">{t(data.offer)}</span>
              <a href={wa(`Halo Pulang Gawe Studio, saya mau tanya harga kontrak panjang untuk ${SERVICES.find((s) => s.key === key)?.title.id || ''}.`)} target="_blank" rel="noreferrer" className="pricing-offer-link">
                {t(PRICING_PAGE.offerAsk)} →
              </a>
            </FadeContent>
          )}

          <FadeContent className="custom-plan">
            <div>
              <h3>{t(PRICING_PAGE.customTitle)}</h3>
              <p>{t(PRICING_PAGE.customSub)}</p>
            </div>
            <Magnet padding={40} strength={4}>
              <a href={wa('Halo, saya mau tanya paket custom / gabungan layanan.')} target="_blank" rel="noreferrer" className="btn-pill btn-pill--lg">
                <WhatsApp width="16" height="16" /> WhatsApp
              </a>
            </Magnet>
          </FadeContent>
        </div>
      </Scene>
      <CtaBand />
    </>
  );
}

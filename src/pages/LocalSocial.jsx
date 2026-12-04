// Halaman khusus SEO: "Jasa Kelola Sosial Media Tangerang".
// Isinya lengkap (layanan, harga, area, bukti, cara kerja, FAQ) supaya Google
// menganggapnya halaman yang paling relevan untuk pencarian itu.
import { useState } from 'react';
import { LOCAL_SOCIAL as L, PRICING, CASE, wa } from '../data';
import { useLang, Link, Scene } from '../lib';
import { FadeContent } from '../components/TextAnimations';
import { formatRp } from '../components/Fx';
import { PageHeader, CtaBand, Eyebrow } from '../sections/Layout';
import CaseFilm from '../components/CaseFilm';
import { Check, Plus, Arrow } from '../components/Icons';

export default function LocalSocial() {
  const { t } = useLang();
  const [open, setOpen] = useState(0);
  const tiers = PRICING.social.tiers;

  return (
    <>
      <PageHeader label={L.label} title={L.title} intro={L.intro} giant={L.giant} />

      {/* Kenapa */}
      <Scene className="section section--top0">
        <div className="container">
          <Eyebrow no="01">{t({ id: 'Kenapa kami', en: 'Why us' })}</Eyebrow>
          <h2 className="h-lg ls-h2">{t(L.whyTitle)}</h2>
          <div className="ls-why">
            {L.why.map((w, i) => (
              <FadeContent key={i} delay={i * 100} className="ls-card">
                <span className="ls-card-no">0{i + 1}</span>
                <h3>{t(w.t)}</h3>
                <p>{t(w.d)}</p>
              </FadeContent>
            ))}
          </div>
        </div>
      </Scene>

      {/* Yang didapat */}
      <Scene className="section section--top0">
        <div className="container">
          <Eyebrow no="02">{t(L.getTitle)}</Eyebrow>
          <h2 className="h-lg ls-h2">{t({ id: 'Semua urusan Instagram & TikTok, kami yang pegang.', en: 'We take care of everything on Instagram & TikTok.' })}</h2>
          <ul className="ls-get">
            {t(L.get).map((g) => (
              <li key={g}><Check width="16" height="16" /> {g}</li>
            ))}
          </ul>
        </div>
      </Scene>

      {/* Harga */}
      <Scene className="section section--top0">
        <div className="container">
          <Eyebrow no="03">{t({ id: 'Harga', en: 'Pricing' })}</Eyebrow>
          <h2 className="h-lg ls-h2">{t(L.priceTitle)}</h2>
          <div className="ls-prices">
            {tiers.map((tier) => (
              <FadeContent key={tier.name} className={`ls-price ${tier.popular ? 'is-popular' : ''}`}>
                <h3>{tier.name}</h3>
                <p className="ls-price-num">{formatRp(tier.price)} <small>{t(tier.unit)}</small></p>
                <ul>
                  {t(tier.features).map((f) => <li key={f}><Check width="14" height="14" /> {f}</li>)}
                </ul>
              </FadeContent>
            ))}
          </div>
          <p className="ls-note">{t(L.priceNote)}</p>
          <div className="ls-actions">
            <Link to="/pricing" className="btn-pill">{t({ id: 'Lihat detail paket', en: 'See plan details' })} <Arrow width="14" height="14" /></Link>
            <a href={wa('Halo Pulang Gawe Studio, saya mau tanya jasa kelola sosial media untuk bisnis saya di Tangerang.')} target="_blank" rel="noreferrer" className="text-link">
              {t({ id: 'Tanya via WhatsApp', en: 'Ask on WhatsApp' })} →
            </a>
          </div>
        </div>
      </Scene>

      {/* Bukti: Skymoon BSD */}
      <CaseFilm data={{ ...CASE, no: '04', part: null }} />

      {/* Area */}
      <Scene className="section section--top0">
        <div className="container">
          <Eyebrow no="05">{t(L.areaTitle)}</Eyebrow>
          <h2 className="h-lg ls-h2">{t({ id: 'Melayani bisnis di seluruh Tangerang Raya.', en: 'Serving businesses across Greater Tangerang.' })}</h2>
          <p className="ls-lead">{t(L.areaText)}</p>
          <ul className="ls-areas">
            {L.areas.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </div>
      </Scene>

      {/* Cara kerja */}
      <Scene className="section section--top0">
        <div className="container">
          <Eyebrow no="06">{t(L.stepsTitle)}</Eyebrow>
          <ol className="ls-steps">
            {L.steps.map((s, i) => (
              <FadeContent as="li" key={i} delay={i * 90} className="ls-step">
                <span className="ls-step-no">0{i + 1}</span>
                <h3>{t(s.t)}</h3>
                <p>{t(s.d)}</p>
              </FadeContent>
            ))}
          </ol>
        </div>
      </Scene>

      {/* FAQ */}
      <Scene className="section section--top0">
        <div className="container faq-wrap">
          <Eyebrow no="07">FAQ</Eyebrow>
          <h2 className="h-lg ls-h2">{t(L.faqTitle)}</h2>
          {L.faq.map((f, i) => (
            <div key={i} className={`faq-item ${open === i ? 'is-open' : ''}`}>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                <span className="faq-no">0{i + 1}</span>
                <span className="faq-q">{t(f.q)}</span>
                <Plus className="faq-icon" width="18" height="18" />
              </button>
              <div className="faq-a"><div><p>{t(f.a)}</p></div></div>
            </div>
          ))}
        </div>
      </Scene>

      <CtaBand />
    </>
  );
}

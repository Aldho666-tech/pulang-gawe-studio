import { SERVICES, SERVICES_PAGE, UI, wa } from '../data';
import { useLang, Link, Scene } from '../lib';
import { FadeContent } from '../components/TextAnimations';
import { GlareHover } from '../components/Fx';
import { PageHeader, CtaBand } from '../sections/Layout';
import { Check, Arrow } from '../components/Icons';

export default function Services() {
  const { t } = useLang();
  return (
    <>
      <PageHeader label={SERVICES_PAGE.label} title={SERVICES_PAGE.title} intro={SERVICES_PAGE.intro} giant={{ id: "layanan", en: "services" }} />
      {SERVICES.map((s) => (
        <Scene key={s.key} id={s.key} className="svc-scene">
          <div className="container">
            <article className="svc-row">
              <div className="svc-row-side">
                <span className="svc-row-no">{s.no}</span>
              </div>
              <FadeContent className="svc-row-main">
                <h2>
                  {t(s.title)}
                  {s.featured && <em className="tag-yellow">{t(SERVICES_PAGE.main)}</em>}
                </h2>
                <p className="svc-row-desc">{t(s.desc)}</p>
                <GlareHover className="svc-incl">
                  <span className="svc-incl-label">{t(SERVICES_PAGE.includes)}</span>
                  <ul>
                    {t(s.points).map((p) => (
                      <li key={p}><Check width="16" height="16" /> {p}</li>
                    ))}
                  </ul>
                </GlareHover>
                <div className="svc-row-actions">
                  <Link to={`/pricing/${s.key}`} className="btn-pill">{t(UI.seePricing)} <Arrow width="14" height="14" /></Link>
                  {s.key === 'social' && (
                    <Link to="/jasa-kelola-sosial-media-tangerang" className="text-link">{t({ id: 'Jasa kelola sosmed di Tangerang', en: 'Social media management in Tangerang' })} →</Link>
                  )}
                  <a href={wa(`Halo, saya tertarik dengan layanan ${t(s.title)}.`)} target="_blank" rel="noreferrer" className="text-link">
                    {t(UI.ask)} →
                  </a>
                </div>
              </FadeContent>
            </article>
          </div>
        </Scene>
      ))}
      <CtaBand />
    </>
  );
}

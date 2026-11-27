import { ABOUT, BRAND } from '../data';
import { useLang, Scene } from '../lib';
import StepScroll from '../components/StepScroll';
import { ScrollReveal, CountUp, FadeContent } from '../components/TextAnimations';
import { SpotlightCard } from '../components/Interactive';
import { PageHeader, Eyebrow, CtaBand } from '../sections/Layout';

export default function About() {
  const { t, lang } = useLang();
  return (
    <>
      <PageHeader label={ABOUT.label} title={ABOUT.title} intro={ABOUT.intro} giant={{ id: "tentang", en: "about" }} />

      <Scene className="about-hero-img">
        <div className="container">
          <FadeContent y={60}>
            <div className="about-team"><img src={BRAND.team} alt="Tim Pulang Gawe Studio" /></div>
          </FadeContent>
        </div>
      </Scene>

      <Scene className="section">
        <div className="container two-col">
          <Eyebrow no="01">{lang === 'id' ? 'Cerita kami' : 'Our story'}</Eyebrow>
          <ScrollReveal key={lang} text={t(ABOUT.story)} className="lead-text" />
        </div>
      </Scene>

      <Scene className="section section--tight">
        <div className="container stats-row-4">
          {ABOUT.stats.map((s, i) => (
            <FadeContent key={i} delay={i * 120} className="stat">
              <CountUp to={s.value} suffix={s.suffix} className="stat-num" />
              <span className="stat-label">{t(s.label)}</span>
            </FadeContent>
          ))}
        </div>
      </Scene>

      <Scene className="section">
        <div className="container">
          <Eyebrow no="02">{t(ABOUT.valuesLabel)}</Eyebrow>
          <div className="values">
            {ABOUT.values.map((v, i) => (
              <FadeContent key={i} delay={i * 120}>
                <SpotlightCard className="value-card" color="rgba(251,213,3,.35)">
                  <span className="value-no">0{i + 1}</span>
                  <h3>{t(v.title)}</h3>
                  <p>{t(v.desc)}</p>
                </SpotlightCard>
              </FadeContent>
            ))}
          </div>
        </div>
      </Scene>

      <StepScroll
        eyebrow={<Eyebrow no="03">{t(ABOUT.processLabel)}</Eyebrow>}
        items={ABOUT.process.map((p, i) => ({ no: '0' + (i + 1), title: t(p.title), text: t(p.desc) }))}
      />

      <CtaBand />
    </>
  );
}

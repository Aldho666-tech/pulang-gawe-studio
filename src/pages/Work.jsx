import { useState } from 'react';
import { PROJECTS, WORK_PAGE, BRAND } from '../data';
import { useLang, Scene } from '../lib';
import { FadeContent } from '../components/TextAnimations';
import { TiltedCard } from '../components/Interactive';
import { CircleLink } from '../components/Crafto';
import CircularGallery from '../components/CircularGallery';
import { PageHeader, CtaBand } from '../sections/Layout';

export default function Work() {
  const { t } = useLang();
  const tags = ['all', ...new Set(PROJECTS.map((p) => p.tag))];
  const [tag, setTag] = useState('all');
  const list = PROJECTS.filter((p) => tag === 'all' || p.tag === tag);
  return (
    <>
      <PageHeader label={WORK_PAGE.label} title={WORK_PAGE.title} intro={WORK_PAGE.intro} giant={{ id: "portofolio", en: "works" }} />
      <Scene className="section work-gallery">
        <CircularGallery items={PROJECTS.map((p) => ({ img: p.img, title: p.title, text: t(p.desc) }))} />
      </Scene>
      <Scene className="section">
        <div className="container">
          <div className="chips" role="tablist">
            {tags.map((tg) => (
              <button key={tg} role="tab" aria-selected={tag === tg} className={`chip ${tag === tg ? 'is-active' : ''}`} onClick={() => setTag(tg)}>
                {tg === 'all' ? t(WORK_PAGE.all) : tg}
              </button>
            ))}
          </div>
          <div className="work-grid" key={tag}>
            {list.map((p, i) => (
              <FadeContent key={p.title} delay={i * 100} className={`work-card ${i % 2 ? 'work-card--low' : ''}`}>
                <a href={BRAND.instagram} target="_blank" rel="noreferrer" data-cursor="Instagram">
                  <TiltedCard src={p.img} alt={p.title} max={8} />
                  <div className="work-meta">
                    <div>
                      <h3>{p.title}</h3>
                      <p>{t(p.desc)}</p>
                    </div>
                    <span className="work-tag">{p.tag}</span>
                  </div>
                </a>
              </FadeContent>
            ))}
          </div>
          <div className="center-link">
            <CircleLink href={BRAND.instagram} external>{t(WORK_PAGE.more)}</CircleLink>
          </div>
        </div>
      </Scene>
      <CtaBand />
    </>
  );
}

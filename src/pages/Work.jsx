import { useState } from 'react';
import { PROJECTS, WORK_PAGE, BRAND, CASE, CASE_FUMURE, FEED, FEED_CLIENTS } from '../data';
import { useLang, Scene } from '../lib';
import { FadeContent } from '../components/TextAnimations';
import { TiltedCard } from '../components/Interactive';
import { CircleLink } from '../components/Crafto';
import CircularGallery from '../components/CircularGallery';
import { PageHeader, CtaBand, Eyebrow } from '../sections/Layout';
import CaseFilm from '../components/CaseFilm';
import FeedArchive from '../components/FeedArchive';

// Grid semua desain feed, bisa difilter per klien
function FeedGrid() {
  const { t, lang } = useLang();
  const [client, setClient] = useState('all');
  const list = FEED.filter((f) => client === 'all' || f.client === client);
  return (
    <Scene className="section feed-grid-section">
      <div className="container">
        <Eyebrow no="03">{lang === 'id' ? 'Semua desain feed' : 'All feed designs'}</Eyebrow>
        <h2 className="h-lg feed-grid-title">{lang === 'id' ? 'Desain feed untuk klien kami.' : 'Feed designs for our clients.'}</h2>
        <div className="chips" role="tablist">
          {['all', ...FEED_CLIENTS].map((c) => (
            <button key={c} role="tab" aria-selected={client === c} className={`chip ${client === c ? 'is-active' : ''}`} onClick={() => setClient(c)}>
              {c === 'all' ? t(WORK_PAGE.all) : c}
            </button>
          ))}
        </div>
        <div className="feed-grid" key={client}>
          {list.map((f, i) => (
            <FadeContent key={f.src} delay={(i % 4) * 80} className="feed-tile">
              <img src={f.src} alt={`Desain feed Instagram ${f.client}`.trim()} loading="lazy" decoding="async" />
              {f.client && <span className="feed-tile-client">{f.client}</span>}
            </FadeContent>
          ))}
        </div>
      </div>
    </Scene>
  );
}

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

      {/* Studi kasus social media */}
      <CaseFilm data={{ ...CASE, no: '01' }} />
      <CaseFilm data={{ ...CASE_FUMURE, no: '01' }} />

      {/* Feed Instagram melayang + grid lengkap */}
      <FeedArchive items={FEED} clients={FEED_CLIENTS} no="02" />
      <FeedGrid />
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

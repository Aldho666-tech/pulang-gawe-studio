import { useState } from 'react';
import { FAQ, FAQ_PAGE } from '../data';
import { useLang, Scene } from '../lib';
import { FadeContent } from '../components/TextAnimations';
import { PageHeader, CtaBand } from '../sections/Layout';
import { Plus } from '../components/Icons';

export default function Faq() {
  const { t } = useLang();
  const [open, setOpen] = useState(0);
  return (
    <>
      <PageHeader label={FAQ_PAGE.label} title={FAQ_PAGE.title} intro={FAQ_PAGE.intro} giant={{ id: "tanya", en: "ask" }} />
      <Scene className="section section--top0">
        <div className="container faq-wrap">
          {FAQ.map((f, i) => (
            <FadeContent key={i} delay={i * 80} className={`faq-item ${open === i ? 'is-open' : ''}`} y={20}>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                <span className="faq-no">0{i + 1}</span>
                <span className="faq-q">{t(f.q)}</span>
                <Plus className="faq-icon" width="18" height="18" />
              </button>
              <div className="faq-a"><div><p>{t(f.a)}</p></div></div>
            </FadeContent>
          ))}
        </div>
      </Scene>
      <CtaBand />
    </>
  );
}

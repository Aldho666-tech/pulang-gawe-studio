// StepScroll — layar "menempel" (sticky) dan isi berganti satu langkah per scroll,
// dengan parallax halus pada nomor & visual. Cocok supaya klien membaca satu per satu.
import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from './hooks';

export default function StepScroll({ eyebrow, items, renderVisual }) {
  const ref = useRef(null);
  const [state, setState] = useState({ i: 0, p: 0, local: 0 });
  const n = items.length;

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / total));
      const f = p * n;
      const i = Math.min(n - 1, Math.floor(f));
      setState({ i, p, local: Math.min(1, f - i) });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
      cancelAnimationFrame(raf);
    };
  }, [n]);

  const goTo = (k) => {
    const el = ref.current;
    const total = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY + (total * (k + 0.15)) / n;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  const shift = prefersReducedMotion() ? 0 : (state.local - 0.5) * (typeof window !== 'undefined' && window.innerWidth < 900 ? -24 : -60);

  return (
    <section ref={ref} className="steps" style={{ height: `${n * 90 + 40}vh` }}>
      <div className="steps-sticky">
        <div className="container steps-grid">
          <aside className="steps-side">
            {eyebrow}
            <div className="steps-count">
              <span key={state.i} className="steps-count-now">{String(state.i + 1).padStart(2, '0')}</span>
              <span className="steps-count-total">/ {String(n).padStart(2, '0')}</span>
            </div>
            <ol className="steps-list">
              {items.map((it, k) => (
                <li key={k} className={k === state.i ? 'is-active' : k < state.i ? 'is-done' : ''}>
                  <button onClick={() => goTo(k)}>{it.title}</button>
                </li>
              ))}
            </ol>
            <div className="steps-bar"><span style={{ transform: `scaleX(${state.p})` }} /></div>
          </aside>

          <div className="steps-stage">
            {items.map((it, k) => (
              <article
                key={k}
                className={`step-panel ${k === state.i ? 'is-active' : k < state.i ? 'is-past' : 'is-next'}`}
                aria-hidden={k !== state.i}
              >
                <span className="step-panel-no" style={{ transform: `translate3d(0, ${k === state.i ? shift : 0}px, 0)` }}>
                  {it.no}
                </span>
                <div className="step-panel-body">
                  {it.tag && <em className="tag-yellow step-tag">{it.tag}</em>}
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                  {it.points && (
                    <ul>
                      {it.points.map((pt) => <li key={pt}>{pt}</li>)}
                    </ul>
                  )}
                  {it.action}
                </div>
                {renderVisual && (
                  <div className="step-visual" style={{ transform: `translate3d(0, ${k === state.i ? shift * 0.6 : 0}px, 0)` }}>
                    {renderVisual(it, k)}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

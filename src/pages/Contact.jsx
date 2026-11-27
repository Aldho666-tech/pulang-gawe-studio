import { useState } from 'react';
import { BRAND, CONTACT_PAGE, SERVICES, wa } from '../data';
import { useLang, Scene } from '../lib';
import { FadeContent } from '../components/TextAnimations';
import { GlareHover, StarBorder } from '../components/Fx';
import { PageHeader } from '../sections/Layout';
import { WhatsApp, Instagram, TikTok, Arrow } from '../components/Icons';

export default function Contact() {
  const { t, lang } = useLang();
  const [f, setF] = useState({ name: '', business: '', service: '', message: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const lines = lang === 'id'
      ? ['Halo Pulang Gawe Studio!', `Nama: ${f.name}`, `Usaha/brand: ${f.business || '-'}`, `Layanan: ${f.service || '-'}`, `Kebutuhan: ${f.message || '-'}`]
      : ['Hello Pulang Gawe Studio!', `Name: ${f.name}`, `Business/brand: ${f.business || '-'}`, `Service: ${f.service || '-'}`, `Needs: ${f.message || '-'}`];
    window.open(wa(lines.join('\n')), '_blank', 'noopener');
  };

  const direct = [
    { href: wa(), icon: <WhatsApp width="22" height="22" />, label: 'WhatsApp', value: BRAND.whatsappLabel },
    { href: BRAND.instagram, icon: <Instagram width="22" height="22" />, label: 'Instagram', value: BRAND.instagramHandle },
    { href: BRAND.tiktok, icon: <TikTok width="22" height="22" />, label: 'TikTok', value: BRAND.tiktokHandle },
  ];

  return (
    <>
      <PageHeader label={CONTACT_PAGE.label} title={CONTACT_PAGE.title} intro={CONTACT_PAGE.intro} giant={{ id: "halo", en: "hello" }} />
      <Scene className="section section--top0">
        <div className="container contact-grid">
          <FadeContent as="form" className="contact-form" onSubmit={submit}>
            <label className="field">
              <span>{t(CONTACT_PAGE.name)}</span>
              <input required value={f.name} onChange={set('name')} autoComplete="name" />
            </label>
            <label className="field">
              <span>{t(CONTACT_PAGE.business)}</span>
              <input value={f.business} onChange={set('business')} autoComplete="organization" />
            </label>
            <label className="field">
              <span>{t(CONTACT_PAGE.service)}</span>
              <select value={f.service} onChange={set('service')}>
                <option value="">—</option>
                {SERVICES.map((s) => <option key={s.key} value={t(s.title)}>{t(s.title)}</option>)}
                <option value={t(CONTACT_PAGE.other)}>{t(CONTACT_PAGE.other)}</option>
              </select>
            </label>
            <label className="field">
              <span>{t(CONTACT_PAGE.message)}</span>
              <textarea rows="4" value={f.message} onChange={set('message')} />
            </label>
            <StarBorder as="button" type="submit" className="sb-btn sb-btn--dark">
              <WhatsApp width="18" height="18" /> {t(CONTACT_PAGE.send)}
            </StarBorder>
          </FadeContent>

          <div className="contact-direct">
            <span className="eyebrow">{t(CONTACT_PAGE.direct)}</span>
            {direct.map((d, i) => (
              <FadeContent key={d.label} delay={150 + i * 100}>
                <GlareHover className="direct-card">
                  <a href={d.href} target="_blank" rel="noreferrer">
                    <span className="direct-icon">{d.icon}</span>
                    <span className="direct-text"><small>{d.label}</small>{d.value}</span>
                    <Arrow width="18" height="18" className="direct-arrow" />
                  </a>
                </GlareHover>
              </FadeContent>
            ))}
          </div>
        </div>
      </Scene>
    </>
  );
}

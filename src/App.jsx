import { useCallback, useEffect, useRef, useState } from 'react';
import { LangProvider, useRoute, useLang, useSeo } from './lib';
import { Preloader, Header, Footer } from './sections/Layout';
import { ClickSpark, Cursor } from './components/Interactive';
import { GridLines, ScrollProgress } from './components/Crafto';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Work from './pages/Work';
import Pricing from './pages/Pricing';
import Faq from './pages/Faq';
import Contact from './pages/Contact';
import LocalSocial from './pages/LocalSocial';

const PAGES = {
  '/': Home,
  '/about': About,
  '/services': Services,
  '/work': Work,
  '/pricing': Pricing,
  '/faq': Faq,
  '/contact': Contact,
  '/jasa-kelola-sosial-media-tangerang': LocalSocial,
};

function Site() {
  const { path, param } = useRoute();
  const { lang } = useLang();
  useSeo(path, param, lang);
  const [ready, setReady] = useState(false);
  const first = useRef(true);
  const done = useCallback(() => setReady(true), []);

  // Pindah halaman: kembali ke atas
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    window.scrollTo(0, 0);
  }, [path]);

  const Page = PAGES[path] || Home;
  return (
    <>
      {!ready && <Preloader onDone={done} />}
      <Cursor />
      <ClickSpark color="#ED1C24" />
      <GridLines />
      <Header path={path} />
      <main key={path} className="page">
        <Page ready={ready} param={param} />
      </main>
      <Footer />
      <ScrollProgress />
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Site />
    </LangProvider>
  );
}

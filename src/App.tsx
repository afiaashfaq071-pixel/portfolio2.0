import { useEffect, useMemo, useState, type MouseEvent } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { Intro, shouldPlayIntro } from './components/Intro';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { PROFILE } from './data/profile';
import { parseRoute, useHash } from './lib/route';
import { ProjectArchive } from './pages/ProjectArchive';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';
import { Hero } from './sections/Hero';
import { Journey } from './sections/Journey';
import { Skills } from './sections/Skills';
import { Tools } from './sections/Tools';
import { Work } from './sections/Work';

const HOME_TITLE = `${PROFILE.name} — ${PROFILE.role}`;
const ARCHIVE_TITLE = `Project archive — ${PROFILE.name}`;

export default function App() {
  // 'playing' while the intro covers the page, 'revealed' while it fades, 'off' otherwise.
  const [introPhase, setIntroPhase] = useState<'playing' | 'revealed' | 'off'>(() =>
    shouldPlayIntro() ? 'playing' : 'off',
  );
  const hash = useHash();
  const route = useMemo(() => parseRoute(hash), [hash]);
  const view = route.name;
  const focus = route.name === 'projects' ? route.focus : null;

  // Move to the right place when the view changes (including links like #/projects/todoly or #contact).
  useEffect(() => {
    document.title = view === 'projects' ? ARCHIVE_TITLE : HOME_TITLE;

    const id = view === 'projects' ? (focus ? `project-${focus}` : '') : window.location.hash.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (target) {
      target.scrollIntoView({ block: view === 'projects' ? 'center' : 'start', behavior: 'instant' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [view, focus]);

  // A normal "#content" link would change the hash and so the view; move focus instead.
  const skipToContent = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const main = document.getElementById('content');
    main?.focus();
    main?.scrollIntoView({ behavior: 'instant' });
  };

  return (
    <MotionConfig reducedMotion="user">
      {introPhase !== 'off' && (
        <Intro onReveal={() => setIntroPhase('revealed')} onDone={() => setIntroPhase('off')} />
      )}

      {/* Inert while the intro is on screen, so keyboard and screen-reader users stay in the intro. */}
      <div inert={introPhase === 'playing'}>
        <a
          href="#content"
          onClick={skipToContent}
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-fg focus:px-5 focus:py-3 focus:text-bg"
        >
          Skip to main content
        </a>

        <ScrollProgress />
        <Navbar route={route} />

        <motion.div key={`${view}${introPhase === 'playing' ? '-intro' : ''}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
          <main id="content" tabIndex={-1} className="outline-none">
            {view === 'projects' ? (
              <ProjectArchive focus={focus} />
            ) : (
              <>
                <Hero />
                <Work />
                <Skills />
                <Tools />
                <Journey />
                <About />
                <Contact />
              </>
            )}
          </main>

          <Footer />
        </motion.div>
      </div>
    </MotionConfig>
  );
}

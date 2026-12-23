import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import SnowCanvas from './components/SnowCanvas';
import MusicPlayer from './components/MusicPlayer';
import HeroOpening from './sections/HeroOpening';
import SantaFlight from './sections/SantaFlight';
import StarAndWiseMen from './sections/StarAndWiseMen';
import NativityScene from './sections/NativityScene';
import MainGreeting from './sections/MainGreeting';
import GiftSurprise from './sections/GiftSurprise';
import ChristmasWishes from './sections/ChristmasWishes';
import FinalWishes from './sections/FinalWishes';
import { useScrollParallax } from './utils/parallax';
import './components/EffectsToggle.css';

// Code-split secondary views so landing page stays ultra-fast
const CardStudio = lazy(() => import('./sections/CardStudio'));
const NotFound = lazy(() => import('./sections/NotFound'));

function resolveRoute() {
  if (typeof window === 'undefined') return 'landing';
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const hash = window.location.hash;

  if (path === '/card-studio' || (path === '/' && hash === '#card-studio')) {
    return 'studio';
  }
  if (path === '/' || path === '/index.html') {
    return 'landing';
  }
  return 'notfound';
}

const ROUTE_META = {
  landing: {
    title: 'Magical Christmas 2026 — Interactive Parallax Greeting & Card Creator',
    description:
      'Step into a cinematic Christmas 2026 night featuring Santa and flying reindeer, the Star of Bethlehem and Three Wise Men, a peaceful Nativity scene, a 3D gift surprise, and a custom greeting card creator.',
    path: '/',
  },
  studio: {
    title: 'Create Your Christmas Card — Magical Christmas 2026',
    description:
      'Customize and download high-resolution Christmas 2026 greeting cards from 10 distinct templates with personalized recipient and sender names in portrait or square format.',
    path: '/card-studio',
  },
  notfound: {
    title: 'Page Not Found — Magical Christmas 2026',
    description: 'The requested page could not be found on Magical Christmas 2026.',
    path: '',
  },
};

function PageLoader() {
  return (
    <div className="route-loader" role="status" aria-live="polite">
      <span className="route-loader__star" aria-hidden="true">
        &#10022;
      </span>
      <span className="route-loader__text">Preparing the magic...</span>
    </div>
  );
}

export default function App() {
  const experienceRef = useRef(null);
  const [effectsEnabled, setEffectsEnabled] = useState(true);
  const [view, setView] = useState(resolveRoute);

  useScrollParallax(experienceRef, view);

  // Sync browser back/forward & legacy hash navigation
  useEffect(() => {
    const sync = () => setView(resolveRoute());
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, []);

  // Dynamically update document title, meta description & canonical URL per route
  useEffect(() => {
    const meta = ROUTE_META[view] || ROUTE_META.landing;
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const robotsEl = document.querySelector('meta[name="robots"]');
    if (robotsEl) {
      robotsEl.setAttribute(
        'content',
        view === 'notfound' ? 'noindex, follow' : 'index, follow'
      );
    }

    if (meta.path && typeof window !== 'undefined') {
      const canonicalHref = `${window.location.origin}${meta.path}`;
      let canonicalEl = document.querySelector('link[rel="canonical"]');
      if (!canonicalEl) {
        canonicalEl = document.createElement('link');
        canonicalEl.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalEl);
      }
      canonicalEl.setAttribute('href', canonicalHref);

      const ogUrlEl = document.querySelector('meta[property="og:url"]');
      if (ogUrlEl) ogUrlEl.setAttribute('content', canonicalHref);
    }
  }, [view]);

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navigate = (path, nextView) => {
    if (window.location.pathname !== path || window.location.hash) {
      window.history.pushState(null, '', path);
    }
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCardStudio = () => navigate('/card-studio', 'studio');
  const goHome = () => navigate('/', 'landing');

  return (
    <div
      ref={experienceRef}
      className={`christmas-experience ${!effectsEnabled ? 'calm-effects' : ''}`}
    >
      <SnowCanvas effectsEnabled={effectsEnabled} />
      <MusicPlayer />

      <aside className="effects-dock" aria-label="Visual effects setting">
        <button
          type="button"
          className={`effects-pill ${!effectsEnabled ? 'effects-pill--calm' : ''}`}
          onClick={() => setEffectsEnabled((prev) => !prev)}
          aria-pressed={!effectsEnabled}
          aria-label={
            effectsEnabled
              ? 'Reduce snow and sparkle effects'
              : 'Enable full snow and sparkle effects'
          }
          title={
            effectsEnabled
              ? 'Reduce visual effects'
              : 'Enable full snow & sparkle effects'
          }
        >
          <span aria-hidden="true">{effectsEnabled ? '❄' : '✦'}</span>
          <span className="effects-pill__label">
            {effectsEnabled ? 'Effects On' : 'Calm Mode'}
          </span>
        </button>
      </aside>

      <Suspense fallback={<PageLoader />}>
        {view === 'studio' ? (
          <main>
            <CardStudio onBackToExperience={goHome} />
          </main>
        ) : view === 'notfound' ? (
          <main>
            <NotFound onGoHome={goHome} onOpenCardStudio={openCardStudio} />
          </main>
        ) : (
          <main>
            <HeroOpening
              onScrollNext={() => scrollToSection('santa-flight')}
              onOpenCardStudio={openCardStudio}
            />
            <SantaFlight />
            <StarAndWiseMen />
            <NativityScene />
            <MainGreeting />
            <GiftSurprise effectsEnabled={effectsEnabled} />
            <ChristmasWishes />
            <FinalWishes
              onBackToTop={() => scrollToSection('opening')}
              onOpenCardStudio={openCardStudio}
            />
          </main>
        )}
      </Suspense>
    </div>
  );
}

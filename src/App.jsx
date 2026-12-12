import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Leva } from 'leva';
import { PROFILE } from './data/portfolio';
import { SceneCanvas } from './scene/SceneCanvas';
import { LoadingScreen } from './components/LoadingScreen';
import { Hero } from './components/Hero';
import { Timeline } from './components/Timeline';
import { WorksGallery } from './components/WorksGallery';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';

export default function App() {
  const [levaEnabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    const q = new URLSearchParams(window.location.search).get('leva');
    return q !== null && q !== '0';
  });
  const [levaHidden, setLevaHidden] = useState(true);

  useEffect(() => {
    if (levaEnabled) setLevaHidden(false);
  }, [levaEnabled]);

  useEffect(() => {
    if (!levaEnabled) return;
    const onKey = (e) => {
      if (e.key !== 'h' && e.key !== 'H') return;
      const el = e.target;
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)) return;
      setLevaHidden((v) => !v);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [levaEnabled]);

  const worksRef = useRef(null);
  const { scrollY } = useScroll();
  const { scrollYProgress: worksEnter } = useScroll({
    target: worksRef,
    offset: ['start end', 'start center'],
  });

  const stageFog = useTransform(worksEnter, [0, 1], ['rgba(8, 11, 18, 0)', 'rgba(8, 11, 18, 0.42)']);
  const scrimOpacity = useTransform(scrollY, [0, 520], [0.65, 1]);
  const cueOpacity = useTransform(scrollY, [0, 160], [1, 0]);
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
  const railOpacity = useTransform(scrollY, [vh * 0.5, vh * 1.1], [0, 1]);
  const chromeOpacity = useTransform(scrollY, [0, 280], [1, 0]);

  return (
    <>
      <LoadingScreen />
      <SceneCanvas />

      <motion.div className="scrim" style={{ opacity: scrimOpacity }} aria-hidden="true" />
      <motion.div className="stage-fog" style={{ background: stageFog }} aria-hidden="true" />
      <motion.div className="glass-rail" style={{ opacity: railOpacity }} aria-hidden="true" />

      <a
        className="github-link"
        href={PROFILE.socials[0].url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub (shayanyousepzai)"
        title="GitHub"
      >
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
        </svg>
      </a>

      <motion.div className="hero-chrome" style={{ opacity: chromeOpacity }} aria-hidden="true">
        <div className="hero-frame" />
        <span className="hero-mark tl">+</span>
        <span className="hero-mark tr">+</span>
        <span className="hero-mark bl">+</span>
        <span className="hero-mark br">+</span>

        <div className="hero-meta hm-tl">
          <span className="hm-name">{PROFILE.name}</span>
          <span>{PROFILE.role}</span>
        </div>
        <div className="hero-meta hm-tr">{PROFILE.year}</div>
        <div className="hero-meta hm-bl">{PROFILE.tagline}</div>
        <div className="hero-meta hm-right">{PROFILE.location}</div>
      </motion.div>

      <main className="content">
        <Hero cueOpacity={cueOpacity} />
        <Timeline />
        <WorksGallery innerRef={worksRef} />
        <Skills />
        <Contact />
      </main>

      <div style={{ position: 'fixed', top: 12, left: 12, width: 300, zIndex: 30 }}>
        <Leva
          fill
          flat
          collapsed
          hidden={!levaEnabled || levaHidden}
          titleBar={{ title: 'Scene Parameters' }}
        />
      </div>
    </>
  );
}

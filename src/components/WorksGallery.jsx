import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { WORK_SECTIONS } from '../data/portfolio';
import { ProjectModal } from './ProjectModal';

export function WorksGallery({ innerRef }) {
  const galleryRef = useRef(null);
  const trackRef = useRef(null);
  const [overflowPx, setOverflowPx] = useState(900);
  const [selected, setSelected] = useState(null);

  useLayoutEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      const trackWidth = trackRef.current.scrollWidth;
      const viewWidth = window.innerWidth;
      const pad = Math.min(96, Math.max(24, viewWidth * 0.06)) * 2;
      setOverflowPx(Math.max(320, trackWidth - viewWidth + pad));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = selected ? 'hidden' : '';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selected]);

  const { scrollYProgress } = useScroll({
    target: galleryRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -overflowPx]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

  return (
    <section className="works" ref={innerRef} aria-label="Works">
      <div
        className="wk-gallery"
        ref={galleryRef}
        style={{ height: `calc(100vh + ${overflowPx}px)` }}
      >
        <div className="wk-gallery-sticky">
          <span className="wk-gallery-title">Works</span>

          <motion.div className="wk-track" ref={trackRef} style={{ x }}>
            {WORK_SECTIONS.map((sec) => (
              <div className="wk-card" key={sec.id}>
                <div>
                  <div className="wk-card-head">
                    <span className="wk-card-no">{sec.no}</span>
                    <h3 className="wk-card-title">{sec.title}</h3>
                  </div>
                  <div className="wk-card-tagline">{sec.tagline}</div>

                  <ul className="wk-list">
                    {sec.items.map((item) => (
                      <li key={item.slug}>
                        <button
                          type="button"
                          className="wk-line-btn"
                          onClick={() => setSelected(item)}
                        >
                          <div className="wk-line-top">
                            <span className="wk-line-name">{item.name}</span>
                            <span className="wk-line-meta">{item.meta}</span>
                          </div>
                          <span className="wk-line-desc">{item.shortDesc}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="wk-foot">{sec.footer}</div>
              </div>
            ))}
          </motion.div>

          <div className="wk-progress" aria-hidden="true">
            <motion.div className="wk-progress-fill" style={{ scaleX: scrollYProgress }} />
          </div>
          <motion.span className="wk-hint" style={{ opacity: hintOpacity }} aria-hidden="true">
            Keep scrolling
          </motion.span>
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal item={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { HERO_COPY } from '../data/portfolio';

export function Hero({ cueOpacity }) {
  const { scrollY } = useScroll();

  const filter = useTransform(scrollY, [40, 340], ['blur(0px)', 'blur(16px)']);
  const opacity = useTransform(scrollY, [40, 340], [1, 0]);
  const titleY = useTransform(scrollY, [0, 420], [0, -96]);
  const bodyY = useTransform(scrollY, [0, 420], [0, -52]);
  const letterSpacing = useTransform(scrollY, [0, 420], ['0.01em', '0.42em']);

  return (
    <section className="hero">
      <motion.div className="about" style={{ filter, opacity }}>
        <div className="about-intro">
          <motion.h1 className="about-title" style={{ y: titleY, letterSpacing }}>
            {HERO_COPY.title}
          </motion.h1>
          {HERO_COPY.paragraphs.map((text, idx) => (
            <motion.p className="about-body" style={{ y: bodyY }} key={idx}>
              {text}
            </motion.p>
          ))}
        </div>
      </motion.div>

      <motion.div className="scroll-cue" style={{ opacity: cueOpacity }} aria-hidden="true">
        <span className="scroll-cue-label">SCROLL</span>
        <span className="scroll-cue-track">
          <span className="scroll-cue-dot" />
        </span>
      </motion.div>
    </section>
  );
}

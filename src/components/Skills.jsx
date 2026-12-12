import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolio';

const ease = [0.22, 1, 0.36, 1];

export function Skills() {
  return (
    <section className="skills" aria-label="Skills">
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.75, ease }}
      >
        Skills
      </motion.h2>
      <div className="skills-grid">
        {SKILL_GROUPS.map((g, i) => (
          <motion.div
            key={g.title}
            className="skill-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease, delay: i * 0.08 }}
          >
            <h3 className="skill-title">{g.title}</h3>
            <ul className="skill-list">
              {g.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

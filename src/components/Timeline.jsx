import { motion } from 'framer-motion';
import { RESUME_ENTRIES } from '../data/portfolio';

const ease = [0.22, 1, 0.36, 1];

export function Timeline() {
  return (
    <section className="resume" aria-label="Résumé">
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.75, ease }}
      >
        Résumé
      </motion.h2>

      <div className="tl">
        {RESUME_ENTRIES.map((entry) => (
          <motion.article
            key={entry.point}
            className="tl-entry"
            data-point={entry.point}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, ease }}
          >
            <span className="tl-dot" aria-hidden="true" />
            <div className="tl-period">{entry.period}</div>
            <h3 className="tl-role">{entry.role}</h3>
            <div className="tl-place">{entry.place}</div>

            {entry.points && (
              <ul className="tl-points">
                {entry.points.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            )}

            {entry.links && (
              <div className="tl-links">
                {entry.links.map((s) => (
                  <a
                    key={s.label}
                    className="chip"
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {s.label} ↗
                  </a>
                ))}
              </div>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';

export function ProjectModal({ item, onClose }) {
  return (
    <motion.div
      className="wk-detail-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.article
        className="wk-detail"
        role="dialog"
        aria-modal="true"
        aria-label={item.name}
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="wk-detail-close" onClick={onClose}>
          Back
        </button>

        <h3 className="wk-detail-title">{item.name}</h3>
        <div className="wk-detail-sub">{item.meta}</div>

        {item.tags && item.tags.length > 0 && (
          <div className="wk-detail-tags">
            {item.tags.map((t) => (
              <span className="wk-badge" key={t}>
                {t}
              </span>
            ))}
          </div>
        )}

        <p className="wk-detail-desc">{item.shortDesc}</p>

        {item.details && (
          <ul className="wk-detail-list">
            {item.details.map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>
        )}

        {item.link && (
          <a
            className="wk-detail-link"
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Project ↗
          </a>
        )}
      </motion.article>
    </motion.div>
  );
}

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

        {item.screenshots && item.screenshots.length > 0 && (
          <div className="wk-shots" tabIndex={0} aria-label={`${item.name} screenshots`}>
            {item.screenshots.map((sh) => (
              <img key={sh.src} src={sh.src} alt={sh.alt} loading="lazy" />
            ))}
          </div>
        )}

        <p className="wk-detail-desc">{item.shortDesc}</p>

        {item.features && (
          <>
            <h4 className="wk-detail-h">{item.featuresTitle || 'Features'}</h4>
            <ul className="wk-detail-list">
              {item.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </>
        )}

        {item.details && (
          <ul className="wk-detail-list">
            {item.details.map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>
        )}

        {(item.links || (item.link ? [{ label: 'View Project', url: item.link, primary: true }] : [])).length > 0 && (
          <div className="wk-detail-links">
            {(item.links || [{ label: 'View Project', url: item.link, primary: true }]).map((l, i) => (
              <a
                key={l.url}
                className={`wk-detail-link${l.primary || (!item.links && i === 0) ? '' : ' secondary'}`}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {l.label} ↗
              </a>
            ))}
          </div>
        )}
      </motion.article>
    </motion.div>
  );
}

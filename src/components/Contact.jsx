import { motion } from 'framer-motion';
import { CONTACT_COPY, PROFILE } from '../data/portfolio';

const ease = [0.22, 1, 0.36, 1];

export function Contact() {
  return (
    <>
      <section className="contact" aria-label="Contact">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease }}
        >
          <h2 className="contact-title">{CONTACT_COPY.title}</h2>
          <p className="contact-body">{CONTACT_COPY.body}</p>
          <a className="contact-cta" href={`mailto:${PROFILE.email}`}>
            {PROFILE.email} ↗
          </a>
          <div className="tl-links contact-links">
            {PROFILE.socials
              .filter((s) => !s.url.startsWith('mailto:'))
              .map((s) => (
                <a key={s.label} className="chip" href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label} ↗
                </a>
              ))}
          </div>
        </motion.div>
      </section>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} {PROFILE.name}</span>
        <span>{PROFILE.location}</span>
      </footer>
    </>
  );
}

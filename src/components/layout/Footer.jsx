import { CONTACT, FOOTER, LOCATIONS, NAV, STUDIO } from '../../data/site.js';
import { scrollToId } from '../../lib/motion.js';
import Logo from '../common/Logo.jsx';
import SocialLinks from '../common/SocialLinks.jsx';
import SwimmingFish from '../common/SwimmingFish.jsx';
import styles from './Footer.module.css';

export default function Footer() {
  const go = (id) => (e) => {
    e.preventDefault();
    scrollToId(id);
  };
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div>
            <Logo label="Back to top" />
            <p className={styles.blurb}>{FOOTER.blurb}</p>
          </div>

          <div>
            <h2 className={styles.h}>{FOOTER.exploreTitle}</h2>
            <ul>
              {NAV.links.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} onClick={go(l.id)}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={styles.h}>{FOOTER.talkTitle}</h2>
            <ul>
              <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp {CONTACT.phoneDisplay}</a></li>
              <li><a href={`tel:${CONTACT.phoneTel}`}>Call {CONTACT.phoneDisplay}</a></li>
              <li><a href={`#${NAV.cta.id}`} onClick={go(NAV.cta.id)}>{NAV.cta.label} →</a></li>
            </ul>
          </div>

          <div>
            <h2 className={styles.h}>Studios</h2>
            <ul>
              <li><a href={LOCATIONS.hq.mapUrl} target="_blank" rel="noopener noreferrer">{LOCATIONS.hq.k} · Andheri West ↗</a></li>
              <li><a href={LOCATIONS.branch.mapUrl} target="_blank" rel="noopener noreferrer">{LOCATIONS.branch.k} · Mira Road East ↗</a></li>
            </ul>
          </div>
        </div>

        {/* Giant outline wordmark: fills blue letter by letter on hover, goldfish swim across */}
        <div className={styles.mark} aria-hidden="true">
          <SwimmingFish top="18%" width={40} duration={30} />
          <SwimmingFish reverse top="60%" width={40} duration={42} delay={-14} />
          {STUDIO.wordmark.split('').map((ch, i) => (
            <span key={i} style={{ '--i': i }}>{ch}</span>
          ))}
        </div>

        <div className={styles.bottom}>
          <span>© {year} {STUDIO.legalName} · {STUDIO.city}</span>
          <div className={styles.social}>
            <span className={styles.socialTitle}>{FOOTER.socialTitle}</span>
            <SocialLinks />
          </div>
        </div>
      </div>
    </footer>
  );
}

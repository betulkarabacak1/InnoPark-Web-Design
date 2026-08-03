import Reveal from '../common/Reveal';
import { partnersHeading, partnersSubtitle, partnerLogos } from '../../data/partners';
import styles from './PartnersSection.module.css';

const LogoRow = ({ logos, reverse }) => (
  <div className={styles.marquee}>
    <div className={`${styles.track} ${reverse ? styles.trackReverse : ''}`}>
      {[0, 1].map((copy) => (
        <div key={copy} className={styles.list} aria-hidden={copy === 1}>
          {logos.map((src, index) => (
            <span key={`${copy}-${index}`} className={styles.logoTile}>
              <img src={src} alt="" loading="lazy" />
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

/**
 * "Çözüm Ortaklarımız" — the homepage solution-partners logo strip,
 * same heading, same subtitle, same "Tümünü Gör" link. Presented as a
 * continuous two-row frieze (reversed on the second row) instead of the
 * source page's static grid.
 */
const PartnersSection = () => {
  const half = Math.ceil(partnerLogos.length / 2);
  const rowA = partnerLogos.slice(0, half);
  const rowB = partnerLogos.slice(half);

  return (
    <section className={styles.partners} aria-label={partnersHeading}>
      <div className="container">
        <Reveal className={styles.heading}>
          <h2 className={styles.title}>{partnersHeading}</h2>
          <p className={styles.subtitle}>{partnersSubtitle}</p>
        </Reveal>
      </div>

      <LogoRow logos={rowA} />
      <LogoRow logos={rowB} reverse />
    </section>
  );
};

export default PartnersSection;

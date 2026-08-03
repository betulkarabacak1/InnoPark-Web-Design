import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal from '../common/Reveal';
import SectionHeader from '../common/SectionHeader';
import {
  aboutImage,
  aboutIntroParagraphs,
  aboutPartnerBadges,
  aboutDifferences,
  aboutAchievements,
  aboutEcosystemNote,
  aboutPrinciplesIntro,
  aboutPrinciples,
  aboutClosingParagraphs,
} from '../../data/about';
import styles from './AboutSection.module.css';

const EASE = [0.16, 1, 0.3, 1];

/**
 * "Hakkımızda" — the real institutional copy from innopark.com.tr/hakkimizda,
 * reset as an editorial spread: a real photograph and partner badges up
 * top, the "Farkımız" statements as a stamped grid, and the denser
 * institutional record (achievements, the 7 founding principles, the
 * closing paragraphs) behind a "Devamını Oku" disclosure — present in
 * full, not summarized, just given room to breathe.
 */
const AboutSection = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader eyebrow="Hakkımızda" number="02" title="Bölgenin İnovasyon Üssü" />

        <div className={styles.layout}>
          <Reveal className={styles.imageColumn}>
            <div className={styles.imageFrame}>
              <img src={aboutImage} alt="InnoPark Konya Teknoloji Geliştirme Bölgesi" />
            </div>
            <ul className={styles.badges}>
              {aboutPartnerBadges.map((badge) => (
                <li key={badge}>{badge}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal className={styles.narrative} delay={80}>
            {aboutIntroParagraphs.map((paragraph, index) => (
              <p key={index} className={index === 0 ? styles.leadParagraph : styles.paragraph}>
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>

        <Reveal className={styles.differenceBlock}>
          <p className={`caps ${styles.blockLabel}`}>Farkımız</p>
          <div className={styles.differenceGrid}>
            {aboutDifferences.map((item, index) => (
              <div key={item} className={styles.differenceCard}>
                <span className={styles.differenceNumber}>{String(index + 1).padStart(2, '0')}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className={styles.achievements}>
          <p className={`caps ${styles.blockLabel}`}>Başarılarımız</p>
          <p className={styles.achievementsIntro}>{aboutAchievements.intro}</p>
          <ul className={styles.achievementsList}>
            {aboutAchievements.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>

        <button
          type="button"
          className={styles.expandToggle}
          onClick={() => setIsExpanded((open) => !open)}
          aria-expanded={isExpanded}
          aria-controls="about-more"
        >
          <span>{isExpanded ? 'Daha Az Göster' : 'Devamını Oku'}</span>
          <span className={`${styles.expandIcon} ${isExpanded ? styles.expandIconOpen : ''}`} aria-hidden="true" />
        </button>

        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              id="about-more"
              className={styles.expandPanel}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <div className={styles.expandInner}>
                <h3 className={styles.subheading}>{aboutEcosystemNote.title}</h3>
                <p className={styles.paragraph}>{aboutEcosystemNote.text}</p>

                <h3 className={styles.subheading}>{aboutPrinciplesIntro}</h3>
                <ol className={styles.principlesList}>
                  {aboutPrinciples.map((principle, index) => (
                    <li key={index}>
                      <span className={styles.principleNumber}>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <p>{principle}</p>
                    </li>
                  ))}
                </ol>

                {aboutClosingParagraphs.map((paragraph, index) => (
                  <p key={index} className={styles.paragraph}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default AboutSection;

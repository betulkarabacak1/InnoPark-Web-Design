import Reveal from '../common/Reveal';
import SectionHeader from '../common/SectionHeader';
import { ecosystemPrograms } from '../../data/ecosystem';
import styles from './EcosystemSection.module.css';

/**
 * "Ekosistem" — the three real programs listed under that menu (Ar-Ge
 * Hizmetleri, Teknoloji Transfer Ofisi, InnoPark’a Giriş Başvurusu), each
 * with its own real intro copy, set as an asymmetric bento grid rather
 * than three identical panels.
 */
const EcosystemSection = () => (
  <section id="ecosystem" className={`section ${styles.ecosystem}`}>
    <div className="container">
      <SectionHeader theme="dark" eyebrow="Ekosistem" number="03" title="Ekosistem" />

      <div className={styles.bento}>
        {ecosystemPrograms.map((program, index) => (
          <Reveal
            as="article"
            key={program.id}
            delay={index * 90}
            className={`${styles.card} ${index === 0 ? styles.cardFeatured : ''}`}
          >
            <span className={styles.cardNumber}>{String(index + 1).padStart(2, '0')}</span>
            <h3>{program.title}</h3>
            <p className={`caps ${styles.cardSubtitle}`}>{program.subtitle}</p>
            <p className={styles.cardText}>{program.description}</p>

            <ul className={styles.tagList}>
              {program.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>

            {program.contacts.length > 0 && (
              <div className={styles.contacts}>
                <p className={`caps ${styles.contactsLabel}`}>InnoPark Uzmanları</p>
                <ul>
                  {program.contacts.map((contact) => (
                    <li key={contact.name}>
                      <span className={styles.contactName}>{contact.name}</span>
                      <span className={styles.contactTitle}>{contact.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default EcosystemSection;

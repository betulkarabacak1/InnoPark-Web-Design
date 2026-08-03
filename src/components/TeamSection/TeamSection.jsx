import Reveal from '../common/Reveal';
import SectionHeader from '../common/SectionHeader';
import Icon from '../../assets/icons';
import { team } from '../../data/team';
import styles from './TeamSection.module.css';

const [lead, ...rest] = team;

const ContactLinks = ({ person, className }) => (
  <div className={className}>
    <a href={`mailto:${person.email}`} aria-label={`${person.name} — e-posta`}>
      <Icon name="send" size={15} strokeWidth={1.8} />
    </a>
    <a href={person.linkedin} target="_blank" rel="noreferrer noopener" aria-label={`${person.name} — LinkedIn`}>
      <Icon name="linkedin" size={15} strokeWidth={1.8} />
    </a>
  </div>
);

/**
 * "Ekibimiz" — the real InnoPark team, exactly as published: real
 * photographs, names and titles. The general manager keeps the lead
 * position the source page itself gives them; everyone else follows in
 * a quiet portrait grid.
 */
const TeamSection = () => (
  <section id="team" className="section">
    <div className="container">
      <SectionHeader eyebrow="Ekibimiz" number="07" title="Ekibimiz" />

      <Reveal as="article" className={styles.lead}>
        <div className={styles.leadPhoto}>
          <img src={lead.photo} alt={lead.name} />
        </div>
        <div className={styles.leadBody}>
          <h3>{lead.name}</h3>
          <p className={`caps ${styles.leadTitle}`}>{lead.title}</p>
          <ContactLinks person={lead} className={styles.leadLinks} />
        </div>
      </Reveal>

      <ul className={styles.grid}>
        {rest.map((person, index) => (
          <Reveal as="li" key={person.id} delay={(index % 6) * 50} className={styles.card}>
            <div className={styles.photo}>
              <img src={person.photo} alt={person.name} loading="lazy" />
              <ContactLinks person={person} className={styles.cardLinks} />
            </div>
            <h3 className={styles.name}>{person.name}</h3>
            <p className={`caps ${styles.title}`}>{person.title}</p>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

export default TeamSection;

import Reveal from '../common/Reveal';
import Button from '../common/Button';
import { aboutVision } from '../../data/about';
import { footerContact } from '../../data/footer';
import styles from './CTASection.module.css';

/**
 * The real vision statement from innopark.com.tr/hakkimizda, paired with
 * the real "Başvuru Yap" and "Portal Girişi" calls to action and the
 * real phone/email — closing the page the way the source site's own
 * application funnel does.
 */
const CTASection = () => (
  <section id="contact" className={`section ${styles.cta}`}>
    <div className={styles.orbField} aria-hidden="true">
      <span className={styles.orb} />
    </div>
    <div className={`container ${styles.inner}`}>
      <Reveal>
        <p className={`caps ${styles.eyebrow}`}>Vizyonumuz</p>
        <h2 className={styles.title}>{aboutVision.title}</h2>
        <p className={styles.lead}>{aboutVision.text}</p>

        <div className={styles.actions}>
          <Button href="#ecosystem" variant="solid" icon="arrowRight">
            Başvuru Yap
          </Button>
          <Button href="https://portal.innopark.com.tr" variant="outlineDark">
            Portal Girişi
          </Button>
        </div>

        <dl className={styles.channels}>
          <div>
            <dt className={`caps ${styles.channelLabel}`}>Telefon</dt>
            <dd>
              <a href={footerContact.phoneHref}>{footerContact.phone}</a>
            </dd>
          </div>
          <div>
            <dt className={`caps ${styles.channelLabel}`}>E-posta</dt>
            <dd>
              <a href={`mailto:${footerContact.email}`}>{footerContact.email}</a>
            </dd>
          </div>
          <div>
            <dt className={`caps ${styles.channelLabel}`}>Adres</dt>
            <dd>{footerContact.address}</dd>
          </div>
        </dl>
      </Reveal>
    </div>
  </section>
);

export default CTASection;

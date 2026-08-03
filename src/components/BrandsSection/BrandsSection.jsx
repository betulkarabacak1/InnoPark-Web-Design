import Reveal from '../common/Reveal';
import SectionHeader from '../common/SectionHeader';
import { brands } from '../../data/brands';
import styles from './BrandsSection.module.css';

/**
 * "Markalarımız" — the real nine InnoPark brand marks and links, set as
 * a tactile wall of stamped plaques (scattered rotation, hard shadow)
 * instead of the source page's plain logo grid.
 */
const BrandsSection = () => (
  <section id="brands" className={`section ${styles.brands}`} aria-label="Markalarımız">
    <div className="container">
      <SectionHeader eyebrow="Markalarımız" number="05" title="Markalarımız" />

      <ul className={styles.wall}>
        {brands.map((brand, index) => (
          <Reveal as="li" key={brand.id} delay={(index % 5) * 60} className={styles.stamp}>
            <div className={styles.stampLink}>
              <span className={styles.stampLogo}>
                <img src={brand.logo} alt={brand.name} />
              </span>
              <span className={styles.stampName}>{brand.name}</span>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

export default BrandsSection;

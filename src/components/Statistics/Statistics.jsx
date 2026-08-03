import Reveal from '../common/Reveal';
import SectionHeader from '../common/SectionHeader';
import useInView from '../../hooks/useInView';
import useCountUp from '../../hooks/useCountUp';
import { stats, sectorBreakdown, statsIntro } from '../../data/stats';
import styles from './Statistics.module.css';

const tickerItems = stats.map((stat) => `${stat.value.toLocaleString('tr-TR')} — ${stat.label}`);

const StatValue = ({ stat, isActive }) => {
  const value = useCountUp(stat.value, { isActive });
  return <p className={styles.value}>{value.toLocaleString('tr-TR')}</p>;
};

/**
 * "Sayılarla InnoPark" — the real five headline figures (counted up) and
 * the real seven-sector project breakdown, reproduced as a single
 * stacked bar with its own legend instead of the source site's static
 * percentage rows.
 */
const Statistics = () => {
  const { ref, isInView } = useInView({ threshold: 0.3 });

  return (
    <section id="stats" className={styles.statistics}>
      <div className={styles.ticker} aria-hidden="true">
        <div className={styles.tickerTrack}>
          {[0, 1].map((copy) => (
            <div key={copy} className={styles.tickerList}>
              {tickerItems.map((item, index) => (
                <span key={`${copy}-${index}`} className={styles.tickerItem}>
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="container">
        <SectionHeader
          theme="dark"
          number="01"
          eyebrow="Hakkımızda"
          title="Sayılarla InnoPark"
          description={statsIntro}
        />

        <div ref={ref} className={styles.grid}>
          {stats.map((stat, index) => (
            <Reveal as="article" key={stat.id} delay={index * 90} className={styles.stat}>
              <span className={styles.ghost} aria-hidden="true">
                {stat.value}
              </span>
              <span className={styles.statIndex}>{String(index + 1).padStart(2, '0')}</span>
              <StatValue stat={stat} isActive={isInView} />
              <h3 className={`caps ${styles.label}`}>{stat.label}</h3>
            </Reveal>
          ))}
        </div>

        <Reveal className={styles.sectorBlock}>
          <p className={`caps ${styles.sectorHeading}`}>Sektörel Dağılım</p>
          <div className={styles.sectorBar}>
            {sectorBreakdown.map((sector) => (
              <div
                key={sector.id}
                className={styles.sectorSegment}
                style={{ width: `${sector.value}%`, background: sector.color }}
                title={`${sector.label} — %${sector.value}`}
              />
            ))}
          </div>
          <ul className={styles.sectorLegend}>
            {sectorBreakdown.map((sector) => (
              <li key={sector.id}>
                <span className={styles.sectorDot} style={{ background: sector.color }} />
                {sector.label}
                <span className={styles.sectorValue}>%{sector.value}</span>
              </li>
            ))}
          </ul>
        </Reveal>

      </div>
    </section>
  );
};

export default Statistics;

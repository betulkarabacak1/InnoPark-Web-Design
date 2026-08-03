import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from '../../assets/icons';
import Reveal from '../common/Reveal';
import SectionHeader from '../common/SectionHeader';
import { companies } from '../../data/companies';
import styles from './CompaniesSection.module.css';

const EASE = [0.16, 1, 0.3, 1];

const normalize = (value) =>
  value
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ş/g, 's')
    .replace(/ç/g, 'c')
    .replace(/ö/g, 'o')
    .replace(/ü/g, 'u');

const letters = [...new Set(companies.map((c) => normalize(c.name)[0].toUpperCase()))].sort();

/**
 * "Firmalarımız" — the full 68-company directory exactly as published,
 * reset as a searchable, alphabet-jumping typographic register instead
 * of the source page's plain link list. No sector, founding year or
 * team size is invented — the live page publishes none.
 */
const CompaniesSection = () => {
  const [query, setQuery] = useState('');
  const [activeLetter, setActiveLetter] = useState(null);

  const visible = useMemo(() => {
    const q = normalize(query.trim());
    return companies.filter((company) => {
      const name = normalize(company.name);
      if (q && !name.includes(q)) return false;
      if (activeLetter && name[0].toUpperCase() !== activeLetter) return false;
      return true;
    });
  }, [query, activeLetter]);

  return (
    <section id="companies" className="section">
      <div className="container">
        <SectionHeader eyebrow="Firmalarımız" number="04" title="Firmalarımız" />

        <Reveal className={styles.controls}>
          <div className={styles.searchBox}>
            <Icon name="search" size={16} strokeWidth={2} className={styles.searchIcon} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Firma ara…"
              aria-label="Firma ara"
            />
          </div>
          <p className={styles.count} aria-live="polite">
            <span>{String(visible.length).padStart(2, '0')}</span> / {companies.length} firma
          </p>
        </Reveal>

        <Reveal className={styles.alphabet} delay={60}>
          <button
            type="button"
            className={`${styles.letter} ${activeLetter === null ? styles.letterActive : ''}`}
            onClick={() => setActiveLetter(null)}
          >
            Tümü
          </button>
          {letters.map((letter) => (
            <button
              key={letter}
              type="button"
              className={`${styles.letter} ${activeLetter === letter ? styles.letterActive : ''}`}
              onClick={() => setActiveLetter(activeLetter === letter ? null : letter)}
            >
              {letter}
            </button>
          ))}
        </Reveal>

        <motion.ul layout className={styles.grid}>
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((company) => (
              <motion.li
                layout
                key={company.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                {company.href ? (
                  <a
                    href={company.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={styles.entry}
                  >
                    <span>{company.name}</span>
                    <Icon name="arrowUpRight" size={14} strokeWidth={2} className={styles.entryIcon} />
                  </a>
                ) : (
                  <span className={`${styles.entry} ${styles.entryPlain}`}>
                    <span>{company.name}</span>
                  </span>
                )}
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {visible.length === 0 && <p className={styles.empty}>Aramanızla eşleşen firma bulunamadı.</p>}
      </div>
    </section>
  );
};

export default CompaniesSection;

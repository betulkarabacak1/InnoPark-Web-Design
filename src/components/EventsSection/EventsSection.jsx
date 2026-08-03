import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal from '../common/Reveal';
import SectionHeader from '../common/SectionHeader';
import Icon from '../../assets/icons';
import { events, eventsHeading } from '../../data/events';
import styles from './EventsSection.module.css';

const EASE = [0.16, 1, 0.3, 1];
const INITIAL_COUNT = 9;

const [leadEvent, ...restEvents] = events;

/**
 * "Etkinlikler" — the real announcements feed exactly as published at
 * innopark.com.tr/etkinlik-ve-duyurular. The live site opens each card in
 * a modal rather than a separate page, so this does the same: every card
 * opens a local lightbox with the real photo, title and description —
 * nothing here ever navigates away from this site.
 */
const EventsSection = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeEvent, setActiveEvent] = useState(null);

  const visibleRest = isExpanded ? restEvents : restEvents.slice(0, INITIAL_COUNT - 1);

  return (
    <section id="events" className="section">
      <div className="container">
        <div className={styles.headerRow}>
          <SectionHeader eyebrow="Etkinlikler" number="06" title={eventsHeading} />
          <Reveal className={styles.headerAction}>
            <button type="button" className={styles.toggle} onClick={() => setIsExpanded((v) => !v)}>
              {isExpanded ? 'Daha Az Göster' : 'Tümünü Gör'}
            </button>
          </Reveal>
        </div>

        <Reveal as="button" type="button" onClick={() => setActiveEvent(leadEvent)} className={styles.lead}>
          <div className={styles.leadImage}>
            <img src={leadEvent.image} alt="" loading="lazy" />
          </div>
          <div className={styles.leadBody}>
            <p className={`caps ${styles.leadFlag}`}>Öne Çıkan</p>
            <h3>{leadEvent.title}</h3>
            <p className={styles.leadExcerpt}>{leadEvent.excerpt}</p>
          </div>
        </Reveal>

        <div className={styles.grid}>
          {visibleRest.map((event, index) => (
            <Reveal
              as="button"
              type="button"
              key={event.id}
              delay={(index % 4) * 60}
              className={styles.card}
              onClick={() => setActiveEvent(event)}
            >
              <div className={styles.cardImage}>
                <img src={event.image} alt="" loading="lazy" />
              </div>
              <div className={styles.cardBody}>
                <h3>{event.title}</h3>
                <p>{event.excerpt}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className={styles.mobileAction}>
          <button type="button" className={styles.toggle} onClick={() => setIsExpanded((v) => !v)}>
            {isExpanded ? 'Daha Az Göster' : 'Tümünü Gör'}
          </button>
        </Reveal>
      </div>

      <AnimatePresence>
        {activeEvent && (
          <motion.div
            className={styles.modalScrim}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            onClick={() => setActiveEvent(null)}
          >
            <motion.div
              className={styles.modal}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.4, ease: EASE }}
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={activeEvent.title}
            >
              <button
                type="button"
                className={styles.modalClose}
                onClick={() => setActiveEvent(null)}
                aria-label="Kapat"
              >
                <Icon name="close" size={20} strokeWidth={1.8} />
              </button>
              <div className={styles.modalImage}>
                <img src={activeEvent.image} alt="" />
              </div>
              <div className={styles.modalBody}>
                <h3>{activeEvent.title}</h3>
                <p>{activeEvent.excerpt}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default EventsSection;

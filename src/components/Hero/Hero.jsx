import { Fragment, Suspense } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Button from '../common/Button';
import useTilt from '../../hooks/useTilt';
import Hero3D from './Hero3D';
import { hero } from '../../data/hero';
import styles from './Hero.module.css';

const EASE = [0.16, 1, 0.3, 1];

const titleWords = hero.title.split(' ');

/**
 * The real homepage banner — headline and the same four real buttons —
 * staged as a true split layout: copy on the left, a quiet 3D
 * geometric-network visualization on the right, with the real campus
 * photograph as a dimmed atmospheric backdrop rather than the subject.
 */
const Hero = () => {
  const shouldReduceMotion = useReducedMotion();
  const { ref: tiltRef, rotateX, rotateY, onPointerMove, onPointerLeave } = useTilt({ range: 4 });

  const rise = (delay) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <section id="top" className={styles.hero}>
      <div className={styles.backdrop} aria-hidden="true">
        <img src={hero.image} alt="" />
        <div className={styles.backdropScrim} />
      </div>

      <div className={styles.orbField} aria-hidden="true">
        <span className={`${styles.orb} ${styles.orbIndigo}`} />
        <span className={`${styles.orb} ${styles.orbCyan}`} />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <motion.p className={`caps ${styles.eyebrow}`} {...rise(0)}>
            <span className={styles.eyebrowDot} />
            Konya Teknoloji Geliştirme Bölgesi
          </motion.p>

          <h1 className={styles.title}>
            {titleWords.map((word, index) => (
              <Fragment key={index}>
                <span className={styles.wordMask}>
                  <motion.span
                    className={styles.word}
                    initial={shouldReduceMotion ? false : { y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, delay: 0.15 + index * 0.08, ease: EASE }}
                  >
                    {word}
                  </motion.span>
                </span>
                {index < titleWords.length - 1 ? ' ' : null}
              </Fragment>
            ))}
          </h1>

          <motion.div className={styles.ctaRow} {...rise(0.55)}>
            {hero.buttons.map((button, index) => (
              <Button
                key={button.label}
                href={button.href}
                variant={index === 0 ? 'solid' : 'outlineDark'}
              >
                {button.label}
              </Button>
            ))}
          </motion.div>
        </div>

        <motion.div
          className={styles.sceneWrap}
          {...rise(0.4)}
          ref={tiltRef}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          style={{ rotateX, rotateY }}
        >
          <Suspense fallback={null}>
            <Hero3D />
          </Suspense>
        </motion.div>
      </div>

      <motion.a href="#stats" className={styles.scrollCue} {...rise(0.85)} aria-label="Aşağı kaydır">
        <span className={styles.scrollLine} />
      </motion.a>
    </section>
  );
};

export default Hero;

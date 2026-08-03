import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cookieBanner } from '../../data/footer';
import styles from './CookieConsent.module.css';

/**
 * The real cookie-consent banner text and buttons from innopark.com.tr,
 * reset as a bottom sheet instead of the source site's corner popup.
 */
const CookieConsent = () => {
  const [choice, setChoice] = useState(null);

  return (
    <AnimatePresence>
      {!choice && (
        <motion.div
          className={styles.banner}
          role="dialog"
          aria-label={cookieBanner.text}
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p>
            {cookieBanner.text} <span className={styles.policy}>{cookieBanner.policyLabel}</span>
          </p>
          <div className={styles.actions}>
            <button type="button" onClick={() => setChoice('accepted')} className={styles.accept}>
              {cookieBanner.accept}
            </button>
            <button type="button" onClick={() => setChoice('rejected')} className={styles.reject}>
              {cookieBanner.reject}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;

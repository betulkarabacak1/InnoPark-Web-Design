import { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../assets/icons';
import Logo from '../common/Logo';
import Button from '../common/Button';
import useParallax from '../../hooks/useParallax';
import { brands } from '../../data/brands';
import {
  footerContact,
  footerSupportCta,
  footerQuickLinks,
  footerNewsletter,
  footerCopyright,
  footerPoweredBy,
} from '../../data/footer';
import { topBar } from '../../data/navigation';
import styles from './Footer.module.css';

/**
 * The real footer contact block, "Hızlı Erişim" links, "Markalarımız"
 * list, newsletter copy and copyright — exactly as published — reset as
 * a dark colophon with the wordmark set monumental at its base.
 */
const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { ref: giantRef, y: giantY } = useParallax(20);

  const handleSubscribe = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setIsSubscribed(true);
    setEmail('');
  };

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <Logo theme="dark" />
            <address className={styles.contact}>
              <p>
                <Icon name="mapPin" size={16} strokeWidth={1.8} />
                {footerContact.address}
              </p>
              <p>
                <Icon name="send" size={16} strokeWidth={1.8} />
                <a href={`mailto:${footerContact.email}`}>{footerContact.email}</a>
              </p>
              <p>
                <Icon name="clock" size={16} strokeWidth={1.8} />
                <a href={footerContact.phoneHref}>{footerContact.phone}</a> · Faks: {footerContact.fax}
              </p>
              <p>
                <Icon name="check" size={16} strokeWidth={1.8} />
                Kep: {footerContact.kep}
              </p>
            </address>
            <Button href={footerSupportCta.href} variant="outlineDark" className={styles.supportCta}>
              {footerSupportCta.label}
            </Button>
          </div>

          <nav className={styles.column} aria-label="Hızlı Erişim">
            <h3 className="caps">Hızlı Erişim</h3>
            <ul>
              {footerQuickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className={styles.column} aria-label="Markalarımız">
            <h3 className="caps">Markalarımız</h3>
            <ul>
              {brands.map((brand) => (
                <li key={brand.id}>
                  <a href="#brands">{brand.name}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.newsletter}>
            <h3 className="caps">Bülten</h3>
            <p>{footerNewsletter.text}</p>
            {isSubscribed ? (
              <p className={styles.success} role="status">
                <Icon name="check" size={17} strokeWidth={2} />
                Teşekkürler — kayıt alındı.
              </p>
            ) : (
              <form className={styles.form} onSubmit={handleSubscribe}>
                <label className="sr-only" htmlFor="newsletter-email">
                  {footerNewsletter.label}
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="ornek@sirket.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
                <button type="submit" aria-label={footerNewsletter.cta}>
                  <Icon name="arrowRight" size={18} strokeWidth={1.8} />
                </button>
              </form>
            )}
          </div>
        </div>

        <motion.p ref={giantRef} className={styles.giant} style={{ y: giantY }} aria-hidden="true">
          InnoPark
        </motion.p>

        <div className={styles.bottom}>
          <p>
            {footerCopyright} <span className={styles.poweredBy}>{footerPoweredBy}</span>
          </p>
          <ul className={styles.socials}>
            {topBar.social.map((social) => (
              <li key={social.id}>
                <a href={social.href} target="_blank" rel="noreferrer noopener" aria-label={social.id}>
                  <Icon name={social.id} size={18} strokeWidth={1.6} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

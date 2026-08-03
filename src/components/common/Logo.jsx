import styles from './Logo.module.css';

/**
 * The real InnoPark wordmark, as published at innopark.com.tr.
 */
const Logo = ({ theme = 'light' }) => (
  <a href="#top" className={styles.logo} aria-label="InnoPark — başa dön">
    <img
      src="/images/real/logo.png"
      alt="InnoPark"
      width="150"
      height="54"
      className={theme === 'dark' ? styles.markDark : styles.markLight}
    />
  </a>
);

export default Logo;

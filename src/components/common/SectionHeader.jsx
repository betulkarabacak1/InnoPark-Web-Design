import Reveal from './Reveal';
import styles from './SectionHeader.module.css';

/**
 * Section intro: a small mono pill (index + label), a bold display
 * headline with its final word carried in the signature gradient, and
 * an optional description. `theme="dark"` adapts colors for dark grounds.
 */
const SectionHeader = ({
  number,
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
}) => {
  const classes = [
    styles.header,
    align === 'center' ? styles.center : '',
    theme === 'dark' ? styles.dark : '',
  ]
    .filter(Boolean)
    .join(' ');

  const words = title ? title.split(' ') : [];
  const lastWord = words.pop();

  return (
    <Reveal className={classes}>
      {eyebrow && (
        <p className={styles.pill}>
          <span className={styles.dot} aria-hidden="true" />
          {number && <span className="caps">{number}</span>}
          <span className="caps">{eyebrow}</span>
        </p>
      )}
      {title && (
        <h2 className={styles.title}>
          {words.length > 0 ? `${words.join(' ')} ` : ''}
          <span className="gradientText">{lastWord}</span>
        </h2>
      )}
      {description && <p className={styles.description}>{description}</p>}
    </Reveal>
  );
};

export default SectionHeader;

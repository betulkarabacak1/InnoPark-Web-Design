import Icon from '../../assets/icons';
import styles from './Button.module.css';

const variants = {
  solid: styles.solid,
  outline: styles.outline,
  solidDark: styles.solidDark,
  outlineDark: styles.outlineDark,
  ghost: styles.ghost,
};

/**
 * Pill button with a gradient-fill primary state and glassy outline
 * states — the site's one interactive control, reused everywhere.
 * Renders an <a> when `href` is given, a <button> otherwise.
 */
const Button = ({ href, variant = 'solid', icon, children, className, ...rest }) => {
  const classes = [styles.button, variants[variant] ?? styles.solid, className]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span>{children}</span>
      {icon && <Icon name={icon} size={16} strokeWidth={2} className={styles.icon} />}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
};

export default Button;

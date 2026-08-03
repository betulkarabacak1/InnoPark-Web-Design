import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1];

/**
 * Scroll-triggered reveal built on Framer Motion.
 * `as` accepts any HTML tag name; `delay` (ms) staggers siblings.
 */
const Reveal = ({ as = 'div', delay = 0, y = 32, className, children, ...rest }) => {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as] ?? motion.div;

  return (
    <Component
      initial={shouldReduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, delay: delay / 1000, ease: EASE }}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default Reveal;

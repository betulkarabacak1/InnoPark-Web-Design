import { useRef } from 'react';
import { useScroll, useTransform } from 'framer-motion';

/**
 * Ties an element's vertical offset to its own scroll progress through the
 * viewport, producing depth without JS-driven animation loops. Attach
 * `ref` to the tracked container and `y` (a MotionValue) to the layer that
 * should drift — background geometry, ghost type, portrait medallions.
 *
 * Pass `distance: 0` (or route through `shouldReduceMotion`) to neutralise
 * the effect for reduced-motion users.
 */
const useParallax = (distance = 80) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return { ref, y, scrollYProgress };
};

export default useParallax;

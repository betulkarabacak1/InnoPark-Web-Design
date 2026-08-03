import { useEffect, useRef, useState } from 'react';

const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

/**
 * Animates a number from 0 to `end` once `isActive` becomes true.
 * Respects prefers-reduced-motion by jumping straight to the target.
 */
const useCountUp = (end, { duration = 1800, decimals = 0, isActive = true } = {}) => {
  const [value, setValue] = useState(0);
  const frameRef = useRef(null);
  const hasRunRef = useRef(false);

  useEffect(() => {
    if (!isActive || hasRunRef.current) return undefined;
    hasRunRef.current = true;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setValue(end);
      return undefined;
    }

    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = easeOutExpo(progress);
      const next = end * eased;
      setValue(Number(next.toFixed(decimals)));
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      }
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [end, duration, decimals, isActive]);

  return value;
};

export default useCountUp;

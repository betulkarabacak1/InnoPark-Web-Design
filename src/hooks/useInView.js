import { useEffect, useRef, useState } from 'react';

/**
 * Observes an element and reports whether it has entered the viewport.
 * With `once: true` (default) the observer disconnects after the first hit,
 * so reveal animations never replay while scrolling back up.
 */
const useInView = ({ threshold = 0.15, rootMargin = '0px 0px -8% 0px', once = true } = {}) => {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setIsInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, isInView };
};

export default useInView;

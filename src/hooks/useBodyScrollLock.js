import { useEffect } from 'react';

/**
 * Locks body scrolling while `isLocked` is true (used by the mobile menu).
 * Restores the previous overflow value on cleanup.
 */
const useBodyScrollLock = (isLocked) => {
  useEffect(() => {
    if (!isLocked) return undefined;

    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previous;
    };
  }, [isLocked]);
};

export default useBodyScrollLock;

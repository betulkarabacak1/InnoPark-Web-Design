import { useEffect, useState } from 'react';

/**
 * Tracks which section is currently in the reading zone of the viewport
 * and returns its id. Used by the navbar to underline the active link.
 * `ids` should be a stable array (module-level constant).
 */
const useScrollSpy = (ids, { rootMargin = '-35% 0px -60% 0px' } = {}) => {
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [ids, rootMargin]);

  return activeId;
};

export default useScrollSpy;

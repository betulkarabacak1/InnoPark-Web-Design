import { useRef } from 'react';
import { useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Subtle pointer-tracking 3D tilt for premium card hovers — the
 * Linear/Vercel product-card signature. Spread the returned handlers and
 * motion values onto a motion.div; pair with `style={{ transformPerspective: 800 }}`.
 */
const useTilt = ({ range = 8 } = {}) => {
  const ref = useRef(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(py, [0, 1], [range, -range]), { stiffness: 220, damping: 22 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-range, range]), { stiffness: 220, damping: 22 });
  const glowX = useTransform(px, [0, 1], ['0%', '100%']);
  const glowY = useTransform(py, [0, 1], ['0%', '100%']);

  const onPointerMove = (event) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return;
    px.set((event.clientX - bounds.left) / bounds.width);
    py.set((event.clientY - bounds.top) / bounds.height);
  };

  const onPointerLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return { ref, rotateX, rotateY, glowX, glowY, onPointerMove, onPointerLeave };
};

export default useTilt;

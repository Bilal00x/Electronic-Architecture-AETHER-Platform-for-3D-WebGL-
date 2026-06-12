import { useEffect, useRef } from 'react';

/**
 * Reusable hook that tracks normalized (-1..1) mouse position
 * without triggering re-renders. Returns a ref to read in the render loop.
 */
export function useMousePosition() {
  const mouse = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.current.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return mouse;
}

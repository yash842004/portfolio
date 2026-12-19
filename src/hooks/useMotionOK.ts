import { useEffect, useState } from 'react';

/** true when the visitor has not asked for reduced motion. */
export function useMotionOK(): boolean {
  const [ok, setOk] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setOk(!mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return ok;
}

/** true on devices with a precise, hover-capable pointer (mouse / trackpad). */
export function useFinePointer(): boolean {
  const [fine] = useState(() => window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  return fine;
}

/**
 * Runs `draw` every animation frame only while `el` is on screen and the tab is visible.
 * Returns a cleanup function.
 */
export function runWhileVisible(el: Element, draw: (t: number) => void): () => void {
  let raf = 0;
  let onScreen = false;
  const loop = (t: number) => {
    draw(t);
    raf = requestAnimationFrame(loop);
  };
  const sync = () => {
    cancelAnimationFrame(raf);
    if (onScreen && !document.hidden) raf = requestAnimationFrame(loop);
  };
  const io = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    sync();
  });
  io.observe(el);
  document.addEventListener('visibilitychange', sync);
  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    document.removeEventListener('visibilitychange', sync);
  };
}

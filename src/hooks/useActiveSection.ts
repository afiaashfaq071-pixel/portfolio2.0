import { useEffect, useState } from 'react';

/**
 * Returns the id of the section currently crossing a line 45% down the viewport.
 * Pass a module-level constant array so the effect isn't re-run on every render.
 * `resetKey` re-runs the lookup when the page content changes (for example when the view switches).
 *
 * This reads layout on scroll (once per animation frame) instead of using an IntersectionObserver:
 * in testing, the observer stopped reporting after a smooth hash-link jump (#skills), which left the
 * navigation highlight stuck on "Home". Sections without a navigation item keep the previous result.
 */
export function useActiveSection(ids: readonly string[], resetKey: string = ''): string {
  const [active, setActive] = useState<string>('');

  useEffect(() => {
    setActive('');
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      for (const id of ids) {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        if (rect && rect.top <= line && rect.bottom > line) {
          setActive(id);
          return;
        }
      }
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ids, resetKey]);

  return active;
}

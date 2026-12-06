import { useEffect } from 'react';

/** Prevents the page behind an overlay from scrolling, without a layout jump. */
export function useLockBodyScroll(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;

    const { body, documentElement } = document;
    const previousOverflow = body.style.overflow;
    const previousRootOverflow = documentElement.style.overflow;
    const previousPadding = body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth;

    // The root element has its own overflow-x rule, so body overflow alone does not reach the
    // viewport; lock both or the page still scrolls behind the overlay.
    body.style.overflow = 'hidden';
    documentElement.style.overflow = 'hidden';
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;

    return () => {
      body.style.overflow = previousOverflow;
      documentElement.style.overflow = previousRootOverflow;
      body.style.paddingRight = previousPadding;
    };
  }, [locked]);
}

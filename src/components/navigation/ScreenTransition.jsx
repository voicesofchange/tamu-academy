import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { transitionFor } from '@/lib/screen-navigation';

/**
 * ScreenTransition — on phones (up to 767 px wide), a new page slides in
 * briefly from the right when you go forward and from the left when you go
 * back, as screens do in a native app. It renders nothing.
 *
 * Only the page's <main> area moves; the header and the bottom tab bar stay
 * put. If the page has a floating control inside <main> (marked
 * data-tamu-floating, such as the Tamu Guide button), the page fades in
 * instead, because a sliding parent would carry the control with it. There
 * is no animation on wider screens, for people who ask for reduced motion,
 * or in Data-Saver mode.
 */

const DURATION_MS = 220;
const OFFSET_PX = 24;
const WAIT_FRAMES = 30; // a lazily loaded page may take a few frames to mount

function shouldAnimate() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  if (!window.matchMedia('(max-width: 767px)').matches) return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (document.documentElement.getAttribute('data-display-mode') === 'data-saver') return false;
  return true;
}

export default function ScreenTransition() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const previous = useRef(null);

  useEffect(() => {
    const direction = transitionFor({ navigationType, fromPath: previous.current, toPath: location.pathname });
    previous.current = location.pathname;
    if (!direction || !shouldAnimate()) return undefined;

    let frame = 0;
    let tries = 0;
    let animation = null;
    const run = () => {
      const main = document.querySelector('main');
      if (!main || typeof main.animate !== 'function') {
        tries += 1;
        if (tries < WAIT_FRAMES) frame = window.requestAnimationFrame(run);
        return;
      }
      const slide = !main.querySelector('[data-tamu-floating]');
      const from = direction === 'forward' ? OFFSET_PX : -OFFSET_PX;
      animation = main.animate(
        slide
          ? [{ opacity: 0.4, transform: `translateX(${from}px)` }, { opacity: 1, transform: 'translateX(0)' }]
          : [{ opacity: 0.4 }, { opacity: 1 }],
        { duration: DURATION_MS, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
      );
      main.setAttribute('data-tamu-transition', direction);
      animation.onfinish = () => main.removeAttribute('data-tamu-transition');
    };
    frame = window.requestAnimationFrame(run);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      if (animation && animation.playState === 'running') animation.finish();
    };
  }, [location.pathname, navigationType]);

  return null;
}

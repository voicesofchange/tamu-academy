import React, { useEffect, useRef, useState } from 'react';
import { button } from './ui';

/** True when the reader's system asks for reduced motion. */
export function prefersReducedMotion() {
  return typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * A clock for lesson animations: seconds elapsed while playing. Animations
 * start paused when the system asks for reduced motion, and never play while
 * the tab is hidden. Returns [time, playing, setPlaying, reset].
 */
export function useAnimationClock({ autoStart = true } = {}) {
  const [playing, setPlaying] = useState(() => autoStart && !prefersReducedMotion());
  const [time, setTime] = useState(0);
  const last = useRef(null);
  useEffect(() => {
    if (!playing) { last.current = null; return undefined; }
    let frame;
    const tick = (now) => {
      if (last.current !== null && !document.hidden) setTime((t) => t + Math.min(0.1, (now - last.current) / 1000));
      last.current = now;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);
  return [time, playing, setPlaying, () => setTime(0)];
}

/** Play/pause and replay buttons for an animation. */
export function MotionControls({ playing, setPlaying, reset, labels }) {
  return (
    <span style={{ display: 'inline-flex', gap: '0.4rem', flexWrap: 'wrap' }}>
      <button type="button" onClick={() => setPlaying(!playing)} aria-pressed={playing} style={button(playing)}>
        {playing ? labels.pause : labels.play}
      </button>
      {reset && <button type="button" onClick={() => { reset(); setPlaying(true); }} style={button(false)}>{labels.replay}</button>}
    </span>
  );
}

/** UI text every animated demonstration shares (merged into each CONTENT). */
export const MOTION_TEXT = { play: 'Play animation', pause: 'Pause animation', replay: 'Replay' };

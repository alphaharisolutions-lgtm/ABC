import { useEffect, useRef, useState } from 'react';
import { gsap, scrollToY } from './smoothScroll';

export const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const sync = () => setMatches(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, [query]);
  return matches;
}

// Phones held sideways are too short for the pinned scroll scenes, so those sections show plain lists instead
export const useShortScreen = () => useMediaQuery('(max-height: 480px) and (min-width: 480px)');

const pinGeometry = (track, stage) => ({
  top: parseFloat(getComputedStyle(stage).top) || 0,
  distance: track.offsetHeight - stage.offsetHeight,
});

// Calls update(0..1) as a tall track scrolls past its sticky stage. `smooth` is how many seconds the
// motion takes to catch up with the scroll; pass 0 where the caller does its own easing.
export function usePinProgress(trackRef, stageRef, update, smooth = 0.35) {
  const latest = useRef(update);
  latest.current = update;

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const state = { p: 0 };
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    latest.current(0);
    const tween = gsap.to(state, {
      p: 1,
      ease: 'none',
      onUpdate: () => latest.current(state.p),
      scrollTrigger: {
        trigger: track,
        start: () => `top ${pinGeometry(track, stage).top}px`,
        end: () => `+=${Math.max(1, pinGeometry(track, stage).distance)}`,
        scrub: calm || !smooth ? true : smooth,
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [trackRef, stageRef, smooth]);
}

export function scrollToPin(track, stage, progress) {
  if (!track || !stage) return;
  const { top, distance } = pinGeometry(track, stage);
  scrollToY(Math.max(0, track.getBoundingClientRect().top + window.scrollY - top + progress * distance));
}

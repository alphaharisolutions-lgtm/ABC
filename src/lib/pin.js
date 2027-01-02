import { useEffect, useRef, useState } from 'react';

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

// Calls update(0..1) as a tall track scrolls past its sticky stage, at most once per frame
export function usePinProgress(trackRef, stageRef, update) {
  const latest = useRef(update);
  latest.current = update;

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    let raf = 0;
    let last = -1;
    let geometry;

    const run = () => {
      raf = 0;
      const { top, distance } = geometry;
      const p = distance > 0 ? clamp((top - track.getBoundingClientRect().top) / distance, 0, 1) : 0;
      if (p === last) return;
      last = p;
      latest.current(p);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    const measure = () => {
      geometry = pinGeometry(track, stage);
      last = -1;
    };

    measure();
    run();
    const observer = new ResizeObserver(() => {
      measure();
      onScroll();
    });
    observer.observe(track);
    observer.observe(stage);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [trackRef, stageRef]);
}

export function scrollToPin(track, stage, progress) {
  if (!track || !stage) return;
  const { top, distance } = pinGeometry(track, stage);
  window.scrollTo({
    top: Math.max(0, track.getBoundingClientRect().top + window.scrollY - top + progress * distance),
    behavior: 'smooth',
  });
}

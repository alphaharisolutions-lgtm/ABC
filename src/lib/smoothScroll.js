import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenis = null;

// One clock for the whole site: Lenis eases the wheel, and GSAP reads the scroll in the same frame
export function startSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  lenis = new Lenis({ lerp: 0.11, anchors: true });
  const tick = (time) => lenis.raf(time * 1000);
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  // Images and page changes alter the page's height, which moves every trigger
  let timer;
  const observer = new ResizeObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(() => ScrollTrigger.refresh(), 150);
  });
  observer.observe(document.body);

  return () => {
    clearTimeout(timer);
    observer.disconnect();
    gsap.ticker.remove(tick);
    lenis.destroy();
    lenis = null;
  };
}

export function scrollToY(top, { instant = false } = {}) {
  if (lenis) lenis.scrollTo(top, { immediate: instant, force: true });
  else window.scrollTo({ top, behavior: 'instant' });
}

export { gsap, ScrollTrigger };

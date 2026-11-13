"use client";

import React, { useState, useEffect, useRef, useId, useMemo } from 'react';

const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
const numeric = (n, fallback) => (Number.isFinite(n) ? n : fallback);

/**
 * 1. Pediatric Baby Milk Bottle (Top-Left of Wordmark)
 */
function BabyMilkBottleSticker() {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-xl overflow-visible select-none pointer-events-none">
      <g transform="rotate(-12 60 60)">
        {/* Nipple */}
        <path d="M 50 24 C 50 14 70 14 70 24 Z" fill="#FFD166" stroke="#072f8a" strokeWidth="4.5" strokeLinejoin="round" />
        {/* Cap Ring */}
        <rect x="42" y="24" width="36" height="13" rx="5" fill="#38BDF8" stroke="#072f8a" strokeWidth="4.5" />
        {/* Bottle Body in Cream White */}
        <rect x="44" y="37" width="32" height="62" rx="12" fill="#FFF9EC" stroke="#072f8a" strokeWidth="4.5" />
        {/* Milk Level Tint */}
        <rect x="48" y="55" width="24" height="40" rx="8" fill="#F0F4FF" opacity="0.9" />
        {/* Measurement Lines */}
        <line x1="49" y1="52" x2="60" y2="52" stroke="#072f8a" strokeWidth="3" strokeLinecap="round" />
        <line x1="49" y1="63" x2="57" y2="63" stroke="#072f8a" strokeWidth="3" strokeLinecap="round" />
        <line x1="49" y1="74" x2="62" y2="74" stroke="#072f8a" strokeWidth="3" strokeLinecap="round" />
        <line x1="49" y1="85" x2="57" y2="85" stroke="#072f8a" strokeWidth="3" strokeLinecap="round" />
        {/* Cute Heart on Bottle */}
        <path d="M 60 76 C 58 74 53 70 53 66 C 53 62 57 60 60 63 C 63 60 67 62 67 66 C 67 70 62 74 60 76 Z" fill="#FF5C8D" />
      </g>
    </svg>
  );
}

/**
 * 2. Newborn Infant Birth Footprints (Bottom-Left of Wordmark)
 */
function BabyFootprintsSticker() {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-xl overflow-visible select-none pointer-events-none">
      {/* Background White Sticker Pill Badge */}
      <rect x="12" y="12" width="96" height="96" rx="28" fill="#FFF9EC" stroke="#072f8a" strokeWidth="4.5" />
      {/* Left Footprint */}
      <g transform="translate(32, 28) rotate(-6)">
        <path d="M 12 18 C 6 18 3 27 4 38 C 5 48 10 54 16 54 C 22 54 24 46 23 38 C 22 27 18 18 12 18 Z" fill="#0944ba" />
        <circle cx="17" cy="11" r="3.5" fill="#0944ba" />
        <circle cx="11" cy="12" r="3" fill="#0944ba" />
        <circle cx="6" cy="15" r="2.6" fill="#0944ba" />
        <circle cx="2" cy="19" r="2.2" fill="#0944ba" />
        <circle cx="0" cy="24" r="1.8" fill="#0944ba" />
      </g>
      {/* Right Footprint */}
      <g transform="translate(62, 34) rotate(10)">
        <path d="M 14 18 C 20 18 23 27 22 38 C 21 48 16 54 10 54 C 4 54 2 46 3 38 C 4 27 8 18 14 18 Z" fill="#FF5C8D" />
        <circle cx="9" cy="11" r="3.5" fill="#FF5C8D" />
        <circle cx="15" cy="12" r="3" fill="#FF5C8D" />
        <circle cx="20" cy="15" r="2.6" fill="#FF5C8D" />
        <circle cx="24" cy="19" r="2.2" fill="#FF5C8D" />
        <circle cx="26" cy="24" r="1.8" fill="#FF5C8D" />
      </g>
      {/* Little Star Sparkle */}
      <path d="M 24 22 L 26 27 L 31 29 L 26 31 L 24 36 L 22 31 L 17 29 L 22 27 Z" fill="#FFD166" stroke="#072f8a" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * 3. Center Scalloped Badge: ABC CARE CLUB (Center over Wordmark)
 * Exact 10-Petal Flower Scallop in Lime #D9EC90 with Deep Cobalt Typography
 */
function CareClubCenterBadge() {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-2xl overflow-visible select-none pointer-events-none">
      <path
        d="M 60 10 C 66 10 70 16 75 18 C 81 20 86 18 90 23 C 94 28 94 34 97 39 C 100 45 106 48 107 54 C 107 60 103 65 102 71 C 100 77 103 83 99 88 C 95 93 89 93 84 97 C 79 100 75 106 69 107 C 63 107 58 103 52 103 C 46 103 40 107 34 104 C 29 101 27 95 23 90 C 18 86 12 83 10 77 C 8 71 12 66 12 60 C 12 54 8 49 10 43 C 12 37 18 34 23 30 C 27 25 29 19 34 16 C 40 13 46 17 52 17 C 58 17 63 10 69 10 Z"
        fill="#D9EC90"
        stroke="#072f8a"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <g style={{ fontFamily: '"Lilita One", cursive, sans-serif', textAnchor: 'middle' }}>
        <text x="60" y="47" fill="#0944ba" fontSize="19" fontWeight="900" letterSpacing="-0.04em">
          ABC
        </text>
        <text x="60" y="66" fill="#0944ba" fontSize="17" fontWeight="900" letterSpacing="-0.04em">
          CARE
        </text>
        <text x="60" y="82" fill="#0944ba" fontSize="13" fontWeight="900" letterSpacing="0.05em">
          CLUB
        </text>
      </g>
      <circle cx="36" cy="62" r="2.5" fill="#072f8a" />
      <circle cx="84" cy="62" r="2.5" fill="#072f8a" />
    </svg>
  );
}

/**
 * 4. Clinical Emergency Kit (Bottom-Right of Wordmark)
 */
function FirstAidKitSticker() {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-xl overflow-visible select-none pointer-events-none">
      <g transform="rotate(4 60 60)">
        {/* Handle */}
        <path d="M 44 32 C 44 20 76 20 76 32" fill="none" stroke="#072f8a" strokeWidth="6" strokeLinecap="round" />
        {/* Case Body in Cream */}
        <rect x="20" y="32" width="80" height="64" rx="16" fill="#FFF9EC" stroke="#072f8a" strokeWidth="5" />
        {/* Latches */}
        <rect x="34" y="30" width="8" height="8" rx="2" fill="#072f8a" />
        <rect x="78" y="30" width="8" height="8" rx="2" fill="#072f8a" />
        {/* Medical Cross */}
        <path
          d="M 52 48 L 68 48 L 68 56 L 76 56 L 76 72 L 68 72 L 68 80 L 52 80 L 52 72 L 44 72 L 44 56 L 52 56 Z"
          fill="#0944ba"
          stroke="#072f8a"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <circle cx="60" cy="64" r="3" fill="#FFF9EC" />
      </g>
    </svg>
  );
}

/**
 * 5. Maternal Heart with Mother & Child Silhouette (Top-Right of Wordmark)
 */
function MaternalHeartCookieSticker() {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-xl overflow-visible select-none pointer-events-none">
      <g transform="rotate(8 60 60)">
        {/* Heart Body in Cream */}
        <path
          d="M 60 102 C 58 100 18 70 18 42 C 18 24 32 14 46 14 C 54 14 60 20 60 20 C 60 20 66 14 74 14 C 88 14 102 24 102 42 C 102 70 62 100 60 102 Z"
          fill="#FFF9EC"
          stroke="#072f8a"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        {/* Mother & Child Silhouette Outline in Royal Cobalt Blue */}
        <g transform="translate(38, 28) scale(0.72)">
          <circle cx="36" cy="22" r="10" fill="none" stroke="#0944ba" strokeWidth="5" />
          <path d="M 22 56 C 22 40 32 36 42 36 C 52 36 60 42 60 56" fill="none" stroke="#0944ba" strokeWidth="5" strokeLinecap="round" />
          <circle cx="48" cy="38" r="6" fill="#FF5C8D" stroke="#072f8a" strokeWidth="3" />
          <path d="M 44 48 C 44 42 54 42 54 48 Z" fill="#FF5C8D" stroke="#072f8a" strokeWidth="2.5" />
        </g>
        {/* ECG pulse line across bottom */}
        <path
          d="M 30 78 L 44 78 L 50 66 L 56 86 L 64 72 L 70 82 L 74 78 L 90 78"
          fill="none"
          stroke="#0944ba"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

/**
 * HOSPITAL_CRUMB_ITEMS:
 * 5 Hospital & Maternity Stickers replacing Sunday Crumb cutouts with identical layout & physics
 */
export const HOSPITAL_CRUMB_ITEMS = [
  {
    name: 'Infant Footprints',
    kind: 'component',
    component: BabyFootprintsSticker,
    x: 21,
    y: 81,
    size: 12,
    rotation: 18,
    layer: 'front',
    mobileX: 17,
    mobileY: 84,
    mobileSize: 17,
    response: 1,
  },
  {
    name: 'Baby Milk Bottle',
    kind: 'component',
    component: BabyMilkBottleSticker,
    x: 31,
    y: 25,
    size: 12.5,
    rotation: -8,
    layer: 'back',
    mobileX: 28,
    mobileY: 22,
    mobileSize: 18,
    response: 1.1,
  },
  {
    name: 'ABC Care Club Badge',
    kind: 'component',
    component: CareClubCenterBadge,
    x: 50,
    y: 50,
    size: 14,
    rotation: 0,
    layer: 'front',
    mobileX: 50,
    mobileY: 50,
    mobileSize: 19,
    response: 1.25,
  },
  {
    name: 'First Aid Kit',
    kind: 'component',
    component: FirstAidKitSticker,
    x: 69,
    y: 74,
    size: 13,
    rotation: 4,
    layer: 'front',
    mobileX: 72,
    mobileY: 76,
    mobileSize: 18,
    response: 1,
  },
  {
    name: 'Maternal Lifeline Heart',
    kind: 'component',
    component: MaternalHeartCookieSticker,
    x: 87,
    y: 29,
    size: 12.5,
    rotation: 8,
    layer: 'back',
    mobileX: 86,
    mobileY: 24,
    mobileSize: 18,
    response: 0.95,
  },
];

/**
 * NudgeFooter - Framer Playful Footer (Sunday Crumb Hospital Edition)
 * Wordmark: "ABC CARE" in Lilita One & Deep Wine #841347
 * Background: Light Pink #ffd6e8
 */
export default function NudgeFooter({
  wordmark = 'ABC CARE',
  color = '#841347',
  aspectRatio = 2.6,
  mobileRatio = 1.65,
  decorations = HOSPITAL_CRUMB_ITEMS,
  enabled = true,
  radius = 190,
  distance = 120,
  stiffness = 115,
  damping = 15,
  twist = 17,
  shadow = false,
  style = {},
}) {
  const font = {
    fontFamily: '"Lilita One", "Lilita One Placeholder", -apple-system, BlinkMacSystemFont, sans-serif',
    fontWeight: 900,
    letterSpacing: '-0.05em',
  };

  const scopeId = useId().replace(/:/g, '');
  const root = useRef(null);
  const measure = useRef(null);
  const elements = useRef([]);
  const [fontSize, setFontSize] = useState(null);
  const [compact, setCompact] = useState(false);

  const items = useMemo(
    () => (decorations ?? []).slice(0, 16),
    [decorations]
  );

  const fixedHeight =
    typeof style?.height === 'number' ||
    (typeof style?.height === 'string' &&
      style.height.trim() !== '' &&
      !['auto', 'fit-content', 'max-content', 'min-content'].includes(style.height.trim()));

  // Auto-fit wordmark font size to span 98% of container width
  useEffect(() => {
    const host = root.current;
    if (!host || !measure.current) return;
    let disposed = false;

    const resize = () => {
      if (disposed || !root.current || !measure.current) return;
      const width = root.current.clientWidth;
      setCompact(width <= 600);
      const natural = measure.current.offsetWidth;
      if (width > 0 && natural > 0) {
        const size = (width * 0.98 / natural) * 100;
        setFontSize(size);
      }
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    observer.observe(measure.current);
    document.fonts?.ready?.then(resize);

    return () => {
      disposed = true;
      observer.disconnect();
    };
  }, [wordmark]);

  // Framer Spring Physics Loop for Interactive Cursor Repulsion
  useEffect(() => {
    const host = root.current;
    if (!host || !enabled || typeof window === 'undefined') return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');

    const bodies = items.map(() => ({
      x: 0,
      y: 0,
      r: 0,
      vx: 0,
      vy: 0,
      vr: 0,
    }));

    let pointer = null;
    let raf = 0,
      last = 0,
      inView = true,
      disposed = false;

    const allowed = () =>
      !disposed && !reduced.matches && fine.matches && inView && !document.hidden;

    const paint = (i) => {
      const body = bodies[i];
      const node = elements.current[i];
      if (node) {
        node.style.transform = `translate(-50%, -50%) translate3d(${body.x.toFixed(3)}px, ${body.y.toFixed(3)}px, 0) rotate(${numeric(items[i].rotation, 0) + body.r}deg)`;
      }
    };

    const reset = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
      pointer = null;
      bodies.forEach((b, i) => {
        b.x = b.y = b.r = b.vx = b.vy = b.vr = 0;
        paint(i);
      });
    };

    const tick = (now) => {
      raf = 0;
      if (!allowed()) {
        reset();
        return;
      }

      const dt = last ? clamp((now - last) / 1000, 1 / 240, 1 / 30) : 1 / 60;
      last = now;

      const width = host.clientWidth,
        height = host.clientHeight;
      const mobile = width <= 600;
      const scale = clamp(width / 1200, 0.4, 1.5);
      let moving = false;

      bodies.forEach((b, i) => {
        const item = items[i];
        let tx = 0,
          ty = 0,
          tr = 0;

        if (pointer && !(mobile && item.hideOnMobile)) {
          const x = (width * numeric(mobile ? item.mobileX ?? item.x : item.x, 50)) / 100;
          const y = (height * numeric(mobile ? item.mobileY ?? item.y : item.y, 50)) / 100;
          let dx = x - pointer.x,
            dy = y - pointer.y;
          const len = Math.hypot(dx, dy);
          const range = Math.max(1, radius * scale);

          if (len < range) {
            if (len < 0.1) {
              dx = Math.cos(i * 2.4);
              dy = Math.sin(i * 2.4);
            }
            const divisor = len < 0.1 ? 1 : len;
            const force =
              Math.pow(1 - len / range, 1.35) *
              distance *
              scale *
              clamp(numeric(item.response, 1), 0, 3);
            tx = (dx / divisor) * force;
            ty = (dy / divisor) * force;
            tr = clamp((tx - ty * 0.25) / Math.max(1, distance * scale), -1, 1) * twist;
          }
        }

        const spring = clamp(stiffness, 20, 300);
        const friction = Math.exp(-clamp(damping, 5, 40) * dt);

        b.vx = (b.vx + (tx - b.x) * spring * dt) * friction;
        b.vy = (b.vy + (ty - b.y) * spring * dt) * friction;
        b.vr = (b.vr + (tr - b.r) * spring * dt) * friction;

        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.r += b.vr * dt;

        if (
          Math.abs(tx - b.x) +
            Math.abs(ty - b.y) +
            Math.abs(tr - b.r) +
            Math.abs(b.vx) +
            Math.abs(b.vy) +
            Math.abs(b.vr) >
          0.08
        ) {
          moving = true;
        } else {
          b.x = tx;
          b.y = ty;
          b.r = tr;
          b.vx = b.vy = b.vr = 0;
        }

        paint(i);
      });

      if (moving) raf = requestAnimationFrame(tick);
      else last = 0;
    };

    const wake = () => {
      if (allowed() && !raf) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };

    const move = (event) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      const rect = host.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointer = {
        x: ((event.clientX - rect.left) * host.clientWidth) / rect.width,
        y: ((event.clientY - rect.top) * host.clientHeight) / rect.height,
      };
      wake();
    };

    const leave = () => {
      pointer = null;
      wake();
    };

    const preference = () => {
      reset();
    };

    const viewport = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!inView) reset();
    });
    viewport.observe(host);

    const resObs = new ResizeObserver(reset);
    resObs.observe(host);

    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', leave);
    host.addEventListener('pointercancel', leave);
    window.addEventListener('blur', reset);
    document.addEventListener('visibilitychange', reset);
    reduced.addEventListener('change', preference);
    fine.addEventListener('change', preference);

    return () => {
      disposed = true;
      reset();
      viewport.disconnect();
      resObs.disconnect();
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
      host.removeEventListener('pointercancel', leave);
      window.removeEventListener('blur', reset);
      document.removeEventListener('visibilitychange', reset);
      reduced.removeEventListener('change', preference);
      fine.removeEventListener('change', preference);
    };
  }, [enabled, items, radius, distance, stiffness, damping, twist]);

  return (
    <div
      ref={root}
      className="nudge-footer-root select-none"
      data-nudge-footer=""
      data-nudge-scope={scopeId}
      style={{
        ...style,
        width: '100%',
        height: fixedHeight ? style?.height : 'auto',
        position: 'relative',
        aspectRatio: fixedHeight ? undefined : compact ? mobileRatio : aspectRatio,
        background: 'transparent',
        overflow: 'visible',
        isolation: 'isolate',
      }}
    >
      <style>{`
        [data-nudge-scope="${scopeId}"] {
          container-type: inline-size;
          container-name: nudge-footer;
        }

        [data-nudge-scope="${scopeId}"] .nudge-piece {
          position: absolute;
          left: var(--nx);
          top: var(--ny);
          width: var(--ns);
          pointer-events: none;
        }

        [data-nudge-scope="${scopeId}"] .nudge-piece img,
        [data-nudge-scope="${scopeId}"] .nudge-piece svg {
          display: block;
          width: 100%;
          height: auto;
          user-select: none;
        }

        @container nudge-footer (max-width: 600px) {
          [data-nudge-scope="${scopeId}"] .nudge-piece {
            left: var(--nmx);
            top: var(--nmy);
            width: var(--nms);
          }

          [data-nudge-scope="${scopeId}"] .nudge-mobile-hidden {
            display: none;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          [data-nudge-scope="${scopeId}"] .nudge-piece {
            will-change: auto;
          }
        }
      `}</style>

      {/* Hidden text measurer to calculate natural width */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: 0,
          height: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
        }}
      >
        <span
          ref={measure}
          style={{
            ...font,
            WebkitTextStroke: '0.025em currentColor',
            paintOrder: 'stroke fill',
            position: 'absolute',
            display: 'block',
            visibility: 'hidden',
            whiteSpace: 'pre',
            fontSize: 100,
            lineHeight: 1,
            width: 'max-content',
          }}
        >
          {wordmark || 'ABC CARE'}
        </span>
      </div>

      {/* Giant Responsive Wordmark in Lilita One & Deep Wine #841347 with Bold Form */}
      <div
        data-nudge-wordmark=""
        style={{
          ...font,
          position: 'absolute',
          bottom: '0%',
          left: '50%',
          transform: 'translateX(-50%)',
          color,
          WebkitTextStroke: '0.025em currentColor',
          paintOrder: 'stroke fill',
          textShadow: '0 3px 12px rgba(132, 19, 71, 0.08), 0 1px 3px rgba(132, 19, 71, 0.05)',
          fontSize: fontSize ? `${fontSize}px` : '33cqw',
          whiteSpace: 'pre',
          lineHeight: 1,
          width: 'max-content',
          zIndex: 1,
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        {wordmark || 'ABC CARE'}
      </div>

      {/* Cursor-Repelling Hospital Stickers */}
      {items.map((item, i) => {
        const size = numeric(item.size, 12);
        const vars = {
          '--nx': `${numeric(item.x, 50)}%`,
          '--ny': `${numeric(item.y, 50)}%`,
          '--ns': `${size}%`,
          '--nmx': `${numeric(item.mobileX ?? item.x, 50)}%`,
          '--nmy': `${numeric(item.mobileY ?? item.y, 50)}%`,
          '--nms': `${numeric(item.mobileSize ?? item.size, 12)}%`,
        };

        const Component = item.component;

        return (
          <div
            key={i}
            ref={(el) => {
              elements.current[i] = el;
            }}
            className={`nudge-piece${item.hideOnMobile ? ' nudge-mobile-hidden' : ''}`}
            aria-hidden="true"
            data-nudge-piece={item.name || i}
            style={{
              ...vars,
              zIndex: item.layer === 'back' ? 0 : 2,
              transform: `translate(-50%, -50%) rotate(${numeric(item.rotation, 0)}deg)`,
              filter: shadow ? 'drop-shadow(7px 10px 4px rgba(0, 0, 0, 0.2))' : undefined,
            }}
          >
            {item.kind === 'component' && Component ? (
              <Component />
            ) : item.image?.src ? (
              <img
                src={item.image.src}
                alt=""
                draggable={false}
              />
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

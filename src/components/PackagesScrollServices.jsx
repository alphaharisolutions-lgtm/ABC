"use client";

import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Check,
  Heart,
  Baby,
  Activity,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const HEALTH_PACKAGES = [
  {
    id: 'maternity-care',
    number: '01',
    phaseTag: 'PACKAGE 01',
    title: 'Maternity Care & Birth',
    subtitle: 'Antenatal Visits, Scans & Physiological Delivery',
    desc: 'Planned as one all-inclusive, zero-surprise package covering structured trimester checkups, GE Voluson 4D anomaly scans, private LDR birthing suites, and senior neonatologist delivery attendance.',
    tags: ['4D Ultrasound', 'LDR Birthing Suite', 'Painless Delivery', '24/7 Neonatology'],
    actionText: 'Explore Package Inclusions',
    path: '/packages',
    theme: {
      accent: '#2563eb',
      accentText: 'text-hospital-azure',
      pillActive: 'bg-blue-50 border-blue-200 text-hospital-azure',
      badgeBg: 'bg-blue-50 text-hospital-azure border-blue-200/80',
    },
    illustration: 'maternity',
  },
  {
    id: 'well-woman',
    number: '02',
    phaseTag: 'PACKAGE 02',
    title: 'Well-Woman Health Check',
    subtitle: 'Comprehensive Preventive & Hormonal Screening',
    desc: 'Designed for every life stage to detect hormonal imbalances, cervical cellular changes, breast health anomalies, and bone mineral density changes before symptoms appear.',
    tags: ['Pap Smear', 'Pelvic Ultrasound', 'Thyroid Profile', 'Bone Health BMD'],
    actionText: 'Explore Package Inclusions',
    path: '/packages',
    theme: {
      accent: '#0284c7',
      accentText: 'text-sky-600',
      pillActive: 'bg-sky-50 border-sky-200 text-sky-700',
      badgeBg: 'bg-sky-50 text-sky-700 border-sky-200/80',
    },
    illustration: 'wellwoman',
  },
  {
    id: 'child-wellness',
    number: '03',
    phaseTag: 'PACKAGE 03',
    title: 'Child First-Year Wellness',
    subtitle: 'IAP Certified Vaccines & Pediatric Milestone Care',
    desc: 'All childhood immunisations according to strict IAP and WHO protocols, paired with monthly growth charting, milestone assessments, and certified infant nutrition guidance.',
    tags: ['IAP Vaccinations', 'Growth Tracking', 'Digital Cold-Chain', '24/7 Helpline'],
    actionText: 'Explore Package Inclusions',
    path: '/packages',
    theme: {
      accent: '#d97706',
      accentText: 'text-amber-700',
      pillActive: 'bg-amber-50 border-amber-200 text-amber-800',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200/80',
    },
    illustration: 'child',
  },
  {
    id: 'fertility-wellness',
    number: '04',
    phaseTag: 'PACKAGE 04',
    title: 'Pre-Conception & Fertility',
    subtitle: 'Scientific Compassion & Assisted Conception Roadmap',
    desc: 'Compassionate, evidence-based reproductive health evaluations for couples planning a family, including ovarian reserve testing, semen analysis, and pre-pregnancy counseling.',
    tags: ['Follicular 3D Scans', 'AMH & Hormones', 'Semen Analysis', 'Couple Care'],
    actionText: 'Explore Package Inclusions',
    path: '/packages',
    theme: {
      accent: '#059669',
      accentText: 'text-emerald-700',
      pillActive: 'bg-emerald-50 border-emerald-200 text-emerald-800',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    },
    illustration: 'fertility',
  },
];

function clamp(v, min, max) {
  return Math.min(Math.max(v, min), max);
}

// Fixed milestones along the curve for Package 1, 2, 3, 4
const MILESTONE_FRACTIONS = [0.12, 0.38, 0.64, 0.90];

export default function PackagesScrollServices({ onNavigate }) {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const pathRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [pathLength, setPathLength] = useState(620);

  // Positions of milestone circles (01, 02, 03, 04) along the curved arc
  const [milestonePoints, setMilestonePoints] = useState([
    { x: 92, y: 88 },
    { x: 198, y: 202 },
    { x: 198, y: 338 },
    { x: 92, y: 452 },
  ]);

  const activeIndexRef = useRef(0);
  const numPackages = HEALTH_PACKAGES.length;

  // Exact C-shaped curved arc SVG Path
  const arcPathD = "M 50 35 C 240 120, 240 420, 50 505";

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Compute exact pixel length & milestone points on the SVG path
  useEffect(() => {
    if (pathRef.current) {
      try {
        const total = pathRef.current.getTotalLength();
        if (total > 0) {
          setPathLength(total);
          const pts = MILESTONE_FRACTIONS.map((frac) => {
            const p = pathRef.current.getPointAtLength(total * frac);
            return { x: Math.round(p.x), y: Math.round(p.y) };
          });
          setMilestonePoints(pts);
        }
      } catch (e) {
        // Fallback already provided in state
      }
    }
  }, []);

  // Jump smoothly to a specific package along the scroll track
  const jumpToPackage = useCallback((index) => {
    const nextIdx = clamp(index, 0, numPackages - 1);
    setActiveIndex(nextIdx);
    activeIndexRef.current = nextIdx;

    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY;
    const scrollableDist = rect.height - window.innerHeight;
    const stickyOffset = window.innerWidth >= 640 ? 96 : 80;

    const targetProgress = nextIdx / (numPackages - 1);
    const targetY = trackTop - stickyOffset + targetProgress * scrollableDist;

    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: 'smooth',
    });
  }, [numPackages]);

  // Smooth scroll-driven active package tracking
  useEffect(() => {
    let animId;
    let isIntersecting = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isIntersecting = entry.isIntersecting;
      },
      { threshold: 0.01, rootMargin: '300px 0px 300px 0px' }
    );

    if (trackRef.current) {
      observer.observe(trackRef.current);
    }

    const updateActivePackage = () => {
      if (!isIntersecting || !trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const trackHeight = rect.height;
      const scrollableDist = trackHeight - windowHeight;
      if (scrollableDist <= 0) return;

      const stickyOffset = window.innerWidth >= 640 ? 96 : 80;
      const currentScroll = stickyOffset - rect.top;
      const rawProgress = currentScroll / scrollableDist;
      const p = clamp(rawProgress, 0, 1);

      const newIdx = p < 0.25 ? 0 : p < 0.55 ? 1 : p < 0.85 ? 2 : 3;
      setActiveIndex((prev) => (prev !== newIdx ? newIdx : prev));
    };

    const handleScroll = () => {
      cancelAnimationFrame(animId);
      animId = requestAnimationFrame(updateActivePackage);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    updateActivePackage();

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const activePkg = HEALTH_PACKAGES[activeIndex] || HEALTH_PACKAGES[0];

  // Thick line progress along arc:
  // - If package 1 is reading -> thick until 1 (0.12)
  // - If package 2 is reading -> thick until 2 (0.38)
  // - If package 3 is reading -> thick until 3 (0.64)
  // - If package 4 is reading -> thick until 4 AND fill thick colour after 4 number also to the end of the arc (1.0)!
  const activeFraction =
    activeIndex >= numPackages - 1
      ? 1.0 // 100% - fills through 04 and after 4 number also to the end of the arc!
      : (MILESTONE_FRACTIONS[activeIndex] ?? MILESTONE_FRACTIONS[0]);

  const activeThickLength = pathLength * activeFraction;
  const strokeDashoffsetVal = Math.max(0, pathLength - activeThickLength);

  return (
    <section
      ref={trackRef}
      className="relative w-full"
      style={{ height: '320vh' }}
    >
      {/* Pinned Sticky Stage under Navigation */}
      <div
        ref={stageRef}
        className="sticky top-20 sm:top-24 h-[calc(100vh-80px)] sm:h-[calc(100vh-96px)] flex items-center justify-center overflow-hidden select-none bg-gradient-to-b from-[#fcfdfd] via-[#f7f9fb] to-[#eff4f9] border-y border-slate-200/80"
      >
        
        {/* Soft Ambient Depth Accents */}
        <div className="absolute top-1/3 -left-32 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-rose-100/30 rounded-full blur-3xl pointer-events-none" />

        {/* Outer Container with comfortable vertical spacing */}
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center pt-2 sm:pt-4 pb-6 sm:pb-8">
          
          {/* Section Header: Clean title & badge with generous bottom margin to move card down */}
          <div className="w-full mb-6 sm:mb-8 md:mb-10 shrink-0 z-20">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/90 text-hospital-azure text-xs font-black tracking-widest uppercase mb-2 sm:mb-2.5 shadow-2xs font-sans">
              <Sparkles className="w-3.5 h-3.5 text-hospital-azure animate-pulse" />
              <span>Value-Assured Care Packages • Guided Arc</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-hospital-primary tracking-tight font-sans">
              Health packages
            </h2>
          </div>

          {/* Main 3-Column Visual Stage Card - Moved down with generous gap */}
          <div className="relative w-full h-[470px] sm:h-[500px] md:h-[520px] flex items-center justify-between gap-3 sm:gap-8 rounded-[28px] sm:rounded-[36px] bg-[#f8f9fa] border border-slate-200/90 p-4 sm:p-8 md:p-10 shadow-[0_22px_55px_-12px_rgba(15,23,42,0.08)] overflow-hidden">
            
            {/* View all packages button: Positioned directly inside the card corner! */}
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 md:top-8 md:right-8 z-30">
              <button
                onClick={() => onNavigate?.('/packages')}
                className="group inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2.5 rounded-full border border-slate-200/90 hover:border-hospital-azure bg-white text-slate-800 hover:text-hospital-azure font-bold text-[11px] sm:text-xs uppercase tracking-wider shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer font-sans"
              >
                <span><span className="hidden sm:inline">View all packages</span><span className="sm:hidden">All Plans</span></span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-hospital-azure" />
              </button>
            </div>

            {/* =============================================================
                1. LEFT: CURVED LINE ARC WITH MILESTONE CIRCLES & THICK LINE
                Thick line animates until active package node:
                - If Package 1 is reading -> thick line until 1
                - If Package 2 is reading -> thick line until 2
                - If Package 3 is reading -> thick line until 3
                - If Package 4 is reading -> thick line until 4
                ============================================================= */}
            <div className="relative w-[50px] sm:w-[220px] md:w-[260px] h-[340px] sm:h-[420px] md:h-[460px] shrink-0 flex items-center justify-center select-none">
              
              <svg
                viewBox="0 0 260 540"
                className="w-full h-full overflow-visible"
              >
                <defs>
                  {/* Subtle drop shadow for milestone circles */}
                  <filter id="circleGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#16283d" floodOpacity="0.28" />
                  </filter>
                </defs>

                {/* 1. Base Thin Curved Line (Grey) */}
                <path
                  ref={pathRef}
                  d={arcPathD}
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                {/* 2. Thick Active Line (Brand Navy: #16283d) */}
                {/* Dynamically fills along the arc exactly up to the reading package circle! */}
                <path
                  d={arcPathD}
                  fill="none"
                  stroke="#16283d"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={pathLength || 1000}
                  strokeDashoffset={strokeDashoffsetVal}
                  style={{
                    transition: 'stroke-dashoffset 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />

                {/* 3. Numbered Milestone Circles along the Arc */}
                {HEALTH_PACKAGES.map((pkg, index) => {
                  const pt = milestonePoints[index] || { x: 100, y: 100 + index * 100 };
                  const isActive = activeIndex === index;
                  const isReached = activeIndex >= index;

                  return (
                    <g
                      key={pkg.id}
                      onClick={() => jumpToPackage(index)}
                      className="cursor-pointer group transition-all duration-300"
                    >
                      {/* Active Outer Pulse Ring */}
                      {isActive && (
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r="32"
                          fill="rgba(37, 99, 235, 0.16)"
                          className="animate-pulse"
                        />
                      )}

                      {/* Milestone Circle Body: ONLY active circle is solid filled (#16283d), inactive circles are white with crisp border like Framer */}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isActive ? 25 : 18}
                        fill={isActive ? '#16283d' : '#ffffff'}
                        stroke={isActive ? '#16283d' : isReached ? '#16283d' : '#cbd5e1'}
                        strokeWidth={isActive ? '3' : '1.75'}
                        filter={isActive ? 'url(#circleGlow)' : undefined}
                        style={{
                          transition: 'r 0.35s cubic-bezier(0.16, 1, 0.3, 1), fill 0.35s ease, stroke 0.35s ease',
                        }}
                      />

                      {/* Milestone Number (Brand Font: Plus Jakarta Sans / system-ui) */}
                      <text
                        x={pt.x}
                        y={pt.y + 1}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill={isActive ? '#ffffff' : isReached ? '#16283d' : '#94a3b8'}
                        fontSize={isActive ? '14' : '11'}
                        fontWeight={isActive ? '900' : '700'}
                        fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
                        className="pointer-events-none select-none transition-colors duration-300"
                      >
                        {pkg.number}
                      </text>
                    </g>
                  );
                })}
              </svg>

            </div>

            {/* =============================================================
                2. CENTER: PACKAGE HEADLINE, DESCRIPTION & BADGES (User's Font)
                Strictly uses brand typography: font-sans font-black text-hospital-primary
                ============================================================= */}
            <div className="flex-1 max-w-xl px-1 sm:px-6 z-20 flex flex-col justify-center min-w-0">
              
              {/* Phase / Package Tag */}
              <div className="flex items-center gap-2 mb-1.5 sm:mb-3">
                <span className="text-[11px] sm:text-xs font-black font-sans tracking-widest text-hospital-azure uppercase">
                  {activePkg.phaseTag}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-hospital-azure" />
                <span className="text-[11px] sm:text-xs font-bold font-sans text-slate-400 truncate">
                  {activePkg.subtitle}
                </span>
              </div>

              {/* Main Headline: Strict Brand Font (font-sans font-black) */}
              <h3
                key={`title-${activePkg.id}`}
                className="text-xl sm:text-3xl md:text-4xl lg:text-[44px] font-black text-hospital-primary tracking-tight leading-tight mb-2 sm:mb-3 font-sans transition-all duration-300 animate-fadeIn"
              >
                {activePkg.title}
              </h3>

              {/* Description Paragraph */}
              <p
                key={`desc-${activePkg.id}`}
                className="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed mb-3 sm:mb-5 max-w-lg font-sans transition-all duration-300 animate-fadeIn line-clamp-3 sm:line-clamp-none"
              >
                {activePkg.desc}
              </p>

              {/* Pill Badges (Frontend, Backend style in user's font) */}
              <div
                key={`tags-${activePkg.id}`}
                className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-4 sm:mb-8 animate-fadeIn"
              >
                {activePkg.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full border border-slate-200/90 bg-white text-[11px] sm:text-xs font-bold text-slate-700 shadow-2xs font-sans hover:border-hospital-azure/40 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action CTA Button */}
              <div>
                <button
                  onClick={() => onNavigate?.(activePkg.path)}
                  className="group inline-flex items-center gap-2 px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-full bg-hospital-primary hover:bg-hospital-azure text-white font-black text-[11px] sm:text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer font-sans"
                >
                  <span>{activePkg.actionText}</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>

            {/* =============================================================
                3. RIGHT SIDE: 3D CLAYMORPHIC MEDICAL ILLUSTRATION
                Floating with soft ambient shadow
                ============================================================= */}
            <div className="hidden lg:flex w-[260px] xl:w-[320px] h-full items-center justify-center shrink-0 relative z-20">
              <div
                key={`illustration-${activePkg.id}`}
                className="relative w-60 h-60 xl:w-72 xl:h-72 flex items-center justify-center animate-fadeIn"
              >
                <Package3DIllustration type={activePkg.illustration} />
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

/**
 * 3D Claymorphic Medical Illustrations with Soft Ambient Clay Shadows
 */
function Package3DIllustration({ type }) {
  if (type === 'maternity') {
    return (
      <div className="relative w-full h-full flex items-center justify-center select-none">
        {/* Soft Ambient Clay Shadow */}
        <div className="absolute w-52 h-10 bg-slate-400/25 rounded-full blur-xl bottom-2 translate-y-6" />

        <svg viewBox="0 0 200 200" className="w-52 h-52 drop-shadow-xl overflow-visible">
          <defs>
            <radialGradient id="matGrad1" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#dbeafe" />
              <stop offset="50%" stopColor="#93c5fd" />
              <stop offset="100%" stopColor="#2563eb" />
            </radialGradient>
            <radialGradient id="matGrad2" cx="30%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="60%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#94a3b8" />
            </radialGradient>
          </defs>

          {/* 3D Heart & Motherly Arch */}
          <path
            d="M 100 160 C 50 120 20 85 20 55 C 20 30 40 15 65 15 C 80 15 93 23 100 35 C 107 23 120 15 135 15 C 160 15 180 30 180 55 C 180 85 150 120 100 160 Z"
            fill="url(#matGrad1)"
            stroke="#1d4ed8"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* 3D Inner Swaddle Cradle */}
          <circle cx="100" cy="75" r="28" fill="url(#matGrad2)" stroke="#64748b" strokeWidth="2.5" />
          <path
            d="M 85 85 Q 100 105 115 85"
            fill="none"
            stroke="#475569"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  if (type === 'wellwoman') {
    return (
      <div className="relative w-full h-full flex items-center justify-center select-none">
        <div className="absolute w-52 h-10 bg-slate-400/25 rounded-full blur-xl bottom-2 translate-y-6" />

        <svg viewBox="0 0 200 200" className="w-52 h-52 drop-shadow-xl overflow-visible">
          <defs>
            <radialGradient id="wellGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#bae6fd" />
              <stop offset="50%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0284c7" />
            </radialGradient>
            <radialGradient id="shieldCore" cx="30%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="60%" stopColor="#f0f9ff" />
              <stop offset="100%" stopColor="#bae6fd" />
            </radialGradient>
          </defs>

          {/* 3D Protective Shield */}
          <path
            d="M 100 20 L 165 48 C 165 115 135 160 100 180 C 65 160 35 115 35 48 Z"
            fill="url(#wellGrad)"
            stroke="#0369a1"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* Shield Core */}
          <path
            d="M 100 40 L 145 60 C 145 110 120 142 100 156 C 80 142 55 110 55 60 Z"
            fill="url(#shieldCore)"
            stroke="#0284c7"
            strokeWidth="2"
          />

          {/* Medical Cross */}
          <rect x="94" y="70" width="12" height="42" rx="4" fill="#0284c7" />
          <rect x="79" y="85" width="42" height="12" rx="4" fill="#0284c7" />
        </svg>
      </div>
    );
  }

  if (type === 'child') {
    return (
      <div className="relative w-full h-full flex items-center justify-center select-none">
        <div className="absolute w-52 h-10 bg-slate-400/25 rounded-full blur-xl bottom-2 translate-y-6" />

        <svg viewBox="0 0 200 200" className="w-52 h-52 drop-shadow-xl overflow-visible">
          <defs>
            <radialGradient id="childGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="50%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#d97706" />
            </radialGradient>
            <radialGradient id="childStar" cx="30%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="70%" stopColor="#fef3c7" />
              <stop offset="100%" stopColor="#f59e0b" />
            </radialGradient>
          </defs>

          {/* 3D Teddy / Milestone Emblem */}
          <circle cx="100" cy="100" r="58" fill="url(#childGrad)" stroke="#b45309" strokeWidth="3" />
          
          {/* Ears */}
          <circle cx="62" cy="56" r="22" fill="url(#childGrad)" stroke="#b45309" strokeWidth="3" />
          <circle cx="138" cy="56" r="22" fill="url(#childGrad)" stroke="#b45309" strokeWidth="3" />
          <circle cx="62" cy="56" r="10" fill="#fef3c7" />
          <circle cx="138" cy="56" r="10" fill="#fef3c7" />

          {/* Muzzle */}
          <ellipse cx="100" cy="115" rx="26" ry="20" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <ellipse cx="100" cy="106" rx="8" ry="6" fill="#78350f" />
          <path d="M 100 112 L 100 122 M 94 122 Q 100 128 106 122" fill="none" stroke="#78350f" strokeWidth="2.5" strokeLinecap="round" />

          {/* Eyes */}
          <circle cx="82" cy="90" r="5" fill="#451a03" />
          <circle cx="118" cy="90" r="5" fill="#451a03" />
        </svg>
      </div>
    );
  }

  // Fertility Sprout & Bloom
  return (
    <div className="relative w-full h-full flex items-center justify-center select-none">
      <div className="absolute w-52 h-10 bg-slate-400/25 rounded-full blur-xl bottom-2 translate-y-6" />

      <svg viewBox="0 0 200 200" className="w-52 h-52 drop-shadow-xl overflow-visible">
        <defs>
          <radialGradient id="fertGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#a7f3d0" />
            <stop offset="50%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#059669" />
          </radialGradient>
          <radialGradient id="fertCore" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="70%" stopColor="#ecfdf5" />
            <stop offset="100%" stopColor="#6ee7b7" />
          </radialGradient>
        </defs>

        {/* 3D Sprout Leaves */}
        <path
          d="M 100 155 C 100 110 60 90 45 70 C 40 45 65 30 85 45 C 95 55 100 75 100 95 Z"
          fill="url(#fertGrad)"
          stroke="#047857"
          strokeWidth="3"
        />
        <path
          d="M 100 155 C 100 110 140 90 155 70 C 160 45 135 30 115 45 C 105 55 100 75 100 95 Z"
          fill="url(#fertGrad)"
          stroke="#047857"
          strokeWidth="3"
        />

        {/* Center Pearl Seed of Life */}
        <circle cx="100" cy="115" r="22" fill="url(#fertCore)" stroke="#059669" strokeWidth="2.5" />
        <path
          d="M 100 155 L 100 178"
          stroke="#047857"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

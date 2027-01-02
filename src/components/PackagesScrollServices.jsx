"use client";

import React, { useLayoutEffect, useRef, useState } from 'react';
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
import { scrollToPin, usePinProgress, useMediaQuery, useShortScreen } from '@/lib/pin';
import FitBox from './FitBox';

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

// Fixed milestones along the curve for Package 1, 2, 3, 4
const MILESTONE_FRACTIONS = [0.12, 0.38, 0.64, 0.90];

// The arc, drawn to fit its column: a slimmer one on phones so the numbers stay readable
const ARC = {
  phone: { viewBox: '0 0 56 340', path: 'M 12 16 C 46 90, 46 250, 12 324', dot: 11, active: 14, ring: 18, text: 9, activeText: 10, line: 4 },
  wide: { viewBox: '0 0 260 540', path: 'M 50 35 C 240 120, 240 420, 50 505', dot: 18, active: 25, ring: 32, text: 11, activeText: 14, line: 6 },
};

export default function PackagesScrollServices({ onNavigate }) {
  return useShortScreen() ? <PackagesList onNavigate={onNavigate} /> : <PinnedPackages onNavigate={onNavigate} />;
}

function PackagesHeader() {
  return (
    <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="short:hidden inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/90 text-hospital-azure text-[11px] sm:text-xs font-black tracking-wider sm:tracking-widest uppercase mb-2 whitespace-nowrap">
        <Sparkles className="w-3.5 h-3.5 text-hospital-azure" />
        <span>Value-Assured Care Packages<span className="hidden sm:inline"> • Guided Arc</span></span>
      </div>
      <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-hospital-primary tracking-tight">
        Health packages
      </h2>
    </div>
  );
}

function PackagesList({ onNavigate }) {
  return (
    <section className="py-12 bg-gradient-to-b from-[#fcfdfd] to-[#eff4f9] border-y border-slate-200/80">
      <PackagesHeader />
      <div className="mt-6 px-4 grid grid-cols-2 gap-4">
        {HEALTH_PACKAGES.map((pkg) => (
          <div key={pkg.id} className="rounded-[28px] bg-[#f8f9fa] border border-slate-200/90 p-6">
            <PackageContent pkg={pkg} onNavigate={onNavigate} />
          </div>
        ))}
      </div>
    </section>
  );
}

function PinnedPackages({ onNavigate }) {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const pathRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [arcMeasure, setArcMeasure] = useState(null);
  const numPackages = HEALTH_PACKAGES.length;
  const arc = useMediaQuery('(max-width: 639px)') ? ARC.phone : ARC.wide;

  // Where the numbered stops sit on the arc
  useLayoutEffect(() => {
    const length = pathRef.current.getTotalLength();
    setArcMeasure({ length, points: MILESTONE_FRACTIONS.map((f) => pathRef.current.getPointAtLength(length * f)) });
  }, [arc]);

  usePinProgress(trackRef, stageRef, (p) => setActiveIndex(p < 0.25 ? 0 : p < 0.55 ? 1 : p < 0.85 ? 2 : 3));
  const jumpToPackage = (index) => scrollToPin(trackRef.current, stageRef.current, [0.05, 0.4, 0.7, 0.95][index]);

  const activePkg = HEALTH_PACKAGES[activeIndex];

  // Thick line progress along arc:
  // - If package 1 is reading -> thick until 1 (0.12)
  // - If package 2 is reading -> thick until 2 (0.38)
  // - If package 3 is reading -> thick until 3 (0.64)
  // - If package 4 is reading -> thick until 4 AND fill thick colour after 4 number also to the end of the arc (1.0)!
  const activeFraction =
    activeIndex >= numPackages - 1
      ? 1.0 // 100% - fills through 04 and after 4 number also to the end of the arc!
      : (MILESTONE_FRACTIONS[activeIndex] ?? MILESTONE_FRACTIONS[0]);

  const pathLength = arcMeasure?.length ?? 1000;

  return (
    <section
      ref={trackRef}
      className="relative w-full"
      style={{ height: '320vh' }}
    >
      {/* Pinned Sticky Stage under Navigation */}
      <div
        ref={stageRef}
        className="pin-stage flex flex-col gap-4 sm:gap-6 pt-3 sm:pt-5 overflow-hidden select-none bg-gradient-to-b from-[#fcfdfd] via-[#f7f9fb] to-[#eff4f9] border-y border-slate-200/80"
      >
        
        {/* Soft Ambient Depth Accents */}
        <div className="absolute top-1/3 -left-32 w-80 h-80 text-blue-100/40 glow pointer-events-none" />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 text-rose-100/30 glow pointer-events-none" />

        <PackagesHeader />

        <FitBox>
        <div className="relative w-full max-w-[calc(80rem*var(--fit,1))] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main 3-Column Visual Stage Card - Moved down with generous gap */}
          <div className="relative w-full h-[480px] sm:h-[500px] md:h-[520px] flex items-center justify-between gap-2 sm:gap-6 xl:gap-8 rounded-[28px] sm:rounded-[36px] bg-[#f8f9fa] border border-slate-200/90 p-4 sm:p-8 md:p-10 shadow-[0_22px_55px_-12px_rgba(15,23,42,0.08)]">
            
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
            <div className="relative w-[56px] sm:w-[190px] xl:w-[260px] h-[340px] sm:h-[420px] md:h-[460px] shrink-0 flex items-center justify-center select-none">
              
              <svg
                viewBox={arc.viewBox}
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
                  d={arc.path}
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                {/* 2. Thick Active Line (Brand Navy: #16283d) */}
                {/* Dynamically fills along the arc exactly up to the reading package circle! */}
                <path
                  d={arc.path}
                  fill="none"
                  stroke="#16283d"
                  strokeWidth={arc.line}
                  strokeLinecap="round"
                  strokeDasharray={pathLength}
                  strokeDashoffset={pathLength * (1 - activeFraction)}
                  style={{
                    transition: 'stroke-dashoffset 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />

                {/* 3. Numbered Milestone Circles along the Arc */}
                {arcMeasure && HEALTH_PACKAGES.map((pkg, index) => {
                  const pt = arcMeasure.points[index];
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
                          r={arc.ring}
                          fill="rgba(37, 99, 235, 0.16)"
                          className="animate-pulse"
                        />
                      )}

                      {/* Milestone Circle Body: ONLY active circle is solid filled (#16283d), inactive circles are white with crisp border like Framer */}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isActive ? arc.active : arc.dot}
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
                        fontSize={isActive ? arc.activeText : arc.text}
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
            <div className="flex-1 max-w-xl px-1 sm:px-4 xl:px-6 pt-10 lg:pt-0 z-20 flex flex-col justify-center min-w-0">
              
              <PackageContent key={activePkg.id} pkg={activePkg} onNavigate={onNavigate} />
            </div>

            {/* =============================================================
                3. RIGHT SIDE: 3D CLAYMORPHIC MEDICAL ILLUSTRATION
                Floating with soft ambient shadow
                ============================================================= */}
            <div className="hidden lg:flex w-[230px] xl:w-[320px] h-full items-center justify-center shrink-0 relative z-20">
              <div
                key={`illustration-${activePkg.id}`}
                className="relative w-56 h-56 xl:w-72 xl:h-72 flex items-center justify-center animate-fadeIn"
              >
                <Package3DIllustration type={activePkg.illustration} />
              </div>
            </div>

          </div>

        </div>
        </FitBox>

      </div>
    </section>
  );
}

function PackageContent({ pkg, onNavigate }) {
  return (
    <div className="animate-fadeIn">
              {/* Phase / Package Tag */}
              <div className="flex items-center gap-2 mb-1.5 sm:mb-3">
                <span className="text-[11px] sm:text-xs font-black font-sans tracking-widest text-hospital-azure uppercase whitespace-nowrap">
                  {pkg.phaseTag}
                </span>
                <span className="hidden sm:block shrink-0 w-1.5 h-1.5 rounded-full bg-hospital-azure" />
                <span className="text-[11px] sm:text-xs font-bold font-sans text-slate-500 hidden sm:block truncate">
                  {pkg.subtitle}
                </span>
              </div>

              {/* Main Headline: Strict Brand Font (font-sans font-black) */}
              <h3
                className="text-xl sm:text-3xl md:text-4xl lg:text-3xl xl:text-[44px] font-black text-hospital-primary tracking-tight leading-tight mb-2 sm:mb-3 font-sans"
              >
                {pkg.title}
              </h3>

              {/* Description Paragraph */}
              <p
                className="text-slate-600 text-xs sm:text-sm md:text-base lg:text-sm xl:text-base leading-relaxed mb-3 sm:mb-5 max-w-lg font-sans line-clamp-5 sm:line-clamp-none"
              >
                {pkg.desc}
              </p>

              {/* Pill Badges (Frontend, Backend style in user's font) */}
              <div
                className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-4 sm:mb-8"
              >
                {pkg.tags.map((tag, i) => (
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
                  onClick={() => onNavigate?.(pkg.path)}
                  className="group inline-flex items-center gap-2 px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-full bg-hospital-primary hover:bg-hospital-azure text-white font-black text-[11px] sm:text-xs uppercase tracking-wider whitespace-nowrap shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer font-sans"
                >
                  <span>Explore <span className="hidden sm:inline">Package </span>Inclusions</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

    </div>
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

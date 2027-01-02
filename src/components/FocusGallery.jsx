"use client";

import React, { useRef, useState } from 'react';
import {
  Award,
  Sparkles,
  CheckCircle2,
  Heart,
  ShieldCheck,
  CreditCard,
  ChevronUp,
  ChevronDown,
  ArrowRight,
  Check
} from 'lucide-react';
import PluckedText from './PluckedText';
import { cn } from '@/lib/utils';
import { clamp, scrollToPin, usePinProgress, useShortScreen } from '@/lib/pin';
import FitBox from './FitBox';

export const FOCUS_ITEMS = [
  {
    id: 'expert-specialists',
    num: '01',
    title: 'Expert Specialists',
    subtitle: 'Senior Clinical Leadership',
    desc: 'Senior obstetricians, fetal medicine experts, and neonatologists with decades of trusted clinical practice at premier tertiary institutions.',
    highlight: '19+ Years Trusted Practice',
    icon: Award,
    badgeText: 'Clinical Excellence',
    theme: {
      accentText: 'text-emerald-700',
      accentBg: 'bg-emerald-600',
      badgeBg: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      cardGradient: 'from-white via-[#f0fbf7] to-[#e1f7ee]',
      cardBorder: 'border-emerald-300 hover:border-emerald-400',
      glow: 'rgba(5, 150, 105, 0.22)',
      cardBanner: 'bg-gradient-to-br from-emerald-500 via-teal-600 to-emerald-700 text-white shadow-emerald-500/25',
      ringColor: 'ring-2 ring-emerald-400/50',
    },
    stats: [
      { label: 'Specialists', val: '12+ Full-Time' },
      { label: 'Patient Trust', val: '99.4%' },
    ],
  },
  {
    id: 'advanced-technology',
    num: '02',
    title: 'Advanced Technology',
    subtitle: 'Level-III Tertiary Infrastructure',
    desc: 'Equipped with 24/7 Level-III NICU, 4D high-definition ultrasound, modular laminar flow OTs, and continuous telemetry fetal monitoring.',
    highlight: 'Level-III NICU & 4D Sono',
    icon: Sparkles,
    badgeText: 'Tertiary Care',
    theme: {
      accentText: 'text-hospital-azure',
      accentBg: 'bg-hospital-azure',
      badgeBg: 'bg-blue-100 text-hospital-azure border-blue-300',
      cardGradient: 'from-white via-[#f0f8ff] to-[#e4f1fe]',
      cardBorder: 'border-blue-300 hover:border-blue-400',
      glow: 'rgba(2, 132, 199, 0.24)',
      cardBanner: 'bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-700 text-white shadow-blue-500/25',
      ringColor: 'ring-2 ring-blue-400/50',
    },
    stats: [
      { label: 'NICU Level', val: '24/7 Level-III' },
      { label: 'Imaging', val: 'HD 4D Ultrasound' },
    ],
  },
  {
    id: 'evidence-based-care',
    num: '03',
    title: 'Evidence-based Care',
    subtitle: 'International Clinical Protocols',
    desc: 'Strict adherence to WHO and IAP clinical guidelines that prioritize physiological normal birth, maternal safety, and minimal surgical interventions.',
    highlight: 'Normal Birth First Protocol',
    icon: CheckCircle2,
    badgeText: 'WHO & IAP Standards',
    theme: {
      accentText: 'text-indigo-700',
      accentBg: 'bg-indigo-600',
      badgeBg: 'bg-indigo-100 text-indigo-800 border-indigo-300',
      cardGradient: 'from-white via-[#f4f2ff] to-[#eae6fe]',
      cardBorder: 'border-indigo-300 hover:border-indigo-400',
      glow: 'rgba(79, 70, 229, 0.22)',
      cardBanner: 'bg-gradient-to-br from-indigo-500 via-violet-600 to-indigo-800 text-white shadow-indigo-500/25',
      ringColor: 'ring-2 ring-indigo-400/50',
    },
    stats: [
      { label: 'Protocol', val: 'International' },
      { label: 'Safety Record', val: 'Zero Negligence' },
    ],
  },
  {
    id: 'compassionate-nursing',
    num: '04',
    title: 'Compassionate Nursing',
    subtitle: '24/7 Bedside Maternal Support',
    desc: 'Dedicated bedside nursing, certified lactation counseling, personalized postpartum care, and empathetic emotional support for every mother and newborn.',
    highlight: 'Certified Lactation Counselors',
    icon: Heart,
    badgeText: 'Bedside Care',
    theme: {
      accentText: 'text-hospital-rose',
      accentBg: 'bg-hospital-rose',
      badgeBg: 'bg-rose-100 text-hospital-rose border-rose-300',
      cardGradient: 'from-white via-[#fff2f4] to-[#fde5e8]',
      cardBorder: 'border-rose-300 hover:border-rose-400',
      glow: 'rgba(225, 29, 72, 0.22)',
      cardBanner: 'bg-gradient-to-br from-rose-500 via-pink-600 to-rose-700 text-white shadow-rose-500/25',
      ringColor: 'ring-2 ring-rose-400/50',
    },
    stats: [
      { label: 'LDR Ratio', val: '1:1 Bedside' },
      { label: 'Availability', val: '24/7 Continuous' },
    ],
  },
  {
    id: 'safe-hygienic-environment',
    num: '05',
    title: 'Safe & Hygienic',
    subtitle: 'Zero-Infection Sterility',
    desc: 'Stringent zero-infection protocols, hospital-wide positive-pressure HEPA filtration, and continuously sanitized private birthing suites.',
    highlight: 'Positive-Pressure HEPA Air',
    icon: ShieldCheck,
    badgeText: 'Sterility First',
    theme: {
      accentText: 'text-teal-700',
      accentBg: 'bg-teal-600',
      badgeBg: 'bg-teal-100 text-teal-800 border-teal-300',
      cardGradient: 'from-white via-[#f0faf9] to-[#dcf5f3]',
      cardBorder: 'border-teal-300 hover:border-teal-400',
      glow: 'rgba(13, 148, 136, 0.22)',
      cardBanner: 'bg-gradient-to-br from-teal-500 via-emerald-600 to-teal-800 text-white shadow-teal-500/25',
      ringColor: 'ring-2 ring-teal-400/50',
    },
    stats: [
      { label: 'Air Purity', val: 'HEPA 99.97%' },
      { label: 'Infection Rate', val: 'Zero Tolerance' },
    ],
  },
  {
    id: 'affordable-transparent',
    num: '06',
    title: 'Affordable & Transparent',
    subtitle: '100% Cashless & Upfront Pricing',
    desc: 'Upfront transparent package pricing with absolutely no hidden charges, plus seamless cashless insurance/TPA desk for worry-free care.',
    highlight: 'Zero Hidden Charges',
    icon: CreditCard,
    badgeText: 'Transparent Fees',
    theme: {
      accentText: 'text-amber-700',
      accentBg: 'bg-amber-600',
      badgeBg: 'bg-amber-100 text-amber-800 border-amber-300',
      cardGradient: 'from-white via-[#fffdf0] to-[#fef6d8]',
      cardBorder: 'border-amber-300 hover:border-amber-400',
      glow: 'rgba(217, 119, 6, 0.22)',
      cardBanner: 'bg-gradient-to-br from-amber-500 via-amber-600 to-orange-600 text-white shadow-amber-500/25',
      ringColor: 'ring-2 ring-amber-400/50',
    },
    stats: [
      { label: 'Packages', val: 'Fixed & All-Inclusive' },
      { label: 'TPA Desk', val: '100% Cashless' },
    ],
  },
];

const CARD_HEIGHT = 240;
const STEP = CARD_HEIGHT + 24;
const REEL_HEIGHT = 480;

export default function FocusGallery({ onNavigate }) {
  return useShortScreen() ? <FocusList /> : <PinnedFocus onNavigate={onNavigate} />;
}

function FocusHeader() {
  return (
    <div className="w-full max-w-3xl mx-auto text-center px-4">
      <div className="short:hidden inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-black tracking-widest uppercase mb-1 sm:mb-2">
        <ShieldCheck className="w-3.5 h-3.5" />
        <span>The ABC Distinction</span>
      </div>
      <div className="w-full flex justify-center">
        <PluckedText
          text="Why choose ABC?"
          as="h2"
          className="justify-center mx-auto"
          stageClassName="text-[1.7rem] sm:text-4xl lg:text-5xl font-black text-hospital-primary tracking-tight px-1 py-1"
          stringColor="text-hospital-azure/60"
          tension={1}
          strum={true}
        />
      </div>
      <p className="short:hidden text-slate-500 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto mt-1">
        Setting the regional standard for clinical safety, compassionate bedside nursing, and transparent healthcare.
      </p>
    </div>
  );
}

const focusCardClass = (theme) =>
  cn('rounded-[24px] sm:rounded-[28px] p-5 sm:p-7 border relative overflow-hidden flex flex-col justify-between bg-gradient-to-br', theme.cardGradient, theme.cardBorder);

function FocusList() {
  return (
    <div className="py-12">
      <FocusHeader />
      <div className="mt-6 px-4 grid grid-cols-2 gap-4">
        {FOCUS_ITEMS.map((item) => (
          <div key={item.id} className={focusCardClass(item.theme)}>
            <FocusCardContent item={item} />
          </div>
        ))}
      </div>
    </div>
  );
}

function PinnedFocus({ onNavigate }) {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const reelRef = useRef(null);
  const cardRefs = useRef([]);
  const totalItems = FOCUS_ITEMS.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const currentItem = FOCUS_ITEMS[activeIndex];

  // Moves the reel straight on the elements; React only renders when the active card changes
  usePinProgress(trackRef, stageRef, (p) => {
    const position = p * (totalItems - 1);
    setActiveIndex(Math.round(position));
    reelRef.current.style.transform = `translate3d(0, ${((REEL_HEIGHT - CARD_HEIGHT) / 2 - position * STEP).toFixed(1)}px, 0)`;
    cardRefs.current.forEach((card, i) => {
      const focus = 1 - Math.min(Math.abs(i - position), 1.2) / 1.2;
      card.style.transform = `scale(${(0.88 + focus * 0.14).toFixed(4)})`;
      card.style.opacity = (0.6 + focus * 0.4).toFixed(3);
    });
  });

  const jumpToIndex = (index) => scrollToPin(trackRef.current, stageRef.current, index / (totalItems - 1));
  const goNext = () => jumpToIndex(Math.min(activeIndex + 1, totalItems - 1));
  const goPrev = () => jumpToIndex(Math.max(activeIndex - 1, 0));

  return (
    <div
      ref={trackRef}
      className="relative w-full"
      style={{ height: '210vh' }}
    >
      <div ref={stageRef} className="pin-stage flex flex-col gap-2 sm:gap-4 pt-3 sm:pt-6 select-none">
        <FocusHeader />

        <FitBox>
        <div className="w-full max-w-[calc(80rem*var(--fit,1))] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            
            {/* ---------------------------------------------------------
                LEFT SIDE: Active Card Title, Index & Tagline (Syncs with card)
                --------------------------------------------------------- */}
            <div className="hidden lg:flex lg:col-span-3 flex-col justify-center items-end text-right pr-2">
              <div key={currentItem.id} className="animate-fadeIn w-full flex flex-col items-end">
                
                {/* Large Distinct Numeral */}
                <span className="text-5xl lg:text-6xl font-black text-hospital-azure tracking-tighter block mb-2">
                  {currentItem.num}
                </span>

                {/* Badge */}
                <span className={cn('inline-block text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full border mb-2.5 shadow-2xs', currentItem.theme.badgeBg)}>
                  {currentItem.badgeText}
                </span>

                {/* Main Title */}
                <h3 className="text-2xl lg:text-3xl font-black text-hospital-primary tracking-tight leading-snug">
                  {currentItem.title}
                </h3>

                {/* Subtitle / Tagline */}
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1.5">
                  {currentItem.subtitle}
                </p>

              </div>
            </div>

            {/* ---------------------------------------------------------
                CENTER: Vertical Cards Reel (Sharp, Visible, WITHOUT BLUR)
                --------------------------------------------------------- */}
            <div className="lg:col-span-6 flex justify-center items-center relative">
              
              {/* Vertical Reel Viewport with feathered top/bottom gradient mask */}
              <div
                className="relative w-full max-w-[460px] h-[480px] overflow-hidden"
                style={{
                  maskImage: 'linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)',
                }}
              >
                {/* Absolute Top-Aligned Moving Track */}
                <div
                  ref={reelRef}
                  className="absolute left-0 right-0 top-0 flex flex-col items-center will-change-transform"
                  style={{ gap: `${STEP - CARD_HEIGHT}px` }}
                >
                  {FOCUS_ITEMS.map((item, index) => {
                    const isFocused = index === activeIndex;

                    return (
                      <div
                        key={item.id}
                        ref={(el) => (cardRefs.current[index] = el)}
                        onClick={() => jumpToIndex(index)}
                        style={{
                          height: `${CARD_HEIGHT}px`,
                          willChange: 'transform, opacity',
                          zIndex: isFocused ? 20 : 10,
                          boxShadow: isFocused
                            ? `0 24px 55px -12px ${item.theme.glow}, 0 10px 25px -5px rgba(15,23,42,0.08)`
                            : '0 8px 24px -6px rgba(15,23,42,0.06)',
                        }}
                        className={cn(
                          'w-[95%] max-w-[440px] shrink-0 cursor-pointer transition-shadow duration-200',
                          focusCardClass(item.theme),
                          isFocused && item.theme.ringColor
                        )}
                      >
                        <FocusCardContent item={item} />
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* ---------------------------------------------------------
                RIGHT SIDE: Small Descriptive Text about the Card (Syncs with card)
                --------------------------------------------------------- */}
            <div className="hidden lg:flex lg:col-span-3 flex-col justify-center items-start text-left pl-2">
              <div key={`desc-${currentItem.id}`} className="animate-fadeIn w-full space-y-3.5">
                
                <span className="text-[11px] font-black uppercase tracking-widest text-slate-400 block">
                  Clinical Distinction Details
                </span>

                {/* Narrative Paragraph */}
                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed bg-white/95 p-4 rounded-2xl border border-slate-200/90 shadow-2xs">
                  {currentItem.desc}
                </p>

                {/* Key Bullet Highlights */}
                <div className="space-y-2 text-xs font-bold text-slate-700">
                  <div className="flex items-center gap-2">
                    <Check className={cn('w-4 h-4 shrink-0', currentItem.theme.accentText)} />
                    <span>{currentItem.highlight}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className={cn('w-4 h-4 shrink-0', currentItem.theme.accentText)} />
                    <span>Continuous Consultant Oversight</span>
                  </div>
                </div>

                {/* Explore Button */}
                <button
                  onClick={() => onNavigate?.('/about')}
                  className={cn(
                    'w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider text-white shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer',
                    currentItem.theme.accentBg
                  )}
                >
                  <span>Explore Distinction</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

              </div>
            </div>

          </div>

        </div>
        </FitBox>

        {/* =============================================================
            3. BOTTOM INTERACTIVE STEPPER & CONTROLS
            ============================================================= */}
        <div className="w-full max-w-md mx-auto flex items-center justify-between gap-3 px-4">
          
          {/* Stepper Dots */}
          <div className="[@media(max-width:359px)]:hidden flex items-center gap-2">
            {FOCUS_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => jumpToIndex(idx)}
                aria-label={`Show ${item.title}`}
                className={cn(
                  'relative transition-all duration-300 rounded-full cursor-pointer before:absolute before:-inset-x-1 before:-inset-y-4',
                  activeIndex === idx
                    ? 'w-7 h-2 bg-hospital-azure'
                    : 'w-2 h-2 bg-slate-300 hover:bg-slate-400'
                )}
              />
            ))}
          </div>

          {/* Micro Status Text */}
          <button
            onClick={() => onNavigate?.('/about')}
            className={cn('lg:hidden inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-[11px] font-black uppercase tracking-wider whitespace-nowrap text-white', currentItem.theme.accentBg)}
          >
            Explore <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <span className="hidden lg:inline text-[11px] font-bold text-slate-500 uppercase tracking-widest whitespace-nowrap">
            {activeIndex + 1} of {totalItems} • Scroll to navigate
          </span>

          {/* Up / Down Arrow Buttons */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={goPrev}
              aria-label="Previous"
              disabled={activeIndex === 0}
              className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center shadow-2xs cursor-pointer transition-colors"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
            <button
              onClick={goNext}
              aria-label="Next"
              disabled={activeIndex === totalItems - 1}
              className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center shadow-2xs cursor-pointer transition-colors"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
function FocusCardContent({ item }) {
  const Icon = item.icon;
  const { theme } = item;

  return (
    <>
                        {/* Top Banner Row: Icon + Badge + Big Number */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                            <div className={cn('w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-md shrink-0', theme.cardBanner)}>
                              <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                            </div>
                            <span className={cn('inline-block text-[10px] sm:text-[11px] font-black uppercase tracking-wider px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full border shadow-2xs truncate', theme.badgeBg)}>
                              {item.highlight}
                            </span>
                          </div>

                          <span className="text-2xl sm:text-4xl font-black text-slate-800/80 tracking-tighter shrink-0 ml-2">
                            {item.num}
                          </span>
                        </div>

                        {/* Center Card Title & Summary */}
                        <div className="my-auto py-2">
                          <h4 className="text-lg sm:text-2xl font-black text-hospital-primary tracking-tight leading-tight mb-1 sm:mb-1.5">
                            {item.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed line-clamp-4 lg:line-clamp-2">
                            {item.desc}
                          </p>
                        </div>

                        {/* Bottom Stats Pills */}
                        <div className="flex items-center justify-between gap-2 pt-2.5 sm:pt-3 border-t border-slate-200/70 text-[11px] sm:text-xs font-bold text-slate-700 bg-white/60 -mx-5 -mb-5 sm:-mx-7 sm:-mb-7 px-5 sm:px-7 py-2.5 sm:py-3 rounded-b-[24px] sm:rounded-b-[28px]">
                          {item.stats.map((s, sIdx) => (
                            <div key={sIdx} className="flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-hospital-azure" />
                              <span className="text-slate-500 font-semibold">{s.label}:</span>
                              <span className="font-black text-slate-900">{s.val}</span>
                            </div>
                          ))}
                        </div>
    </>
  );
}

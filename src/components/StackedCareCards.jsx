"use client";

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Heart, Baby, Activity, CheckCircle2, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export const CARE_PATHWAYS = [
  {
    id: 'pregnancy-birth',
    number: '01',
    badge: 'Path 01',
    title: 'Pregnancy & Birth',
    tagline: 'Comprehensive Maternity & Neonatal Continuum',
    subtitle: 'Personalised care for a healthy pregnancy and safe delivery with our expert obstetric team.',
    icon: Heart,
    theme: {
      accent: 'text-hospital-azure',
      bgGradient: 'from-white via-[#f0f8ff] to-[#e4f1fe]',
      border: 'border-2 border-blue-200/90 hover:border-blue-400',
      shadow: 'shadow-[0_22px_65px_-12px_rgba(2,132,199,0.22),0_10px_25px_-5px_rgba(15,23,42,0.06)]',
      iconBox: 'bg-gradient-to-br from-sky-400 to-hospital-azure shadow-blue-500/25',
      badge: 'bg-blue-50 text-hospital-azure border-blue-200/90',
      pillActive: 'bg-hospital-azure text-white border-hospital-azure shadow-md shadow-blue-500/20',
      pillInactive: 'bg-white text-slate-600 border-slate-200 hover:border-blue-300',
      ctaBtn: 'bg-blue-50 group-hover:bg-hospital-azure text-hospital-azure group-hover:text-white',
      checkColor: 'text-hospital-azure',
      glow: 'bg-blue-400/20',
      rotation: -5,
    },
    features: [
      'LDR Birthing Suites & Hydrotherapy',
      'High-Risk Fetal Medicine Monitoring',
      '24/7 Dedicated In-House Obstetricians',
      'Painless Delivery & Lamaze Guidance',
    ],
  },
  {
    id: 'baby-child',
    number: '02',
    badge: 'Path 02',
    title: 'Baby & Child',
    tagline: 'Tertiary Neonatal & Pediatric Excellence',
    subtitle: "Comprehensive care for your child's healthy growth, from intensive care to developmental milestones.",
    icon: Baby,
    theme: {
      accent: 'text-amber-600',
      bgGradient: 'from-white via-[#fffdf2] to-[#fef6dc]',
      border: 'border-2 border-amber-200/90 hover:border-amber-400',
      shadow: 'shadow-[0_22px_65px_-12px_rgba(217,119,6,0.22),0_10px_25px_-5px_rgba(15,23,42,0.06)]',
      iconBox: 'bg-gradient-to-br from-amber-400 to-amber-600 shadow-amber-500/25',
      badge: 'bg-amber-50 text-amber-700 border-amber-200/90',
      pillActive: 'bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-500/20',
      pillInactive: 'bg-white text-slate-600 border-slate-200 hover:border-amber-300',
      ctaBtn: 'bg-amber-50 group-hover:bg-amber-500 text-amber-600 group-hover:text-white',
      checkColor: 'text-amber-500',
      glow: 'bg-amber-400/20',
      rotation: 4.5,
    },
    features: [
      '24/7 Level-III Tertiary NICU & PICU',
      'IAP Vaccination & Milestones Clinic',
      'Specialized Neonatal Surgery Desk',
      'Pediatric Emergency Care 24/7',
    ],
  },
  {
    id: 'womens-health',
    number: '03',
    badge: 'Path 03',
    title: "Women's Health",
    tagline: 'Life-Stage Gynecology & Wellness',
    subtitle: "Complete care for every stage of a woman's life, from adolescent health to fertility and menopause.",
    icon: Activity,
    theme: {
      accent: 'text-hospital-rose',
      bgGradient: 'from-white via-[#fff5f6] to-[#fde8eb]',
      border: 'border-2 border-rose-200/90 hover:border-rose-400',
      shadow: 'shadow-[0_22px_65px_-12px_rgba(225,29,72,0.22),0_10px_25px_-5px_rgba(15,23,42,0.06)]',
      iconBox: 'bg-gradient-to-br from-rose-400 to-rose-600 shadow-rose-500/25',
      badge: 'bg-rose-50 text-hospital-rose border-rose-200/90',
      pillActive: 'bg-hospital-rose text-white border-hospital-rose shadow-md shadow-rose-500/20',
      pillInactive: 'bg-white text-slate-600 border-slate-200 hover:border-rose-300',
      ctaBtn: 'bg-rose-50 group-hover:bg-hospital-rose text-hospital-rose group-hover:text-white',
      checkColor: 'text-hospital-rose',
      glow: 'bg-rose-400/20',
      rotation: -1.5,
    },
    features: [
      'Minimally Invasive Gynae Laparoscopy',
      'Cosmetic Gynaecology & Fertility Care',
      'PCOS & Hormonal Wellness Clinics',
      'Preventive Well-Woman Screenings',
    ],
  },
];

function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

function easeOutCubic(x) {
  return 1 - Math.pow(1 - x, 3);
}

export default function StackedCareCards({ onNavigate }) {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const card0Ref = useRef(null);
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);

  // Dedicated inner content refs to fade out when covered (ABSOLUTELY ZERO TEXT BLEED)
  const content0Ref = useRef(null);
  const content1Ref = useRef(null);
  const content2Ref = useRef(null);

  const [activeTab, setActiveTab] = useState(0);

  // Jump smoothly to specific card phase on tab click
  const jumpToCard = useCallback((index) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY;
    const scrollableDist = rect.height - window.innerHeight;
    const stickyOffset = window.innerWidth >= 640 ? 96 : 80;

    // Targets: Card 0 -> 0.05, Card 1 -> 0.50, Card 2 -> 0.95
    const targetProgress = index === 0 ? 0.05 : index === 1 ? 0.50 : 0.95;
    const targetY = trackTop - stickyOffset + targetProgress * scrollableDist;

    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: 'smooth',
    });
  }, []);

  useEffect(() => {
    let animId;
    let isIntersecting = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isIntersecting = entry.isIntersecting;
      },
      { threshold: 0.01, rootMargin: '250px 0px 250px 0px' }
    );

    if (trackRef.current) {
      observer.observe(trackRef.current);
    }

    // Direct GPU transform update loop: calibrated deliberate pacing & zero text overlap
    const updateTransforms = () => {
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

      // Pacing tabs: 0 (Path 01) -> 1 (Path 02) -> 2 (Path 03)
      const newActive = p < 0.35 ? 0 : p < 0.72 ? 1 : 2;
      setActiveTab((prev) => (prev !== newActive ? newActive : prev));

      const isMobile = window.innerWidth < 640;
      const rotMult = isMobile ? 0.25 : 1.0;

      // -----------------------------------------------------------------
      // STAGE 1: CARD 0 (PREGNANCY & BIRTH) - Base Resting Card
      // -----------------------------------------------------------------
      const t1 = clamp((p - 0.18) / 0.30, 0, 1);
      const t2 = clamp((p - 0.54) / 0.30, 0, 1);
      const scale0 = 1 - t1 * 0.04 - t2 * 0.04;
      const y0 = -t1 * 12 - t2 * 8;

      if (card0Ref.current) {
        card0Ref.current.style.transform = `translate3d(0, ${y0}px, 0) rotate(${(-5 * rotMult).toFixed(2)}deg) scale(${scale0})`;
        card0Ref.current.style.opacity = '1';
      }

      // Hide Card 0's inner text when Card 1 covers it (Zero text overlap)
      if (content0Ref.current) {
        const op0 = clamp(1 - t1 * 2.0, 0, 1);
        content0Ref.current.style.opacity = op0.toFixed(3);
        content0Ref.current.style.visibility = op0 <= 0.02 ? 'hidden' : 'visible';
        content0Ref.current.style.pointerEvents = op0 < 0.8 ? 'none' : 'auto';
      }

      // -----------------------------------------------------------------
      // STAGE 2: CARD 1 (BABY & CHILD) - Glides in on First Scroll
      // -----------------------------------------------------------------
      if (card1Ref.current) {
        if (p < 0.16) {
          card1Ref.current.style.visibility = 'hidden';
          card1Ref.current.style.transform = `translate3d(0, 560px, 0) rotate(${(11 * rotMult).toFixed(2)}deg)`;
          card1Ref.current.style.opacity = '0';
        } else {
          card1Ref.current.style.visibility = 'visible';
          const e1 = easeOutCubic(t1);
          const y1 = (1 - e1) * 560;
          const rot1 = (11 - e1 * (11 - 4.5)) * rotMult;
          const scale1 = 1 - t2 * 0.04;
          const y1_final = y1 - t2 * 8;

          card1Ref.current.style.transform = `translate3d(0, ${y1_final}px, 0) rotate(${rot1.toFixed(2)}deg) scale(${scale1})`;
          card1Ref.current.style.opacity = '1';
        }
      }

      // Hide Card 1's inner text when Card 2 covers it
      if (content1Ref.current) {
        const op1 = clamp(1 - t2 * 2.0, 0, 1);
        content1Ref.current.style.opacity = op1.toFixed(3);
        content1Ref.current.style.visibility = op1 <= 0.02 ? 'hidden' : 'visible';
        content1Ref.current.style.pointerEvents = op1 < 0.8 ? 'none' : 'auto';
      }

      // -----------------------------------------------------------------
      // STAGE 3: CARD 2 (WOMEN'S HEALTH) - Glides in on Next Scroll
      // -----------------------------------------------------------------
      if (card2Ref.current) {
        if (p < 0.52) {
          card2Ref.current.style.visibility = 'hidden';
          card2Ref.current.style.transform = `translate3d(0, 560px, 0) rotate(${(-9 * rotMult).toFixed(2)}deg)`;
          card2Ref.current.style.opacity = '0';
        } else {
          card2Ref.current.style.visibility = 'visible';
          const e2 = easeOutCubic(t2);
          const y2 = (1 - e2) * 560;
          const rot2 = (-9 - e2 * (-9 - (-1.5))) * rotMult;

          card2Ref.current.style.transform = `translate3d(0, ${y2}px, 0) rotate(${rot2.toFixed(2)}deg) scale(1)`;
          card2Ref.current.style.opacity = '1';
        }
      }

      if (content2Ref.current) {
        content2Ref.current.style.opacity = '1';
        content2Ref.current.style.visibility = 'visible';
      }
    };

    const handleScroll = () => {
      cancelAnimationFrame(animId);
      animId = requestAnimationFrame(updateTransforms);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    updateTransforms();

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const cardRefList = [card0Ref, card1Ref, card2Ref];
  const contentRefList = [content0Ref, content1Ref, content2Ref];

  return (
    <div
      id="care-options"
      ref={trackRef}
      className="relative w-full"
      style={{ height: '260vh' }}
    >
      {/* Pinned Viewport Stage */}
      <div
        ref={stageRef}
        className="sticky top-20 sm:top-24 h-[calc(100vh-80px)] sm:h-[calc(100vh-96px)] flex flex-col justify-start items-center pt-2 sm:pt-4 pb-8 overflow-visible select-none"
      >
        
        {/* Top Controls: Interactive Pathway Tabs ONLY */}
        <div className="w-full max-w-4xl flex items-center justify-center mb-6 sm:mb-8 z-40">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {CARE_PATHWAYS.map((pathway, idx) => {
              const isCurrent = activeTab === idx;
              return (
                <button
                  key={pathway.id}
                  onClick={() => jumpToCard(idx)}
                  className={cn(
                    'group inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 border cursor-pointer bg-white shadow-xs',
                    isCurrent
                      ? pathway.theme.pillActive
                      : pathway.theme.pillInactive
                  )}
                >
                  <span
                    className={cn(
                      'w-2 h-2 rounded-full transition-transform',
                      isCurrent ? 'bg-white scale-125 animate-pulse' : 'bg-slate-400 group-hover:scale-125'
                    )}
                  />
                  <span>{pathway.badge}: {pathway.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Central Card Deck Stage: 100% Solid Opaque Cards (No text bleeding) */}
        <div className="relative w-full max-w-2xl sm:max-w-3xl h-[410px] sm:h-[430px] my-auto flex items-center justify-center overflow-visible">
          {CARE_PATHWAYS.map((pathway, index) => {
            const Icon = pathway.icon;
            const { theme } = pathway;
            const isTopCard = activeTab === index;
            const zIndex = 10 + index * 10;

            return (
              <div
                key={pathway.id}
                ref={cardRefList[index]}
                onClick={() => onNavigate?.('/centres')}
                style={{
                  zIndex,
                  willChange: 'transform',
                  transformOrigin: 'center center',
                  transition: 'box-shadow 0.3s ease',
                  backgroundColor: '#ffffff',
                  opacity: 1,
                  isolation: 'isolate',
                }}
                className={cn(
                  'absolute inset-0 m-auto w-[94%] sm:w-full h-full rounded-[24px] sm:rounded-[36px] p-4 sm:p-8 md:p-9 cursor-pointer group',
                  'bg-white border-2 shadow-[0_24px_65px_-12px_rgba(15,23,42,0.18)]',
                  theme.border,
                  isTopCard ? 'ring-2 ring-black/5' : ''
                )}
              >
                {/* Solid Background Base Layer */}
                <div className="absolute inset-0 rounded-[22px] sm:rounded-[34px] bg-white -z-10" />

                {/* Subtle Inner Gradient Wash Layer */}
                <div
                  className={cn(
                    'absolute inset-0 rounded-[22px] sm:rounded-[34px] bg-gradient-to-br opacity-50 pointer-events-none -z-10',
                    theme.bgGradient
                  )}
                />

                {/* Big Watermark Number */}
                <span className="absolute top-3 right-4 sm:top-5 sm:right-8 text-4xl sm:text-6xl md:text-7xl font-black text-slate-200/60 pointer-events-none select-none tracking-tighter">
                  {pathway.number}
                </span>

                {/* Card Content Layout - Faded & Hidden when covered to guarantee ZERO TEXT OVERLAP */}
                <div
                  ref={contentRefList[index]}
                  className="relative z-10 h-full flex flex-col justify-between transition-opacity duration-200"
                >
                  
                  {/* Top Bar: Icon + Badge + Tagline */}
                  <div>
                    <div className="flex items-center gap-2.5 sm:gap-3 mb-2.5 sm:mb-3.5">
                      <div
                        className={cn(
                          'w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl text-white flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105 shrink-0',
                          theme.iconBox
                        )}
                      >
                        <Icon className="w-5 h-5 sm:w-7 sm:h-7" />
                      </div>
                      <div>
                        <span
                          className={cn(
                            'inline-block text-[9px] sm:text-xs font-black uppercase tracking-wider px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full border shadow-2xs',
                            theme.badge
                          )}
                        >
                          {pathway.badge}
                        </span>
                        <div className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                          {pathway.tagline}
                        </div>
                      </div>
                    </div>

                    {/* Title & Subtitle */}
                    <h3
                      className={cn(
                        'text-xl sm:text-3xl font-black text-hospital-primary tracking-tight mb-1 sm:mb-2 transition-colors',
                        `group-hover:${theme.accent}`
                      )}
                    >
                      {pathway.title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm sm:leading-relaxed max-w-xl line-clamp-2 sm:line-clamp-none">
                      {pathway.subtitle}
                    </p>
                  </div>

                  {/* Middle: Clinical Highlights Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2.5 my-2 sm:my-3 bg-slate-50/90 rounded-2xl p-2.5 sm:p-4 border border-slate-200/80">
                    {pathway.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-700">
                        <CheckCircle2
                          className={cn('w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0', theme.checkColor)}
                        />
                        <span className="truncate">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Bottom Action Footer */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-200/60">
                    <span
                      className={cn(
                        'text-xs sm:text-sm font-black uppercase tracking-wider transition-all duration-300 group-hover:underline',
                        theme.accent
                      )}
                    >
                      Explore Care Pathway
                    </span>
                    <span
                      className={cn(
                        'w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shadow-xs transition-all duration-300 group-hover:translate-x-1.5',
                        theme.ctaBtn
                      )}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  BookOpen,
  ArrowRight,
  Clock,
  CheckCircle2,
  Users,
  ChevronUp,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const HEALTH_ARTICLES = [
  {
    id: 'nutrition-pregnancy',
    number: '01',
    tag: 'Pregnancy Care',
    readTime: '3 min read',
    title: 'Nutrition in pregnancy',
    subtitle: 'What to eat, trimester by trimester — simple guidance that works.',
    specialist: 'Dr. Sabitha Ramineni',
    role: 'Senior Consultant Obstetrician (19+ Yrs)',
    theme: {
      accent: '#2563eb',
      accentText: 'text-hospital-azure',
      badgeBg: 'bg-blue-50 text-hospital-azure border-blue-200/90',
      pillActive: 'bg-hospital-azure text-white border-hospital-azure shadow-md shadow-blue-500/25',
      glow: 'rgba(37, 99, 235, 0.20)',
      btnBg: 'bg-hospital-primary hover:bg-hospital-azure text-white',
    },
    highlights: [
      'Bio-available Iron & Dietary Folate',
      'Fetal Synaptogenesis Omega-3 Fatty Acids',
      'Third-Trimester Balanced Calcium',
      'Nausea-Relief Frequent Hydration & Meal Pacing',
    ],
    content:
      'A balanced maternal diet provides the foundational building blocks for embryonic development, organogenesis, and healthy maternal stamina. During the first trimester, prioritize dietary folic acid, leafy green vegetables, and gentle hydration. In the second trimester, incorporate bio-available iron, calcium, and lean protein. In the third trimester, support fetal brain synaptogenesis with omega-3 fatty acids and maintain balanced electrolyte hydration.',
    illustrationType: 'pregnancy',
  },
  {
    id: 'newborn-care',
    number: '02',
    tag: 'Critical Newborn',
    readTime: '4 min read',
    title: 'Newborn care essentials',
    subtitle: 'Feeding, sleep and warmth — the first six weeks, made easier.',
    specialist: 'Dr. U. T. Gita Meghana',
    role: 'Fellowship in Neonatology (NICU Lead)',
    theme: {
      accent: '#d97706',
      accentText: 'text-amber-700',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200/90',
      pillActive: 'bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-500/25',
      glow: 'rgba(217, 119, 6, 0.20)',
      btnBg: 'bg-hospital-primary hover:bg-amber-600 text-white',
    },
    highlights: [
      'Skin-to-Skin Kangaroo Mother Care',
      'Infant Cue-Based Feeding (Every 2–3 Hours)',
      'Safe Sleep ABC Guidelines (Back to Sleep)',
      'Aseptic Umbilical Stump Hygiene',
    ],
    content:
      'The first six weeks of newborn life represent an essential physiological transition. Ensure frequent skin-to-skin kangaroo care, feed on infant cue (every 2 to 3 hours), maintain umbilical stump hygiene, and follow strict safe-sleep guidelines (baby flat on back on a firm mattress). Our round-the-clock neonatal helpline is always open for maternal queries.',
    illustrationType: 'newborn',
  },
  {
    id: 'child-vaccination',
    number: '03',
    tag: 'Paediatric Care',
    readTime: '5 min read',
    title: 'Child vaccination guide',
    subtitle: 'The full immunisation schedule, explained without medical jargon.',
    specialist: 'Dr. P. Ravinder Reddy',
    role: 'Chief Paediatrician & Neonatologist',
    theme: {
      accent: '#059669',
      accentText: 'text-emerald-700',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/90',
      pillActive: 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-500/25',
      glow: 'rgba(5, 150, 105, 0.20)',
      btnBg: 'bg-hospital-primary hover:bg-emerald-600 text-white',
    },
    highlights: [
      'Birth Dose: BCG, Oral Polio & Hep-B STAT',
      '6, 10 & 14 Weeks Pentavalent & Rotavirus',
      'WHO & IAP Calibrated Digital Cold-Chain',
      'Post-Vaccination Mild Fever Care Advice',
    ],
    content:
      'Immunisation is the cornerstone of lifelong paediatric defense. From BCG and Hepatitis B within 24 hours of birth, through Pentavalent, Rotavirus, and PCV vaccines at 6, 10, and 14 weeks, our paediatric clinic follows strict IAP cold-chain standards and provides digital milestone tracking for your family.',
    illustrationType: 'vaccination',
  },
  {
    id: 'pcos-wellness',
    number: '04',
    tag: "Women's Wellness",
    readTime: '4 min read',
    title: 'PCOS & hormonal balance',
    subtitle: 'Metabolic health, menstrual regularity, and gentle fertility roadmap.',
    specialist: 'Dr. Vennela Kanuri',
    role: 'Consultant Gynaecologist & Fertility Specialist',
    theme: {
      accent: '#e11d48',
      accentText: 'text-hospital-rose',
      badgeBg: 'bg-rose-50 text-hospital-rose border-rose-200/90',
      pillActive: 'bg-hospital-rose text-white border-hospital-rose shadow-md shadow-rose-500/25',
      glow: 'rgba(225, 29, 72, 0.20)',
      btnBg: 'bg-hospital-primary hover:bg-hospital-rose text-white',
    },
    highlights: [
      'Insulin Sensitivity & Low-GI Nutrition Plan',
      'Gentle Circadian Rhythm Sleep Support',
      '3D High-Res Pelvic Ovarian Scan Protocol',
      'Personalised Pre-Conception Ovulation Guidance',
    ],
    content:
      'Polycystic Ovary Syndrome (PCOS) is a common, manageable endocrine pattern. With structured metabolic lifestyle interventions, balanced nutrition, low-impact exercise, and targeted hormonal assessment, women experience natural menstrual regularity and vibrant vitality across all reproductive stages.',
    illustrationType: 'pcos',
  },
  {
    id: 'high-risk-pregnancy',
    number: '05',
    tag: 'Fetal Medicine',
    readTime: '5 min read',
    title: 'High-risk pregnancy care',
    subtitle: 'Advanced GE Voluson 4D anomaly scans and proactive maternal surveillance.',
    specialist: 'Dr. Sabitha Ramineni',
    role: 'Senior Consultant Obstetrician & Fetal Medicine',
    theme: {
      accent: '#7c3aed',
      accentText: 'text-purple-700',
      badgeBg: 'bg-purple-50 text-purple-700 border-purple-200/90',
      pillActive: 'bg-purple-600 text-white border-purple-600 shadow-md shadow-purple-500/25',
      glow: 'rgba(124, 58, 237, 0.20)',
      btnBg: 'bg-hospital-primary hover:bg-purple-600 text-white',
    },
    highlights: [
      'Early Preeclampsia Screening & Doppler Assessment',
      'Gestational Diabetes Precision Care Protocols',
      'Twin & Multiple Gestation Serial Ultrasounds',
      '24/7 Level-III Adult & Neonatal ICU Backup',
    ],
    content:
      'High-risk pregnancy does not mean fear — it means precision vigilance. Our team of fetal medicine specialists and high-risk obstetricians employ high-resolution GE Voluson 4D anomaly assessments, maternal biometrics, and coordinated NICU delivery planning to ensure every pregnancy reaches safe, joyous culmination.',
    illustrationType: 'highrisk',
  },
  {
    id: 'pelvic-floor',
    number: '06',
    tag: 'Physiotherapy',
    readTime: '3 min read',
    title: 'Pelvic floor & recovery',
    subtitle: 'Postpartum restorative physiotherapy, diastasis repair, and core wellness.',
    specialist: 'Dr. Vennela Kanuri',
    role: 'Consultant Obstetrician & Women’s Health',
    theme: {
      accent: '#0284c7',
      accentText: 'text-sky-700',
      badgeBg: 'bg-sky-50 text-sky-700 border-sky-200/90',
      pillActive: 'bg-sky-600 text-white border-sky-600 shadow-md shadow-sky-500/25',
      glow: 'rgba(2, 132, 199, 0.20)',
      btnBg: 'bg-hospital-primary hover:bg-sky-600 text-white',
    },
    highlights: [
      'Safe Early-Postpartum Diaphragmatic Breathwork',
      'Non-Invasive Diastasis Recti Ultrasonic Checks',
      'Post-Delivery Gentle Core Strengthening Plan',
      'Long-Term Urinary Incontinence Prevention Guidance',
    ],
    content:
      'Physiological childbirth recovery extends well beyond delivery day. Structured pelvic rehabilitation safely addresses diastasis recti, strengthens transverse abdominals, restores muscular elasticity, and protects long-term pelvic floor integrity without exhausting high-impact strains.',
    illustrationType: 'recovery',
  },
];

function clamp(v, min, max) {
  return Math.min(Math.max(v, min), max);
}

export default function HealthLibraryRotateCarousel({ onReadArticle }) {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const isMobileRef = useRef(false);

  const activeIndexRef = useRef(0);
  const numArticles = HEALTH_ARTICLES.length;
  const itemRefs = useRef([]);
  const itemNodeCache = useRef([]);

  // Smooth lerp physics for radial wheel rotation
  const animStateRef = useRef({
    currentPos: 0,
    targetPos: 0,
  });

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  // Cache resize to avoid window.innerWidth layout reads in render loop
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      isMobileRef.current = mobile;
    };
    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Jump smoothly to specific article along the scroll track
  const jumpToArticle = useCallback((index) => {
    const nextIdx = clamp(index, 0, numArticles - 1);
    setActiveIndex(nextIdx);
    activeIndexRef.current = nextIdx;
    animStateRef.current.targetPos = nextIdx;

    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY;
    const scrollableDist = rect.height - window.innerHeight;
    const stickyOffset = window.innerWidth >= 640 ? 96 : 80;

    const targetProgress = nextIdx / (numArticles - 1);
    const targetY = trackTop - stickyOffset + targetProgress * scrollableDist;

    window.scrollTo({
      top: Math.round(targetY),
      behavior: 'smooth',
    });
  }, [numArticles]);

  // Main 120fps direct GPU-accelerated RAF Loop (Zero React re-render & zero querySelector overhead!)
  useEffect(() => {
    let animId = null;
    let isIntersecting = true;
    let isLoopRunning = false;
    let scrollScheduled = false;

    // Cache DOM nodes once on mount to eliminate querySelector from 120fps render loop
    itemNodeCache.current = itemRefs.current.map((el) => {
      if (!el) return null;
      return {
        numBadge: el.querySelector('.item-num-badge'),
        tagBadge: el.querySelector('.item-tag-badge'),
        titleEl: el.querySelector('.item-title'),
        dotEl: el.querySelector('.item-dot'),
      };
    });

    const startLoop = () => {
      if (!isLoopRunning && isIntersecting) {
        isLoopRunning = true;
        cancelAnimationFrame(animId);
        animId = requestAnimationFrame(renderLoop);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isIntersecting = entry.isIntersecting;
        if (isIntersecting) {
          updateScrollTarget();
          startLoop();
        } else {
          isLoopRunning = false;
          cancelAnimationFrame(animId);
        }
      },
      { threshold: 0.01, rootMargin: '300px 0px 300px 0px' }
    );

    if (trackRef.current) {
      observer.observe(trackRef.current);
    }

    const updateScrollTarget = () => {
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

      // Target position along the wheel: exactly 0 to (numArticles - 1)
      animStateRef.current.targetPos = p * (numArticles - 1);
      startLoop();
    };

    const handleScroll = () => {
      if (!scrollScheduled) {
        scrollScheduled = true;
        requestAnimationFrame(() => {
          scrollScheduled = false;
          updateScrollTarget();
        });
      }
    };

    const renderLoop = () => {
      if (!isIntersecting) {
        isLoopRunning = false;
        return;
      }

      const state = animStateRef.current;
      const diff = state.targetPos - state.currentPos;

      // Snappy, responsive follow with tight settling (0 lag, 0 drag)
      if (Math.abs(diff) < 0.001) {
        state.currentPos = state.targetPos;
        isLoopRunning = false;
      } else {
        state.currentPos += diff * 0.28; // Snappy 0.28 lerp for immediate response without dragging
      }

      const currentPos = state.currentPos;
      const activeIdx = clamp(Math.round(currentPos), 0, numArticles - 1);
      setActiveIndex((prev) => (prev !== activeIdx ? activeIdx : prev));

      const wRadius = isMobileRef.current ? 320 : 420;
      const aStepDeg = isMobileRef.current ? 22 : 24;

      // Direct DOM transforms with zero querySelector calls
      for (let i = 0; i < numArticles; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;

        const relPos = i - currentPos;
        const absRel = Math.abs(relPos);
        const isVisible = absRel < 2.5;

        if (!isVisible) {
          if (el.style.visibility !== 'hidden') {
            el.style.visibility = 'hidden';
            el.style.opacity = '0';
          }
          continue;
        }

        const angleDeg = relPos * aStepDeg;
        const angleRad = (angleDeg * Math.PI) / 180;
        const y = Math.sin(angleRad) * wRadius;
        const x = (1 - Math.cos(angleRad)) * 140;

        const isCenter = absRel < 0.45;
        const scale = clamp(1.04 - absRel * 0.11, 0.74, 1.04);
        const opacity = clamp(1.0 - absRel * 0.35, 0.22, 1.0);

        el.style.visibility = 'visible';
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotate(${-(angleDeg * 0.35).toFixed(1)}deg)`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = isCenter ? '20' : String(Math.round(10 - absRel));

        // Cached DOM node updates - 0 querySelector calls!
        const cached = itemNodeCache.current[i];
        if (el._wasCenter !== isCenter) {
          el._wasCenter = isCenter;
          if (cached) {
            if (isCenter) {
              el.style.color = '#16283d';
              if (cached.numBadge) {
                cached.numBadge.className = 'item-num-badge w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-mono font-black text-xs sm:text-sm shrink-0 transition-all duration-300 bg-hospital-primary text-white shadow-md ring-4 ring-blue-500/15 scale-105';
              }
              if (cached.titleEl) {
                cached.titleEl.className = 'item-title text-base sm:text-lg lg:text-xl font-black font-sans tracking-tight truncate transition-all duration-300 text-hospital-primary scale-[1.01]';
              }
              if (cached.tagBadge) {
                cached.tagBadge.className = `item-tag-badge text-[10px] sm:text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full transition-all duration-300 font-sans shadow-2xs ${HEALTH_ARTICLES[i].theme.badgeBg} border`;
              }
              if (cached.dotEl) cached.dotEl.style.opacity = '1';
            } else {
              el.style.color = '#94a3b8';
              if (cached.numBadge) {
                cached.numBadge.className = 'item-num-badge w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-mono font-black text-xs sm:text-sm shrink-0 transition-all duration-300 bg-white border-2 border-slate-200 text-slate-400 hover:border-slate-300';
              }
              if (cached.titleEl) {
                cached.titleEl.className = 'item-title text-base sm:text-lg lg:text-xl font-black font-sans tracking-tight truncate transition-all duration-300 text-slate-400 hover:text-slate-600';
              }
              if (cached.tagBadge) {
                cached.tagBadge.className = 'item-tag-badge text-[10px] sm:text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full transition-all duration-300 font-sans shadow-2xs bg-slate-100 text-slate-400 border border-slate-200/60';
              }
              if (cached.dotEl) cached.dotEl.style.opacity = '0';
            }
          }
        }
      }

      if (isLoopRunning) {
        animId = requestAnimationFrame(renderLoop);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    updateScrollTarget();
    startLoop();

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [numArticles]);

  const activeArticle = HEALTH_ARTICLES[activeIndex] || HEALTH_ARTICLES[0];

  return (
    <section
      ref={trackRef}
      id="health-library-section"
      className="relative w-full"
      style={{ height: '580vh' }}
    >
      {/* Pinned Sticky Stage under Navigation */}
      <div
        ref={stageRef}
        className="sticky top-20 sm:top-24 h-[calc(100vh-80px)] sm:h-[calc(100vh-96px)] flex items-center justify-center overflow-hidden select-none bg-gradient-to-b from-[#fdfefe] via-[#f8fafd] to-[#f0f4f9] border-y border-slate-200/80"
      >
        {/* Ambient Depth Accents */}
        <div className="absolute top-1/4 -left-36 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 -right-36 w-96 h-96 bg-rose-100/35 rounded-full blur-3xl pointer-events-none" />

        {/* Content Container */}
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center pt-2 sm:pt-4 pb-6 sm:pb-8">
          
          {/* Section Header */}
          <div className="w-full flex items-center justify-between mb-5 sm:mb-7 md:mb-8 shrink-0 z-20">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/90 text-hospital-azure text-xs font-black tracking-widest uppercase mb-2 shadow-2xs font-sans">
                <BookOpen className="w-3.5 h-3.5 text-hospital-azure animate-pulse" />
                <span>Clinical Guidance • Health Library</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-hospital-primary tracking-tight font-sans">
                Health library
              </h2>
            </div>

            {/* Stepper Controls on Desktop */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={() => jumpToArticle(Math.max(0, activeIndex - 1))}
                disabled={activeIndex === 0}
                className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-xs cursor-pointer"
                title="Previous article"
              >
                <ChevronUp className="w-5 h-5" />
              </button>
              <button
                onClick={() => jumpToArticle(Math.min(numArticles - 1, activeIndex + 1))}
                disabled={activeIndex === numArticles - 1}
                className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-xs cursor-pointer"
                title="Next article"
              >
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* =============================================================
              MAIN ROTATE CAROUSEL CONTAINER (Framer Rotate Carousel Style)
              Left: Rotating radial text/prompt wheel
              Right: Synced dynamic editorial visual & card
              ============================================================= */}
          <div className="relative w-full h-[520px] sm:h-[510px] md:h-[530px] flex flex-col lg:flex-row items-center justify-between gap-3 lg:gap-10 rounded-[28px] sm:rounded-[36px] bg-white/90 backdrop-blur-sm border border-slate-200/80 p-4 sm:p-8 md:p-10 shadow-[0_22px_55px_-12px_rgba(15,23,42,0.08)] overflow-hidden">
            
            {/* View all articles corner button */}
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 md:top-8 md:right-8 z-30">
              <button
                onClick={() => {
                  const el = document.getElementById('visit-us-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2.5 rounded-full border border-slate-200/90 hover:border-hospital-azure bg-white text-slate-800 hover:text-hospital-azure font-bold text-[11px] sm:text-xs uppercase tracking-wider shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer font-sans"
              >
                <span><span className="hidden sm:inline">Browse All Guides</span><span className="sm:hidden">All Guides</span></span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-hospital-azure" />
              </button>
            </div>

            {/* =============================================================
                COLUMN 1: SCROLL-DRIVEN RADIAL TEXT / TOPIC WHEEL
                Topics fan along a circular arc, smoothly rotating into center focus
                ============================================================= */}
            <div className="relative w-full lg:w-[46%] h-[160px] sm:h-[220px] lg:h-full flex items-center overflow-visible select-none">
              
              {/* Virtual Center Stage where radial text items rotate */}
              <div className="relative w-full h-full flex items-center">

                {HEALTH_ARTICLES.map((article, index) => {
                  const isCenter = index === activeIndex;

                  return (
                    <div
                      key={article.id}
                      ref={(el) => (itemRefs.current[index] = el)}
                      onClick={() => jumpToArticle(index)}
                      className={cn(
                        'absolute left-0 top-1/2 -translate-y-1/2 w-full pr-4 py-2 cursor-pointer flex items-center gap-3.5 transition-colors will-change-transform',
                        isCenter ? 'text-hospital-primary' : 'text-slate-400 hover:text-slate-600'
                      )}
                    >
                      {/* Milestone Number Pill */}
                      <span
                        className={cn(
                          'item-num-badge w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-mono font-black text-xs sm:text-sm shrink-0 transition-all duration-300',
                          isCenter
                            ? 'bg-hospital-primary text-white shadow-md ring-4 ring-blue-500/15 scale-105'
                            : 'bg-white border-2 border-slate-200 text-slate-400 hover:border-slate-300'
                        )}
                      >
                        {article.number}
                      </span>

                      {/* Prompt Title & Category Tag */}
                      <div className="flex-1 min-w-0 pr-2">
                        <div className="flex items-center gap-2 mb-1">
                          {/* PERFECT CATEGORY BADGE */}
                          <span
                            className={cn(
                              'item-tag-badge text-[10px] sm:text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full transition-all duration-300 font-sans shadow-2xs',
                              isCenter
                                ? `${article.theme.badgeBg} border`
                                : 'bg-slate-100 text-slate-400 border border-slate-200/60'
                            )}
                          >
                            {article.tag}
                          </span>
                          <span className="text-[10px] sm:text-xs font-semibold text-slate-400">
                            • {article.readTime}
                          </span>
                        </div>

                        <h3
                          className={cn(
                            'item-title text-base sm:text-lg lg:text-xl font-black font-sans tracking-tight truncate transition-all duration-300',
                            isCenter
                              ? 'text-hospital-primary scale-[1.01]'
                              : 'text-slate-400 hover:text-slate-600'
                          )}
                        >
                          {article.title}
                        </h3>
                      </div>

                      {/* Active Chevron Indicator */}
                      <div
                        className="item-dot flex items-center justify-center w-7 h-7 rounded-full bg-blue-50 text-hospital-azure shrink-0 transition-opacity duration-300 mr-2"
                        style={{ opacity: isCenter ? 1 : 0 }}
                      >
                        <ChevronRight className="w-4 h-4 text-hospital-azure" />
                      </div>
                    </div>
                  );
                })}

              </div>
            </div>

            {/* =============================================================
                COLUMN 2: SYNCED DYNAMIC EDITORIAL CARD & VISUAL
                Automatically cross-fades and scales with entrance animations
                ============================================================= */}
            <div className="w-full lg:w-[50%] h-[320px] sm:h-[300px] lg:h-full flex items-center justify-center z-20">
              
              <div
                key={`card-${activeArticle.id}`}
                className="w-full h-full rounded-2xl sm:rounded-3xl bg-slate-50/90 border border-slate-200/90 p-4 sm:p-7 md:p-8 flex flex-col justify-between shadow-xs relative overflow-hidden transition-all duration-300 animate-fadeIn"
              >
                {/* Subtle Ambient Background Hue */}
                <div
                  style={{ backgroundColor: activeArticle.theme.accent }}
                  className="absolute -right-20 -top-20 w-52 h-52 rounded-full opacity-10 blur-3xl pointer-events-none"
                />

                {/* Top Section: Category Badge + Specialist Badge */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2 sm:mb-3">
                    <span
                      className={cn(
                        'text-[10px] sm:text-xs font-black uppercase tracking-wider px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full border shadow-2xs font-sans',
                        activeArticle.theme.badgeBg
                      )}
                    >
                      {activeArticle.tag}
                    </span>

                    <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-slate-500 font-sans">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{activeArticle.readTime}</span>
                    </span>
                  </div>

                  {/* Headline & Subtitle */}
                  <h3 className="text-lg sm:text-2xl md:text-3xl font-black text-hospital-primary tracking-tight mb-1 sm:mb-2 font-sans leading-tight">
                    {activeArticle.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-2 sm:mb-4 max-w-xl font-sans line-clamp-2">
                    {activeArticle.subtitle}
                  </p>
                </div>

                {/* Middle: Clinical Highlights Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 my-1 sm:my-2 bg-white rounded-xl sm:rounded-2xl p-2 sm:p-3 border border-slate-200/70 shadow-2xs">
                  {activeArticle.highlights.slice(0, 4).map((h, i) => (
                    <div key={i} className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-bold text-slate-700 font-sans">
                      <CheckCircle2
                        style={{ color: activeArticle.theme.accent }}
                        className="w-3.5 h-3.5 shrink-0"
                      />
                      <span className="truncate">{h}</span>
                    </div>
                  ))}
                </div>

                {/* Bottom: Specialist Credential & Read Full Guide Button */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 pt-2 sm:pt-3 border-t border-slate-200/80">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs">
                      <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-600" />
                    </div>
                    <div>
                      <div className="text-[11px] sm:text-xs font-black text-hospital-primary truncate font-sans">
                        {activeArticle.specialist}
                      </div>
                      <div className="text-[9px] sm:text-[10px] font-bold text-slate-400 truncate font-sans">
                        {activeArticle.role}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => onReadArticle?.(activeArticle)}
                    className={cn(
                      'group inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-xs font-black uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] cursor-pointer font-sans self-start sm:self-auto',
                      activeArticle.theme.btnBg
                    )}
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Star, ChevronRight, ChevronDown, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export const PATIENT_TESTIMONIALS = [
  {
    id: 'priya-sharma',
    number: '01',
    name: 'Priya & Anand Sharma',
    title: 'Normal Physiological Delivery • LDR Birthing Suite',
    rating: '5.0',
    quote: 'Wonderful care during my pregnancy and delivery. Dr. Lakshmi and the nurses were with us at every step. The private LDR suite gave us calm and complete confidence.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    tag: 'Maternity Care',
    accent: '#2563eb',
  },
  {
    id: 'lakshmi-ravi',
    number: '02',
    name: 'Lakshmi & Ravi Teja',
    title: 'NICU Graduate Parents • 32-Week Preterm Care',
    rating: '5.0',
    quote: 'Our premature baby girl was in the Level-III NICU for three weeks. The neonatology team treated her like their own child. Today she is thriving, joyful, and healthy.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    tag: 'Level-III NICU',
    accent: '#d97706',
  },
  {
    id: 'sneha-reddy',
    number: '03',
    name: 'Dr. Sneha Reddy',
    title: 'High-Risk Pregnancy • GE Voluson 4D Fetal Medicine',
    rating: '5.0',
    quote: 'Being a physician myself, I was very particular about clinical protocols. ABC Hospital\'s GE Voluson 4D anomaly scans and fetal medicine standards are truly world-class.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    tag: 'Fetal Medicine',
    accent: '#059669',
  },
  {
    id: 'divya-karthik',
    number: '04',
    name: 'Divya & Karthik Varma',
    title: 'Physiological Birth & Gentle Pain Relief Guidance',
    rating: '5.0',
    quote: 'The physiological birth support was extraordinary. The breathing guidance, gentle environment, and zero-rush approach made childbirth empowering and beautiful.',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    tag: 'Physiological Birth',
    accent: '#e15b70',
  },
  {
    id: 'meera-rajesh',
    number: '05',
    name: 'Meera & Rajesh K.',
    title: 'Well-Woman Preventive & Hormonal Health Check',
    rating: '5.0',
    quote: 'From digital ultrasound reports to compassionate counseling, the care here is in a league of its own. Transparent, empathetic, and exceptionally comforting.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    tag: 'Well-Woman Care',
    accent: '#7c3aed',
  },
];

/**
 * Animated Peeking Character Hands (Clinging onto the top border of the card)
 */
function CharacterHands({ color = '#2563eb' }) {
  return (
    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-[124px] flex justify-between z-40 pointer-events-none select-none">
      {/* Left Hand */}
      <div
        className="relative w-8 h-[18px] rounded-t-[14px] rounded-b-[8px] border border-white/50 flex justify-evenly items-end pb-[2px] shadow-[0_4px_10px_rgba(0,0,0,0.22)] transform -rotate-6 transition-all duration-300"
        style={{ backgroundColor: color }}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-[6px] h-[9px] rounded-t-[4px] rounded-b-[3px] bg-black/20"
          />
        ))}
      </div>

      {/* Right Hand */}
      <div
        className="relative w-8 h-[18px] rounded-t-[14px] rounded-b-[8px] border border-white/50 flex justify-evenly items-end pb-[2px] shadow-[0_4px_10px_rgba(0,0,0,0.22)] transform rotate-6 transition-all duration-300"
        style={{ backgroundColor: color }}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-[6px] h-[9px] rounded-t-[4px] rounded-b-[3px] bg-black/20"
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Animated Peeking Character Head with Ultra-High-Performance Direct DOM Pupil Following
 * (Never triggers parent React re-renders on mousemove to guarantee 100% lag-free scrolling)
 */
function CharacterHead({ color = '#2563eb', glanceDirection }) {
  const pupilLeftRef = useRef(null);
  const pupilRightRef = useRef(null);
  const glanceRef = useRef(glanceDirection);

  // Quick glance on card shuffle
  useEffect(() => {
    glanceRef.current = glanceDirection;
    if (glanceDirection) {
      const x = glanceDirection === 'right' ? 4.5 : -4.5;
      const y = 2.0;
      if (pupilLeftRef.current) pupilLeftRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (pupilRightRef.current) pupilRightRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }
  }, [glanceDirection]);

  // Smooth cursor tracking directly on pupil DOM transforms (0 React re-renders!)
  useEffect(() => {
    let animId;
    const handleMouseMove = (e) => {
      if (glanceRef.current) return;
      cancelAnimationFrame(animId);
      animId = requestAnimationFrame(() => {
        if (!pupilLeftRef.current) return;
        const rect = pupilLeftRef.current.getBoundingClientRect();
        const dx = e.clientX - rect.left;
        const dy = e.clientY - rect.top;
        const angle = Math.atan2(dy, dx);
        const dist = Math.min(Math.hypot(dx, dy) / 140, 1);
        const maxOffset = 4.2;
        const x = Math.round(Math.cos(angle) * dist * maxOffset * 10) / 10;
        const y = Math.round(Math.sin(angle) * dist * maxOffset * 10) / 10;

        if (pupilLeftRef.current) pupilLeftRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        if (pupilRightRef.current) pupilRightRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div
      className="absolute -top-[56px] left-1/2 -translate-x-1/2 z-1 pointer-events-none select-none transition-transform duration-300 animate-floatSlow"
      style={{ transformOrigin: 'bottom center' }}
    >
      <div className="relative w-[112px] h-[75px] flex items-center justify-center">
        {/* Head Body */}
        <div
          className="w-full h-full rounded-t-[60px] rounded-b-[20px] shadow-[0_12px_28px_rgba(0,0,0,0.22)] border border-white/25 transition-colors duration-300"
          style={{ backgroundColor: color }}
        />
        {/* Blushing Cheeks */}
        <div className="absolute top-[38px] left-[15px] w-[13px] h-[6px] rounded-full bg-white/40" />
        <div className="absolute top-[38px] right-[15px] w-[13px] h-[6px] rounded-full bg-white/40" />
        {/* Eyes */}
        <div className="absolute top-[21px] left-[27px] flex gap-[24px]">
          <div className="w-[15px] h-[20px] bg-white rounded-[10px] relative overflow-hidden shadow-2xs">
            <div
              ref={pupilLeftRef}
              className="w-[9px] h-[11px] bg-[#111827] rounded-full absolute top-[4px] left-[3px] transition-transform duration-100 ease-out will-change-transform"
            >
              <div className="w-[3px] h-[3px] bg-white rounded-full absolute top-[2px] right-[2px]" />
            </div>
          </div>
          <div className="w-[15px] h-[20px] bg-white rounded-[10px] relative overflow-hidden shadow-2xs">
            <div
              ref={pupilRightRef}
              className="w-[9px] h-[11px] bg-[#111827] rounded-full absolute top-[4px] left-[3px] transition-transform duration-100 ease-out will-change-transform"
            >
              <div className="w-[3px] h-[3px] bg-white rounded-full absolute top-[2px] right-[2px]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * FlexTestimonial - 100% Native Ultra-Smooth Scroll-Driven Card Stack
 * - 0% main thread blocking: No wheel interception, no e.preventDefault()
 * - Each full viewport scroll (~100vh) smoothly shuffles exactly 1 card
 * - Cards shuffle sequentially 1 -> 2 -> 3 -> 4 -> 5 until all complete!
 */
export default function FlexTestimonial({ testimonials = PATIENT_TESTIMONIALS }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [glanceDirection, setGlanceDirection] = useState(null);

  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const activeIndexRef = useRef(0);
  const lastActiveIndexRef = useRef(0);
  const numItems = testimonials.length;

  // Glance character eyes in shuffle direction when active card changes
  useEffect(() => {
    if (activeIndex !== lastActiveIndexRef.current) {
      const isForward = activeIndex > lastActiveIndexRef.current;
      lastActiveIndexRef.current = activeIndex;

      setGlanceDirection(isForward ? 'right' : 'left');
      const timer = setTimeout(() => {
        setGlanceDirection(null);
      }, 340);

      return () => clearTimeout(timer);
    }
  }, [activeIndex]);

  // Jump smoothly to a specific card along the scroll track
  const jumpToCard = useCallback((index) => {
    const nextIdx = Math.min(Math.max(index, 0), numItems - 1);
    setActiveIndex(nextIdx);
    activeIndexRef.current = nextIdx;

    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY;
    const scrollableDist = rect.height - window.innerHeight;
    const stickyOffset = window.innerWidth >= 640 ? 96 : 80;

    const targetFraction = nextIdx / (numItems - 1);
    const targetY = trackTop - stickyOffset + targetFraction * scrollableDist;

    window.scrollTo({
      top: Math.round(targetY),
      behavior: 'smooth',
    });
  }, [numItems]);

  // Ultra-Smooth 100% Native Scroll-Driven Tracking
  // Runs entirely with passive scroll & requestAnimationFrame - ZERO lag or hanging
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

    const updateActiveCardFromScroll = () => {
      if (!isIntersecting || !trackRef.current) return;

      const rect = trackRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const trackHeight = rect.height;
      const scrollableDist = trackHeight - windowHeight;
      if (scrollableDist <= 0) return;

      const stickyOffset = window.innerWidth >= 640 ? 96 : 80;
      const currentScroll = stickyOffset - rect.top;
      const rawProgress = currentScroll / scrollableDist;
      const p = Math.min(Math.max(rawProgress, 0), 1);

      // Each full scroll distance (~105vh) advances exactly 1 card:
      // Zone 0: [0.00, 0.20) -> Card 1
      // Zone 1: [0.20, 0.40) -> Card 2
      // Zone 2: [0.40, 0.60) -> Card 3
      // Zone 3: [0.60, 0.80) -> Card 4
      // Zone 4: [0.80, 1.00] -> Card 5 (All 5 complete)
      const step = 1 / numItems;
      const newIdx = Math.min(Math.floor(p / step), numItems - 1);

      if (newIdx !== activeIndexRef.current) {
        activeIndexRef.current = newIdx;
        setActiveIndex(newIdx);
      }
    };

    const handleScroll = () => {
      cancelAnimationFrame(animId);
      animId = requestAnimationFrame(updateActiveCardFromScroll);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    updateActiveCardFromScroll();

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [numItems]);

  const cardGlassStyle = {
    background: 'radial-gradient(135% 100% at 10% 10%, rgba(255, 255, 255, 0.98) 0%, rgba(246, 250, 255, 0.94) 100%)',
    backdropFilter: 'blur(28px) saturate(190%)',
    WebkitBackdropFilter: 'blur(28px) saturate(190%)',
    border: '1.5px solid rgba(226, 232, 240, 0.95)',
    boxShadow: '0 24px 50px -10px rgba(15, 23, 42, 0.10), 0 10px 20px -5px rgba(15, 23, 42, 0.04), inset 0 1px 1px rgba(255, 255, 255, 0.9)',
    color: '#16283d',
  };

  return (
    <section
      ref={trackRef}
      id="patient-testimonials-section"
      className="relative w-full"
      style={{ height: '520vh' }}
    >
      {/* Pinned Sticky Stage under Navigation */}
      <div
        ref={stageRef}
        className="sticky top-20 sm:top-24 h-[calc(100vh-80px)] sm:h-[calc(100vh-96px)] flex flex-col justify-between items-center py-6 sm:py-8 overflow-hidden select-none bg-gradient-to-b from-slate-50/80 via-white to-slate-50/80 border-y border-slate-200/70"
      >
        {/* Soft Ambient Depth Accents */}
        <div className="absolute top-1/4 -left-32 w-80 h-80 bg-blue-100/35 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-rose-100/25 rounded-full blur-3xl pointer-events-none" />

        {/* -----------------------------------------------------------------
            1. SECTION HEADER (Pinned at the top of the stage)
            ----------------------------------------------------------------- */}
        <div className="text-center max-w-2xl mx-auto px-4 shrink-0 z-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-black tracking-widest uppercase mb-2 shadow-2xs font-sans">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span>Verified Patient Stories • Google 5.0 Rated</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-hospital-primary tracking-tight font-sans">
            What our patients say
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-2 leading-relaxed max-w-lg mx-auto font-sans hidden sm:block">
            Heartfelt feedback from mothers, neonate parents, and families who trusted ABC Hospital with their life-defining moments.
          </p>
        </div>

        {/* -----------------------------------------------------------------
            2. THE 3D STACKED TESTIMONIAL CARDS WITH PEEKING CHARACTER
            ----------------------------------------------------------------- */}
        <div className="relative w-full max-w-[430px] sm:max-w-[480px] md:max-w-[520px] h-[240px] sm:h-[255px] flex justify-center px-4 my-auto">
          
          {/* Peeking Character Head (with Direct-DOM Cursor-Tracking Eyes) */}
          <CharacterHead
            color="#2563eb"
            glanceDirection={glanceDirection}
          />

          {/* Peeking Character Hands resting on the front card border */}
          <CharacterHands
            color="#2563eb"
          />

          {/* Card Stack Container - Click front card to shuffle as well! */}
          <div className="relative w-full h-full z-10">
            {testimonials.map((item, index) => {
              const isPast = index < activeIndex;
              const isCurrent = index === activeIndex;
              const stackOffset = index - activeIndex;

              let transformStyle = '';
              let opacityStyle = 0;
              let zIndex = 10;
              let pointerEvents = 'none';

              if (isPast) {
                // Card has shuffled out to the right!
                transformStyle = 'translate3d(120%, 8px, 0) rotate(14deg)';
                opacityStyle = 0;
                zIndex = 5;
                pointerEvents = 'none';
              } else if (isCurrent) {
                // Active front card
                transformStyle = 'translate3d(0, 0, 0) scale(1) rotate(0deg)';
                opacityStyle = 1;
                zIndex = 30;
                pointerEvents = 'auto';
              } else if (stackOffset === 1) {
                // 1st card behind front
                transformStyle = 'translate3d(0, 15px, 0) scale(0.95) rotate(0deg)';
                opacityStyle = 0.78;
                zIndex = 20;
              } else if (stackOffset === 2) {
                // 2nd card behind front
                transformStyle = 'translate3d(0, 30px, 0) scale(0.90) rotate(0deg)';
                opacityStyle = 0.50;
                zIndex = 10;
              } else {
                // Deeper waiting in stack
                transformStyle = 'translate3d(0, 42px, 0) scale(0.85) rotate(0deg)';
                opacityStyle = 0;
                zIndex = 5;
              }

              return (
                <div
                  key={item.id}
                  onClick={() => isCurrent && jumpToCard((activeIndex + 1) % numItems)}
                  style={{
                    ...cardGlassStyle,
                    transform: transformStyle,
                    opacity: opacityStyle,
                    zIndex,
                    pointerEvents,
                    transition: 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.32s ease',
                  }}
                  className={cn(
                    'absolute top-0 left-0 w-full h-full rounded-[26px] p-5 sm:p-6 md:p-7 flex flex-col justify-between select-none overflow-hidden will-change-transform',
                    isCurrent ? 'cursor-pointer hover:-translate-y-0.5' : ''
                  )}
                  title={isCurrent ? 'Click or scroll to shuffle to next review' : undefined}
                >
                  {/* Card Top: Author, Avatar & Star Rating */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover shrink-0 border-2 border-white/80 shadow-xs"
                      />
                      <div className="min-w-0 overflow-hidden">
                        <h4 className="font-black text-sm sm:text-base text-hospital-primary truncate font-sans tracking-tight">
                          {item.name}
                        </h4>
                        <p className="text-[11px] sm:text-xs font-semibold text-slate-500 truncate font-sans">
                          {item.title}
                        </p>
                      </div>
                    </div>

                    {/* Gold Star Pill Badge */}
                    <div className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50/90 border border-amber-200/80 text-amber-800 text-xs font-black shadow-2xs font-mono">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      <span>{item.rating}</span>
                    </div>
                  </div>

                  {/* Card Body: Quote */}
                  <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-medium line-clamp-3 my-2 font-sans">
                    “{item.quote}”
                  </p>

                  {/* Card Bottom: Journey Tag & Next Hint */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100/90">
                    <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-hospital-azure bg-blue-50/90 border border-blue-100 px-2.5 py-0.5 rounded-full font-sans">
                      {item.tag}
                    </span>

                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-400 hover:text-hospital-primary transition-colors">
                      <span>Click or scroll to shuffle</span>
                      <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

        {/* -----------------------------------------------------------------
            3. MINIMALIST PROGRESS INDICATOR & STEP PILLS
            ----------------------------------------------------------------- */}
        <div className="flex flex-col items-center gap-2.5 px-4 shrink-0 z-20">
          
          {/* Step Counter & Pill Track */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-xs">
            <span className="font-mono text-xs font-black text-hospital-primary">
              0{activeIndex + 1}
            </span>
            <span className="text-slate-300 text-xs">/</span>
            <span className="font-mono text-xs font-semibold text-slate-400">
              0{numItems}
            </span>

            <div className="w-[1px] h-3.5 bg-slate-200 mx-1" />

            {/* Interactive Progress Pills */}
            <div className="flex items-center gap-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => jumpToCard(i)}
                  className={cn(
                    'h-2 rounded-full transition-all duration-300 cursor-pointer',
                    activeIndex === i
                      ? 'w-7 bg-hospital-azure shadow-2xs'
                      : i < activeIndex
                      ? 'w-2.5 bg-blue-300 hover:bg-hospital-azure'
                      : 'w-2.5 bg-slate-200 hover:bg-slate-300'
                  )}
                  title={`View review 0${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Dynamic Scroll Hint */}
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 tracking-wide">
            {activeIndex < numItems - 1 ? (
              <>
                <span>Scroll to shuffle next story</span>
                <ChevronDown className="w-3.5 h-3.5 animate-bounce text-hospital-azure" />
              </>
            ) : (
              <span className="text-emerald-600 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                All 5 reviews complete • Keep scrolling for Health Library ↓
              </span>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}

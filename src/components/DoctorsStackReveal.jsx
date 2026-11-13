"use client";

import React, { useEffect, useRef, useState } from 'react';
import {
  Stethoscope,
  Award,
  Sparkles,
  Clock,
  MapPin,
  Calendar,
  ArrowRight,
  CheckCircle2,
  Heart,
  ShieldCheck,
  Check
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const DOCTORS = [
  {
    id: 'dr-sabitha-ramineni',
    initials: 'SR',
    name: 'Dr. Sabitha Ramineni',
    role: 'Senior Consultant Obstetrician, Gynaecologist & Laparoscopic Surgeon · Cosmetic Gynaecology',
    department: 'Obstetrics, Gynaecology & Fetal Care',
    experienceYears: '19 Years',
    experienceBadge: '19 Years of Clinical Leadership',
    experienceDesc: 'Former consultant at Ankura Hospital and Avani Hospital, Khammam. Leading specialist in normal physiological birth advocacy, high-risk fetal medicine, and advanced laparoscopic surgery.',
    degrees: ['MBBS', 'DGO', 'FMAS'],
    regNo: 'Reg. No. 51482',
    opdSchedule: 'Mon – Sat • 10:00 AM – 6:00 PM',
    suite: 'Suite 201, Maternity Wing',
    theme: {
      accentText: 'text-hospital-azure',
      accentBg: 'bg-hospital-azure',
      badgeBg: 'bg-blue-50 text-hospital-azure border-blue-200/90',
      taglineBg: 'bg-blue-100/70 text-hospital-azure',
      cardBg: 'bg-gradient-to-br from-white via-[#f0f8ff] to-[#e4f1fe]',
      cardBorder: 'border-blue-200/90 hover:border-blue-400',
      avatarRing: 'ring-blue-100/80 shadow-blue-500/25',
      avatarGrad: 'from-hospital-azure via-blue-600 to-[#1d4ed8]',
      pillActive: 'bg-blue-50 text-hospital-azure border-blue-200',
      glow: 'rgba(2, 132, 199, 0.18)',
    },
    specialties: [
      'High-Risk Pregnancy & Normal Birth Advocacy',
      'Minimally Invasive Gynae Laparoscopy',
      'Cosmetic Gynaecology & Pelvic Floor Care',
      'Fetal Medicine & Advanced Sonography',
    ],
  },
  {
    id: 'dr-vennela-kanuri',
    initials: 'VK',
    name: 'Dr. Vennela Kanuri',
    role: 'Consultant Obstetrician, Gynaecologist & Laparoscopic Surgeon · Fertility Specialist',
    department: 'Maternal-Fetal, Laparoscopy & Fertility',
    experienceYears: '12 Years',
    experienceBadge: '12 Years of Specialized Practice',
    experienceDesc: 'Dedicated expert in minimally invasive gynae surgery, normal birth advocacy, reproductive wellness, and cosmetic gynaecology with extensive patient trust.',
    degrees: ['MS (OBG)', 'FMAS', 'Diploma in Cosmetic Gynae (ICCG)'],
    regNo: 'Reg. No. 65745',
    opdSchedule: 'Mon – Sat • 10:00 AM – 6:00 PM',
    suite: 'Suite 203, Fertility Suite',
    theme: {
      accentText: 'text-hospital-rose',
      accentBg: 'bg-hospital-rose',
      badgeBg: 'bg-rose-50 text-hospital-rose border-rose-200/90',
      taglineBg: 'bg-rose-100/70 text-hospital-rose',
      cardBg: 'bg-gradient-to-br from-white via-[#fff5f7] to-[#fdebed]',
      cardBorder: 'border-rose-200/90 hover:border-rose-400',
      avatarRing: 'ring-rose-100/80 shadow-rose-500/25',
      avatarGrad: 'from-hospital-rose via-rose-500 to-pink-600',
      pillActive: 'bg-rose-50 text-hospital-rose border-rose-200',
      glow: 'rgba(225, 29, 72, 0.18)',
    },
    specialties: [
      'Comprehensive Infertility Workup & IUI',
      'Adolescent PCOS & Hormonal Wellness',
      'Minimally Invasive Keyhole Laparoscopy',
      'Gentle Physiological Birthing Guidance',
    ],
  },
  {
    id: 'dr-gita-meghana',
    initials: 'GM',
    name: 'Dr. U. T. Gita Meghana',
    role: 'Consultant Paediatrician & Neonatologist',
    department: 'Pediatrics & Level-III NICU',
    experienceYears: 'NICU Specialist',
    experienceBadge: 'Level-III Neonatal Critical Care Specialist',
    experienceDesc: 'Advanced intensive care leadership for extreme premature infants, neonatal resuscitation, developmental pediatric assessments, and comprehensive vaccination clinic.',
    degrees: ['MD Paediatrics', 'Fellowship in Neonatology'],
    regNo: 'Reg. No. TSMC/FMR/31240',
    opdSchedule: 'Mon – Sat • 10:00 AM – 6:00 PM',
    suite: 'Suite 105, Pediatric Wing',
    theme: {
      accentText: 'text-amber-700',
      accentBg: 'bg-amber-600',
      badgeBg: 'bg-amber-50 text-amber-800 border-amber-200/90',
      taglineBg: 'bg-amber-100/70 text-amber-800',
      cardBg: 'bg-gradient-to-br from-white via-[#fffdf0] to-[#fef6d8]',
      cardBorder: 'border-amber-200/90 hover:border-amber-400',
      avatarRing: 'ring-amber-100/80 shadow-amber-500/25',
      avatarGrad: 'from-amber-500 via-amber-600 to-orange-600',
      pillActive: 'bg-amber-50 text-amber-800 border-amber-200',
      glow: 'rgba(217, 119, 6, 0.18)',
    },
    specialties: [
      '24/7 Tertiary Level-III NICU & PICU Care',
      'Extremely Low Birth Weight Care (<1000g)',
      'IAP Vaccination & Milestones Tracking',
      'Pediatric Emergency & Neuro-Development',
    ],
  },
];

function clamp(v, min, max) {
  return Math.min(Math.max(v, min), max);
}

export default function DoctorsStackReveal({ onNavigate }) {
  const containerRef = useRef(null);
  const cardRefs = useRef([]);
  const [cardProgress, setCardProgress] = useState([0, 0, 0]);

  // Track scroll position to calculate 3D tilt and reveal progress smoothly
  useEffect(() => {
    let animId;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const windowHeight = window.innerHeight;
      const rect = containerRef.current.getBoundingClientRect();

      // Skip calculation if section is completely off-screen
      if (rect.bottom < -100 || rect.top > windowHeight + 100) return;

      const newProgress = cardRefs.current.map((cardEl, index) => {
        if (!cardEl) return 0;
        const cardRect = cardEl.getBoundingClientRect();
        // Target sticky top offset: 110px for card 0, 152px for card 1, 194px for card 2
        const targetTop = 110 + index * 42;
        // Distance above the target sticky position
        const dist = cardRect.top - targetTop;

        // When dist > 350, card is approaching (progress = 0)
        // When dist <= 0, card has docked in the stack (progress = 1)
        const p = clamp(1 - dist / 350, 0, 1);
        return p;
      });

      setCardProgress(newProgress);
    };

    const onScroll = () => {
      cancelAnimationFrame(animId);
      animId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    handleScroll();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section className="py-20 sm:py-28 relative overflow-x-clip bg-gradient-to-b from-white via-slate-50/50 to-white border-b border-slate-200/70">
      
      {/* Subtle Ambient Background Lighting */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-rose-100/25 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-hospital-azure text-xs font-black tracking-widest uppercase mb-3 shadow-2xs">
              <Stethoscope className="w-3.5 h-3.5 text-hospital-azure" />
              <span>Medical Leadership</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-hospital-primary tracking-tight">
              Meet our doctors
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-2 max-w-xl">
              Senior consultants and clinical specialists providing compassionate, evidence-based care under one roof.
            </p>
          </div>

          <button
            onClick={() => onNavigate?.('/doctors')}
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full border border-hospital-azure bg-hospital-azure hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer self-start sm:self-auto"
          >
            <span>Find a Doctor</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* =============================================================
            STACK SCROLL REVEAL CONTAINER (Framer Agency-Grade Stacking)
            Cards dock with 3D tilt, stacking on top of each other!
            ============================================================= */}
        <div
          ref={containerRef}
          className="max-w-5xl mx-auto relative flex flex-col items-center pb-20 sm:pb-28"
          style={{ perspective: '1200px' }}
        >
          {DOCTORS.map((doc, index) => {
            const { theme } = doc;
            const progress = cardProgress[index] || 0;
            // Next card progress determines whether this card scales down as the next card stacks on top
            const nextProgress = cardProgress[index + 1] || 0;

            // Framer Stack Scroll Reveal physics:
            // Approaching cards tilt back by up to 10 degrees and flatten to 0 degrees as they dock
            const rotateX = (1 - progress) * 10;
            // Underlying cards scale down subtly (1.0 -> 0.96) when overlapped by next card
            const scale = (0.96 + progress * 0.04) - nextProgress * 0.04;
            // Sticky top position:
            // Mobile: 72px + index * 16px (fits within viewport without cutting off bottom)
            // Desktop: 110px + index * 42px
            const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
            const stickyTop = isMobile ? (72 + index * 16) : (110 + index * 42);
            const zIndex = 10 + index * 10;

            return (
              <div
                key={doc.id}
                ref={(el) => (cardRefs.current[index] = el)}
                style={{
                  top: `${stickyTop}px`,
                  zIndex,
                  transform: `perspective(1200px) rotateX(${rotateX}deg) scale(${scale})`,
                  transformOrigin: 'top center',
                  willChange: 'transform',
                  transition: 'box-shadow 0.3s ease',
                  marginBottom: index < DOCTORS.length - 1 ? (isMobile ? '40px' : '72px') : '0px',
                }}
                className={cn(
                  'sticky w-full rounded-[24px] sm:rounded-[36px] p-4 sm:p-8 md:p-10 cursor-pointer group',
                  'border shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12),0_4px_16px_-4px_rgba(15,23,42,0.04)]',
                  'transition-all duration-300 overflow-hidden',
                  theme.cardBg,
                  theme.cardBorder
                )}
                onClick={() => onNavigate?.('/doctors')}
              >
                {/* Ambient Soft Glow Blob */}
                <div
                  className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl pointer-events-none opacity-60 transition-transform duration-700 group-hover:scale-125"
                  style={{ background: theme.glow }}
                />

                {/* Card Top Meta Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-slate-200/70">
                  <div className="flex items-center gap-2">
                    <span className={cn('text-[10px] sm:text-[11px] font-black uppercase tracking-wider px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full border shadow-2xs', theme.badgeBg)}>
                      {doc.department}
                    </span>
                    <span className="hidden sm:inline-block text-xs font-bold text-slate-400">
                      • {doc.experienceBadge}
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200/80 shadow-2xs">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-500 animate-pulse" />
                    <span>Online booking coming soon</span>
                  </div>
                </div>

                {/* Main Card Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
                  
                  {/* Left Column: Doctor Profile & Qualifications */}
                  <div className="lg:col-span-6 flex flex-col justify-between">
                    <div>
                      {/* Avatar & Name Header */}
                      <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                        <div
                          className={cn(
                            'w-12 h-12 sm:w-18 sm:h-18 rounded-xl sm:rounded-2xl bg-gradient-to-br text-white font-black text-xl sm:text-3xl flex items-center justify-center shadow-lg ring-2 sm:ring-4 shrink-0 transition-transform duration-300 group-hover:scale-105',
                            theme.avatarGrad,
                            theme.avatarRing
                          )}
                        >
                          {doc.initials}
                        </div>
                        <div>
                          <h3
                            className={cn(
                              'text-xl sm:text-3xl font-black text-hospital-primary tracking-tight transition-colors',
                              `group-hover:${theme.accentText}`
                            )}
                          >
                            {doc.name}
                          </h3>
                          <p className={cn('text-xs sm:text-sm font-bold leading-relaxed mt-0.5', theme.accentText)}>
                            {doc.role}
                          </p>
                        </div>
                      </div>

                      {/* Qualification Badges */}
                      <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 mb-3 sm:mb-4">
                        {doc.degrees.map((deg, dIdx) => (
                          <span
                            key={dIdx}
                            className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-white/90 text-slate-700 text-[11px] sm:text-xs font-black border border-slate-200/80 shadow-2xs"
                          >
                            {deg}
                          </span>
                        ))}
                        <span className={cn('px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg text-[11px] sm:text-xs font-bold border shadow-2xs', theme.badgeBg)}>
                          {doc.regNo}
                        </span>
                      </div>

                      {/* Leadership Highlight Box */}
                      <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/90 border border-slate-200/80 text-slate-600 text-xs sm:text-sm leading-relaxed shadow-2xs">
                        <strong className="text-slate-800 block mb-0.5 sm:mb-1 font-black">
                          {doc.experienceBadge}
                        </strong>
                        <span className="line-clamp-2 sm:line-clamp-none">{doc.experienceDesc}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Clinical Specializations & Action */}
                  <div className="lg:col-span-6 flex flex-col justify-between h-full bg-white/80 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-slate-200/80 shadow-2xs">
                    <div>
                      <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-widest text-slate-400 block mb-2 sm:mb-3">
                        Clinical Specializations & Key Focus
                      </span>

                      <div className="space-y-1.5 sm:space-y-2.5 mb-4 sm:mb-6">
                        {doc.specialties.map((spec, sIdx) => (
                          <div key={sIdx} className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-700">
                            <CheckCircle2 className={cn('w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0', theme.accentText)} />
                            <span>{spec}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Details & CTAs */}
                    <div className="pt-4 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-col text-xs text-slate-500 font-medium">
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          <span>{doc.opdSchedule}</span>
                        </div>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          <span>{doc.suite}</span>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider group-hover:underline">
                        <span className={theme.accentText}>View Clinical Profile</span>
                        <span className={cn('w-8 h-8 rounded-full flex items-center justify-center text-white shadow-xs transition-transform duration-300 group-hover:translate-x-1', theme.accentBg)}>
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>

                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
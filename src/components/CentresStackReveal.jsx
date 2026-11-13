"use client";

import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Heart,
  Baby,
  Sparkles,
  Stethoscope,
  ArrowRight,
  CheckCircle2,
  Users,
  ShieldCheck
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const CENTRES_DATA = [
  {
    id: 'maternal-fetal',
    number: '01',
    category: 'Maternal Care',
    stripLabel: 'Maternal Care',
    title: 'Maternal & Fetal Medicine',
    tagline: 'Tertiary High-Risk Obstetrics & Intrauterine Care',
    desc: 'Dedicated comprehensive care for high-risk pregnancies, fetal medicine interventions, targeted 4D anomaly scans, and painless physiological birth in private LDR suites.',
    highlights: [
      'Targeted Anomaly Scan & Genetic Screening',
      'LDR Birthing Suites with Hydrotherapy',
      'Continuous Wireless Fetal Telemetry',
      '24/7 Dedicated In-House Obstetricians',
    ],
    doctors: 'Dr. Sabitha Ramineni (19+ Yrs) · Dr. Vennela Kanuri',
    suite: 'Level 2, Birthing Pavilion',
    icon: Heart,
    solidBg: '#0284c7',
    theme: {
      bgGradient: 'bg-gradient-to-br from-[#0284c7] via-[#0369a1] to-[#0c4a6e]',
      stripHover: 'hover:bg-white/10',
      badgeBg: 'bg-white/15 text-sky-100 border-white/20',
      accentText: 'text-sky-300',
      cardBorder: 'border-sky-400/30',
      btnBg: 'bg-white text-hospital-azure hover:bg-sky-50 shadow-md',
      pillBg: 'bg-sky-950/40 border-sky-400/20 text-sky-100',
      tabPillActive: 'bg-[#0284c7] text-white border-sky-400 shadow-sm',
      tabPillInactive: 'bg-white/80 text-slate-600 hover:text-hospital-azure hover:bg-white',
    },
  },
  {
    id: 'neonatology',
    number: '02',
    category: 'Critical Newborn',
    stripLabel: 'Neonatology',
    title: 'Neonatology & Pediatric Critical Care',
    tagline: '24/7 Level-III Tertiary NICU & PICU Center',
    desc: 'Advanced intensive care leadership for extreme premature infants (<1000g), high-frequency oscillatory ventilation, neonatal resuscitation, and specialized developmental milestone follow-up.',
    highlights: [
      'Level-III Tertiary NICU with HEPA Air',
      'Dedicated Neonatal Emergency Resuscitation',
      'IAP Vaccination & Milestones Desk',
      'Pediatric Emergency Care 24/7',
    ],
    doctors: 'Dr. U. T. Gita Meghana (Fellowship in Neonatology)',
    suite: 'Level 1, NICU Complex',
    icon: Baby,
    solidBg: '#d97706',
    theme: {
      bgGradient: 'bg-gradient-to-br from-[#d97706] via-[#b45309] to-[#78350f]',
      stripHover: 'hover:bg-white/10',
      badgeBg: 'bg-white/15 text-amber-100 border-white/20',
      accentText: 'text-amber-200',
      cardBorder: 'border-amber-400/30',
      btnBg: 'bg-white text-amber-800 hover:bg-amber-50 shadow-md',
      pillBg: 'bg-amber-950/40 border-amber-400/20 text-amber-100',
      tabPillActive: 'bg-[#d97706] text-white border-amber-400 shadow-sm',
      tabPillInactive: 'bg-white/80 text-slate-600 hover:text-amber-600 hover:bg-white',
    },
  },
  {
    id: 'fertility',
    number: '03',
    category: 'Reproductive Care',
    stripLabel: 'Fertility Care',
    title: 'Fertility & Reproductive Medicine',
    tagline: 'Scientific Compassion & Assisted Conception',
    desc: 'Advanced reproductive solutions, compassionate pre-conception guidance, ovulation induction, IUI, and personalized adolescent PCOS & hormonal health management.',
    highlights: [
      'Comprehensive Infertility Workup & IUI',
      'PCOS & Hormonal Endocrine Wellness',
      '3D Pelvic Saline Infusion Sonography',
      'Gentle Physiological Birthing Guidance',
    ],
    doctors: 'Dr. Vennela Kanuri (MS OBG, Fertility Specialist)',
    suite: 'Level 3, Fertility Suite',
    icon: Sparkles,
    solidBg: '#e11d48',
    theme: {
      bgGradient: 'bg-gradient-to-br from-[#e11d48] via-[#be123c] to-[#881337]',
      stripHover: 'hover:bg-white/10',
      badgeBg: 'bg-white/15 text-rose-100 border-white/20',
      accentText: 'text-rose-200',
      cardBorder: 'border-rose-400/30',
      btnBg: 'bg-white text-hospital-rose hover:bg-rose-50 shadow-md',
      pillBg: 'bg-rose-950/40 border-rose-400/20 text-rose-100',
      tabPillActive: 'bg-[#e11d48] text-white border-rose-400 shadow-sm',
      tabPillInactive: 'bg-white/80 text-slate-600 hover:text-rose-600 hover:bg-white',
    },
  },
  {
    id: 'laparoscopic-surgery',
    number: '04',
    category: 'Surgical Excellence',
    stripLabel: 'Surgical Care',
    title: 'Minimally Invasive Gynae Surgery',
    tagline: 'Keyhole Laparoscopy & Cosmetic Gynaecology',
    desc: 'State-of-the-art keyhole laparoscopic and hysteroscopic surgeries for fibroids, ovarian cysts, endometriosis, and cosmetic pelvic floor rejuvenation with rapid same-day recovery.',
    highlights: [
      '3D High-Definition Gynae Laparoscopy',
      'Cosmetic Gynaecology & Pelvic Health',
      'Day-Care Hysteroscopic Procedures',
      'Zero-Infection Modular Laminar OTs',
    ],
    doctors: 'Dr. Sabitha Ramineni (FMAS) · Dr. Vennela Kanuri (FMAS)',
    suite: 'Level 2, Surgical Complex',
    icon: Stethoscope,
    solidBg: '#059669',
    theme: {
      bgGradient: 'bg-gradient-to-br from-[#059669] via-[#047857] to-[#064e3b]',
      stripHover: 'hover:bg-white/10',
      badgeBg: 'bg-white/15 text-emerald-100 border-white/20',
      accentText: 'text-emerald-200',
      cardBorder: 'border-emerald-400/30',
      btnBg: 'bg-white text-emerald-800 hover:bg-emerald-50 shadow-md',
      pillBg: 'bg-emerald-950/40 border-emerald-400/20 text-emerald-100',
      tabPillActive: 'bg-[#059669] text-white border-emerald-400 shadow-sm',
      tabPillInactive: 'bg-white/80 text-slate-600 hover:text-emerald-600 hover:bg-white',
    },
  },
];

function clamp(v, min, max) {
  return Math.min(Math.max(v, min), max);
}

function easeOutCubic(x) {
  return 1 - Math.pow(1 - x, 3);
}

export default function CentresStackReveal({ onNavigate }) {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  
  // Panel outer containers
  const panel1Ref = useRef(null);
  const panel2Ref = useRef(null);
  const panel3Ref = useRef(null);

  // Panel inner contents (faded out when covered to eliminate ghosting/overlap)
  const content0Ref = useRef(null);
  const content1Ref = useRef(null);
  const content2Ref = useRef(null);
  const content3Ref = useRef(null);

  const [activePanel, setActivePanel] = useState(0);

  // Responsive sliver strip width (leaves visible color edge of preceding panels)
  const [sliverWidth, setSliverWidth] = useState(64);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setSliverWidth(24);
      } else if (window.innerWidth < 1024) {
        setSliverWidth(48);
      } else {
        setSliverWidth(64);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Jump smoothly to specific panel when clicking its strip or tab
  const jumpToPanel = useCallback((index) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY;
    const scrollableDist = rect.height - window.innerHeight;
    const stickyOffset = window.innerWidth >= 640 ? 96 : 80;

    // Targets: Panel 0 -> 0.04, Panel 1 -> 0.40, Panel 2 -> 0.74, Panel 3 -> 0.98
    const targetProgress = index === 0 ? 0.04 : index === 1 ? 0.40 : index === 2 ? 0.74 : 0.98;
    const targetY = trackTop - stickyOffset + targetProgress * scrollableDist;

    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: 'smooth',
    });
  }, []);

  useEffect(() => {
    let animId;
    let isIntersecting = true;

    // Sleep when off-screen to guarantee 120fps throughout page
    const observer = new IntersectionObserver(
      ([entry]) => {
        isIntersecting = entry.isIntersecting;
      },
      { threshold: 0.01, rootMargin: '250px 0px 250px 0px' }
    );

    if (trackRef.current) {
      observer.observe(trackRef.current);
    }

    const updatePanels = () => {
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

      // Determine active panel indicator: 0 -> 1 -> 2 -> 3
      const newActive = p < 0.25 ? 0 : p < 0.58 ? 1 : p < 0.88 ? 2 : 3;
      setActivePanel((prev) => (prev !== newActive ? newActive : prev));

      // -------------------------------------------------------------
      // PANEL 1 SLIDE (enters between p = 0.12 and 0.36)
      // -------------------------------------------------------------
      const t1 = clamp((p - 0.12) / 0.24, 0, 1);
      const e1 = easeOutCubic(t1);
      const x1 = (1 - e1) * 100;

      if (panel1Ref.current) {
        if (p < 0.10) {
          panel1Ref.current.style.visibility = 'hidden';
          panel1Ref.current.style.transform = 'translate3d(100%, 0, 0)';
        } else {
          panel1Ref.current.style.visibility = 'visible';
          panel1Ref.current.style.transform = `translate3d(${x1}%, 0, 0)`;
        }
      }

      // Hide Panel 0's main content as Panel 1 slides in (Zero text overlap)
      if (content0Ref.current) {
        const op0 = clamp(1 - t1 * 2.0, 0, 1);
        content0Ref.current.style.opacity = op0.toFixed(3);
        content0Ref.current.style.visibility = (op0 <= 0.02 || p >= 0.25) ? 'hidden' : 'visible';
      }

      // -------------------------------------------------------------
      // PANEL 2 SLIDE (enters between p = 0.46 and 0.70)
      // -------------------------------------------------------------
      const t2 = clamp((p - 0.46) / 0.24, 0, 1);
      const e2 = easeOutCubic(t2);
      const x2 = (1 - e2) * 100;

      if (panel2Ref.current) {
        if (p < 0.44) {
          panel2Ref.current.style.visibility = 'hidden';
          panel2Ref.current.style.transform = 'translate3d(100%, 0, 0)';
        } else {
          panel2Ref.current.style.visibility = 'visible';
          panel2Ref.current.style.transform = `translate3d(${x2}%, 0, 0)`;
        }
      }

      // Hide Panel 1's main content as Panel 2 slides in
      if (content1Ref.current) {
        const op1 = clamp(1 - t2 * 2.0, 0, 1);
        content1Ref.current.style.opacity = op1.toFixed(3);
        content1Ref.current.style.visibility = (op1 <= 0.02 || p >= 0.58) ? 'hidden' : 'visible';
      }

      // -------------------------------------------------------------
      // PANEL 3 SLIDE (enters between p = 0.76 and 0.96)
      // -------------------------------------------------------------
      const t3 = clamp((p - 0.76) / 0.20, 0, 1);
      const e3 = easeOutCubic(t3);
      const x3 = (1 - e3) * 100;

      if (panel3Ref.current) {
        if (p < 0.74) {
          panel3Ref.current.style.visibility = 'hidden';
          panel3Ref.current.style.transform = 'translate3d(100%, 0, 0)';
        } else {
          panel3Ref.current.style.visibility = 'visible';
          panel3Ref.current.style.transform = `translate3d(${x3}%, 0, 0)`;
        }
      }

      // Hide Panel 2's main content as Panel 3 slides in
      if (content2Ref.current) {
        const op2 = clamp(1 - t3 * 2.0, 0, 1);
        content2Ref.current.style.opacity = op2.toFixed(3);
        content2Ref.current.style.visibility = (op2 <= 0.02 || p >= 0.88) ? 'hidden' : 'visible';
      }

      if (content3Ref.current) {
        content3Ref.current.style.opacity = '1';
        content3Ref.current.style.visibility = 'visible';
      }
    };

    const handleScroll = () => {
      cancelAnimationFrame(animId);
      animId = requestAnimationFrame(updatePanels);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    updatePanels();

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div
      ref={trackRef}
      className="relative w-full"
      style={{ height: '280vh' }}
    >
      {/* Pinned Sticky Stage under Navigation */}
      <div
        ref={stageRef}
        className="sticky top-20 sm:top-24 h-[calc(100vh-80px)] sm:h-[calc(100vh-96px)] flex flex-col justify-start items-center pt-2 sm:pt-4 pb-6 overflow-visible select-none"
      >
        
        {/* Section Header */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 sm:mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-hospital-azure text-xs font-black tracking-widest uppercase mb-2 shadow-2xs font-sans">
              <Sparkles className="w-3.5 h-3.5 text-hospital-azure" />
              <span>Tertiary Clinical Specialties</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-hospital-primary tracking-tight font-sans">
              Our Centres of Excellence
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            {/* Quick Navigation Tabs for the 4 Centres */}
            <div className="hidden md:flex items-center gap-1.5 p-1 rounded-full bg-slate-100/90 border border-slate-200/80 text-xs">
              {CENTRES_DATA.map((c, i) => (
                <button
                  key={c.id}
                  onClick={() => jumpToPanel(i)}
                  className={cn(
                    'px-3.5 py-1.5 rounded-full font-bold transition-all duration-300 cursor-pointer text-xs font-sans',
                    activePanel === i ? c.theme.tabPillActive : c.theme.tabPillInactive
                  )}
                >
                  {c.number} {c.stripLabel}
                </button>
              ))}
            </div>

            <button
              onClick={() => onNavigate?.('/centres')}
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-300 hover:border-hospital-azure bg-white text-slate-800 hover:text-hospital-azure font-bold text-xs uppercase tracking-wider shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer font-sans"
            >
              <span>View all 7</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* =============================================================
            FRAMER "STACK REVEAL SCROLL" CONTAINER (Russet Supply Style)
            Panels slide in from right, leaving thin visible sliver strips!
            ============================================================= */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto h-[480px] sm:h-[510px] md:h-[530px] relative overflow-hidden rounded-[32px] sm:rounded-[38px] shadow-[0_25px_60px_-15px_rgba(15,23,42,0.25)] border border-slate-200/80">
          
          {/* PANEL 0 (Maternal & Fetal Medicine) - Base Panel (zIndex: 10) */}
          <div
            style={{
              zIndex: 10,
              backgroundColor: CENTRES_DATA[0].solidBg,
              isolation: 'isolate',
            }}
            className={cn(
              'absolute inset-0 w-full h-full text-white flex overflow-hidden',
              CENTRES_DATA[0].theme.bgGradient
            )}
          >
            {/* Left Sliver Strip for Panel 0 */}
            <div
              onClick={() => jumpToPanel(0)}
              style={{ width: `${sliverWidth}px` }}
              className="h-full flex flex-col items-center justify-between py-4 sm:py-6 cursor-pointer border-r border-white/20 bg-black/10 hover:bg-white/10 transition-colors z-20 shrink-0 select-none"
              title="Click to view Maternal & Fetal Medicine"
            >
              <span className="text-xs sm:text-xl font-black text-white tracking-tighter font-sans">
                01
              </span>
              <span
                style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                className="hidden sm:inline-block text-[10px] sm:text-xs font-black uppercase tracking-widest text-white/90 whitespace-nowrap font-sans"
              >
                Maternal Care
              </span>
              <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-200" />
            </div>

            {/* Panel 0 Main Content (Faded when covered) */}
            <div
              ref={content0Ref}
              className="flex-1 h-full p-3.5 sm:p-10 md:p-12 overflow-hidden transition-opacity duration-200"
            >
              <PanelContent
                centre={CENTRES_DATA[0]}
                onNavigate={onNavigate}
              />
            </div>
          </div>

          {/* PANEL 1 (Neonatology) - Slides in from right over Panel 0 (zIndex: 20) */}
          <div
            ref={panel1Ref}
            style={{
              zIndex: 20,
              backgroundColor: CENTRES_DATA[1].solidBg,
              isolation: 'isolate',
              left: `${sliverWidth}px`,
              willChange: 'transform',
              boxShadow: '-20px 0 45px -5px rgba(0, 0, 0, 0.45)',
            }}
            className={cn(
              'absolute inset-y-0 right-0 h-full text-white flex overflow-hidden border-l border-white/20',
              CENTRES_DATA[1].theme.bgGradient
            )}
          >
            {/* Left Sliver Strip for Panel 1 */}
            <div
              onClick={(e) => {
                e.stopPropagation();
                jumpToPanel(1);
              }}
              style={{ width: `${sliverWidth}px` }}
              className="h-full flex flex-col items-center justify-between py-4 sm:py-6 cursor-pointer border-r border-white/20 bg-black/10 hover:bg-white/10 transition-colors z-20 shrink-0 select-none"
              title="Click to view Neonatology"
            >
              <span className="text-xs sm:text-xl font-black text-white tracking-tighter font-sans">
                02
              </span>
              <span
                style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                className="hidden sm:inline-block text-[10px] sm:text-xs font-black uppercase tracking-widest text-white/90 whitespace-nowrap font-sans"
              >
                Neonatology
              </span>
              <Baby className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-200" />
            </div>

            {/* Panel 1 Main Content (Faded when covered) */}
            <div
              ref={content1Ref}
              className="flex-1 h-full p-3.5 sm:p-10 md:p-12 overflow-hidden transition-opacity duration-200"
            >
              <PanelContent
                centre={CENTRES_DATA[1]}
                onNavigate={onNavigate}
              />
            </div>
          </div>

          {/* PANEL 2 (Fertility & Reproductive) - Slides in over Panel 1 (zIndex: 30) */}
          <div
            ref={panel2Ref}
            style={{
              zIndex: 30,
              backgroundColor: CENTRES_DATA[2].solidBg,
              isolation: 'isolate',
              left: `${sliverWidth * 2}px`,
              willChange: 'transform',
              boxShadow: '-20px 0 45px -5px rgba(0, 0, 0, 0.5)',
            }}
            className={cn(
              'absolute inset-y-0 right-0 h-full text-white flex overflow-hidden border-l border-white/20',
              CENTRES_DATA[2].theme.bgGradient
            )}
          >
            {/* Left Sliver Strip for Panel 2 */}
            <div
              onClick={(e) => {
                e.stopPropagation();
                jumpToPanel(2);
              }}
              style={{ width: `${sliverWidth}px` }}
              className="h-full flex flex-col items-center justify-between py-4 sm:py-6 cursor-pointer border-r border-white/20 bg-black/10 hover:bg-white/10 transition-colors z-20 shrink-0 select-none"
              title="Click to view Fertility & Reproductive Medicine"
            >
              <span className="text-xs sm:text-xl font-black text-white tracking-tighter font-sans">
                03
              </span>
              <span
                style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                className="hidden sm:inline-block text-[10px] sm:text-xs font-black uppercase tracking-widest text-white/90 whitespace-nowrap font-sans"
              >
                Fertility Care
              </span>
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-200" />
            </div>

            {/* Panel 2 Main Content (Faded when covered) */}
            <div
              ref={content2Ref}
              className="flex-1 h-full p-3.5 sm:p-10 md:p-12 overflow-hidden transition-opacity duration-200"
            >
              <PanelContent
                centre={CENTRES_DATA[2]}
                onNavigate={onNavigate}
              />
            </div>
          </div>

          {/* PANEL 3 (Minimally Invasive Surgery) - Slides in over Panel 2 (zIndex: 40) */}
          <div
            ref={panel3Ref}
            style={{
              zIndex: 40,
              backgroundColor: CENTRES_DATA[3].solidBg,
              isolation: 'isolate',
              left: `${sliverWidth * 3}px`,
              willChange: 'transform',
              boxShadow: '-20px 0 50px -5px rgba(0, 0, 0, 0.55)',
            }}
            className={cn(
              'absolute inset-y-0 right-0 h-full text-white flex overflow-hidden border-l border-white/20',
              CENTRES_DATA[3].theme.bgGradient
            )}
          >
            {/* Left Sliver Strip for Panel 3 */}
            <div
              onClick={(e) => {
                e.stopPropagation();
                jumpToPanel(3);
              }}
              style={{ width: `${sliverWidth}px` }}
              className="h-full flex flex-col items-center justify-between py-4 sm:py-6 cursor-pointer border-r border-white/20 bg-black/10 hover:bg-white/10 transition-colors z-20 shrink-0 select-none"
              title="Click to view Minimally Invasive Gynae Surgery"
            >
              <span className="text-xs sm:text-xl font-black text-white tracking-tighter font-sans">
                04
              </span>
              <span
                style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                className="hidden sm:inline-block text-[10px] sm:text-xs font-black uppercase tracking-widest text-white/90 whitespace-nowrap font-sans"
              >
                Surgical Care
              </span>
              <Stethoscope className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-200" />
            </div>

            {/* Panel 3 Main Content */}
            <div
              ref={content3Ref}
              className="flex-1 h-full p-3.5 sm:p-10 md:p-12 overflow-hidden transition-opacity duration-200"
            >
              <PanelContent
                centre={CENTRES_DATA[3]}
                onNavigate={onNavigate}
              />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

/**
 * Reusable Rich Panel Content Layout
 */
function PanelContent({ centre, onNavigate }) {
  const Icon = centre.icon;
  const { theme } = centre;

  return (
    <div className="relative h-full flex flex-col justify-between select-none">
      
      {/* Top Meta Bar */}
      <div>
        <div className="flex items-center justify-between mb-2 sm:mb-4">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white/20 backdrop-blur-md text-white flex items-center justify-center shadow-md border border-white/30 shrink-0">
              <Icon className="w-4 h-4 sm:w-7 sm:h-7" />
            </div>
            <div className="min-w-0">
              <span className={cn('inline-block text-[9px] sm:text-xs font-black uppercase tracking-wider px-2 sm:px-3 py-0.5 sm:py-1 rounded-full border shadow-2xs font-sans truncate', theme.badgeBg)}>
                {centre.category}
              </span>
              <div className="text-[9px] sm:text-[11px] font-bold text-white/80 uppercase tracking-widest mt-0.5 font-sans truncate">
                {centre.tagline}
              </div>
            </div>
          </div>

          <span className="text-3xl sm:text-6xl md:text-7xl font-black text-white/20 font-mono tracking-tighter select-none shrink-0">
            {centre.number}
          </span>
        </div>

        {/* Headline & Description */}
        <h3 className="text-xl sm:text-3xl md:text-4xl font-black tracking-tight text-white mb-1.5 sm:mb-2 font-sans leading-tight">
          {centre.title}
        </h3>
        <p className="text-white/85 text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl font-sans line-clamp-2 sm:line-clamp-none">
          {centre.desc}
        </p>
      </div>

      {/* Middle: 4 Key Clinical Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2.5 my-1.5 sm:my-3">
        {centre.highlights.map((h, i) => (
          <div
            key={i}
            className={cn(
              'flex items-center gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2.5 rounded-xl border text-[11px] sm:text-sm font-semibold backdrop-blur-xs font-sans',
              theme.pillBg
            )}
          >
            <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-white/90" />
            <span className="truncate">{h}</span>
          </div>
        ))}
      </div>

      {/* Bottom Footer: Lead Consultants & CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 pt-2.5 sm:pt-3 border-t border-white/20">
        <div className="flex items-center gap-2 text-[11px] sm:text-sm font-medium text-white/90 font-sans min-w-0">
          <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/70 shrink-0" />
          <span className="truncate">{centre.doctors}</span>
          <span className="hidden md:inline text-white/40">•</span>
          <span className="hidden md:inline text-white/80 text-xs font-sans">{centre.suite}</span>
        </div>

        <button
          onClick={() => onNavigate?.('/centres')}
          className={cn(
            'group inline-flex items-center gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full font-black text-[11px] sm:text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer self-start sm:self-auto font-sans shadow-md',
            theme.btnBg
          )}
        >
          <span>Explore Centre</span>
          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

    </div>
  );
}

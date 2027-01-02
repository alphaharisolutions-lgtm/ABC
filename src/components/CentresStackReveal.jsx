"use client";

import React, { useRef, useState } from 'react';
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
import { clamp, scrollToPin, usePinProgress, useMediaQuery, useShortScreen } from '@/lib/pin';
import FitBox from './FitBox';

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

function easeOutCubic(x) {
  return 1 - Math.pow(1 - x, 3);
}

const PANEL_ENTRY = [null, [0.12, 0.24], [0.46, 0.24], [0.76, 0.2]]; // scroll progress at which each panel starts sliding in, and for how long

export default function CentresStackReveal({ onNavigate }) {
  return useShortScreen() ? <CentresList onNavigate={onNavigate} /> : <PinnedCentres onNavigate={onNavigate} />;
}

function CentresHeader({ onNavigate, children }) {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-end justify-between gap-3 sm:gap-4">
      <div>
        <div className="short:hidden inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-hospital-azure text-[11px] sm:text-xs font-black tracking-widest uppercase mb-2 whitespace-nowrap">
          <Sparkles className="w-3.5 h-3.5 text-hospital-azure" />
          <span>Tertiary Clinical Specialties</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-black text-hospital-primary tracking-tight leading-tight">
          Our Centres of Excellence
        </h2>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        {children}
        <button
          onClick={() => onNavigate?.('/centres')}
          className="group inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full border border-slate-300 hover:border-hospital-azure bg-white text-slate-800 hover:text-hospital-azure font-bold text-[11px] sm:text-xs uppercase tracking-wider whitespace-nowrap hover:shadow-md transition-all duration-300 cursor-pointer"
        >
          <span>View all 7</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}

function CentresList({ onNavigate }) {
  return (
    <>
      <CentresHeader onNavigate={onNavigate} />
      <div className="mt-6 px-4 sm:px-6 grid gap-5">
        {CENTRES_DATA.map((centre) => (
          <div key={centre.id} className={cn('rounded-[28px] p-7 text-white', centre.theme.bgGradient)}>
            <PanelContent centre={centre} onNavigate={onNavigate} />
          </div>
        ))}
      </div>
    </>
  );
}

function PinnedCentres({ onNavigate }) {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const panelRefs = useRef([]);
  const contentRefs = useRef([]);
  const [activePanel, setActivePanel] = useState(0);

  // Width of the strip each covered panel leaves showing
  const phone = useMediaQuery('(max-width: 639px)');
  const tablet = useMediaQuery('(max-width: 1023px)');
  const sliver = phone ? 24 : tablet ? 48 : 64;

  usePinProgress(trackRef, stageRef, (p) => {
    setActivePanel(p < 0.25 ? 0 : p < 0.58 ? 1 : p < 0.88 ? 2 : 3);
    for (let i = 1; i < CENTRES_DATA.length; i++) {
      const [start, length] = PANEL_ENTRY[i];
      const t = clamp((p - start) / length, 0, 1);
      const panel = panelRefs.current[i];
      panel.style.visibility = t > 0 ? 'visible' : 'hidden';
      panel.style.transform = `translate3d(${((1 - easeOutCubic(t)) * 100).toFixed(2)}%, 0, 0)`;
      // The covered panel's text fades out, so the two never overlap
      const covered = contentRefs.current[i - 1];
      const opacity = clamp(1 - t * 2, 0, 1);
      covered.style.opacity = opacity.toFixed(3);
      covered.style.visibility = opacity <= 0.02 ? 'hidden' : '';
    }
  });

  const jumpToPanel = (index) => scrollToPin(trackRef.current, stageRef.current, [0.04, 0.4, 0.74, 0.98][index]);

  return (
    <div ref={trackRef} className="relative w-full" style={{ height: '280vh' }}>
      <div ref={stageRef} className="pin-stage flex flex-col gap-4 sm:gap-6 pt-2 sm:pt-4 select-none">
        <CentresHeader onNavigate={onNavigate}>
          <div className="hidden xl:flex items-center gap-1.5 p-1 rounded-full bg-slate-100/90 border border-slate-200/80">
            {CENTRES_DATA.map((c, i) => (
              <button
                key={c.id}
                onClick={() => jumpToPanel(i)}
                className={cn(
                  'px-3.5 py-1.5 rounded-full font-bold transition-colors duration-300 cursor-pointer text-xs whitespace-nowrap',
                  activePanel === i ? c.theme.tabPillActive : c.theme.tabPillInactive
                )}
              >
                {c.number} {c.stripLabel}
              </button>
            ))}
          </div>
        </CentresHeader>

        <FitBox>
          <div className="max-w-[calc(80rem*var(--fit,1))] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative h-[490px] sm:h-[510px] md:h-[530px] overflow-hidden rounded-[28px] sm:rounded-[38px] shadow-[0_25px_60px_-15px_rgba(15,23,42,0.25)] border border-slate-200/80">
              {CENTRES_DATA.map((centre, i) => {
                const Icon = centre.icon;
                return (
                  <div
                    key={centre.id}
                    ref={(el) => (panelRefs.current[i] = el)}
                    style={{
                      zIndex: 10 + i * 10,
                      left: `${sliver * i}px`,
                      backgroundColor: centre.solidBg,
                      willChange: i ? 'transform' : undefined,
                      boxShadow: i ? '-12px 0 30px -5px rgba(0, 0, 0, 0.4)' : undefined,
                    }}
                    className={cn('absolute inset-y-0 right-0 text-white flex overflow-hidden', i > 0 && 'border-l border-white/20', centre.theme.bgGradient)}
                  >
                    <button
                      type="button"
                      onClick={() => jumpToPanel(i)}
                      style={{ width: `${sliver}px` }}
                      className="h-full flex flex-col items-center justify-between py-4 sm:py-6 cursor-pointer border-r border-white/20 bg-black/10 hover:bg-white/10 transition-colors shrink-0"
                      aria-label={`Show ${centre.title}`}
                    >
                      <span className="text-xs sm:text-xl font-black tracking-tighter">{centre.number}</span>
                      <span
                        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                        className="hidden sm:inline-block text-xs font-black uppercase tracking-widest text-white/90 whitespace-nowrap"
                      >
                        {centre.stripLabel}
                      </span>
                      <Icon className={cn('w-3.5 h-3.5 sm:w-4 sm:h-4', centre.theme.accentText)} />
                    </button>

                    <div ref={(el) => (contentRefs.current[i] = el)} className="flex-1 min-w-0 h-full p-3.5 sm:p-8 lg:p-12">
                      <PanelContent centre={centre} onNavigate={onNavigate} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </FitBox>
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
            <div className="w-9 h-9 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white/20 text-white flex items-center justify-center shadow-md border border-white/30 shrink-0">
              <Icon className="w-4 h-4 sm:w-7 sm:h-7" />
            </div>
            <div className="min-w-0">
              <span className={cn('inline-block text-[9px] sm:text-xs font-black uppercase tracking-wider px-2 sm:px-3 py-0.5 sm:py-1 rounded-full border shadow-2xs font-sans truncate', theme.badgeBg)}>
                {centre.category}
              </span>
              <div className="text-[9px] sm:text-[11px] font-bold text-white/80 uppercase tracking-wider sm:tracking-widest mt-0.5 font-sans">
                {centre.tagline}
              </div>
            </div>
          </div>

          <span className="text-3xl sm:text-6xl md:text-7xl font-black text-white/20 font-mono tracking-tighter select-none shrink-0">
            {centre.number}
          </span>
        </div>

        {/* Headline & Description */}
        <h3 className="text-lg sm:text-3xl lg:text-4xl font-black tracking-tight text-white mb-1.5 sm:mb-2 font-sans leading-tight">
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
              'flex items-center gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2.5 rounded-xl border text-[11px] sm:text-sm font-semibold font-sans',
              theme.pillBg
            )}
          >
            <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-white/90" />
            <span className="leading-snug">{h}</span>
          </div>
        ))}
      </div>

      {/* Bottom Footer: Lead Consultants & CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 pt-2.5 sm:pt-3 border-t border-white/20">
        <div className="flex items-center gap-2 text-[11px] sm:text-sm font-medium text-white/90 font-sans min-w-0">
          <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/70 shrink-0" />
          <span>{centre.doctors}</span>
          <span className="hidden lg:inline text-white/40">•</span>
          <span className="hidden lg:inline text-white/80 text-xs font-sans">{centre.suite}</span>
        </div>

        <button
          onClick={() => onNavigate?.('/centres')}
          className={cn(
            'group inline-flex items-center gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full font-black text-[11px] sm:text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto font-sans shadow-md',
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

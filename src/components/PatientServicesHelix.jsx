"use client";

import React, { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  Clock,
  FileText,
  Building,
  CreditCard,
  FlaskConical,
  Pill,
  Camera,
  MessageSquare,
  Navigation as NavigationIcon,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { clamp, scrollToPin, usePinProgress, useMediaQuery, useShortScreen } from '@/lib/pin';
import FitBox from './FitBox';

export const PATIENT_SERVICES = [
  {
    id: 'doctor-opd',
    number: '01',
    title: 'Doctor Availability & Booking',
    category: 'Outpatient Care',
    tagline: 'Senior Consultant Clinic Schedules',
    desc: 'Instant daily OPD schedules for senior obstetricians, fetal medicine specialists, and pediatricians with guaranteed zero-wait appointments.',
    timings: 'OPD: Mon–Sat • 10:00 AM – 6:00 PM',
    badge: 'Real-Time Slots',
    path: '/contact',
    actionText: 'Book Consultation',
    icon: Calendar,
    accent: '#0284c7', // Sky Azure
    accentBg: 'bg-blue-50 text-hospital-azure border-blue-200/90',
    iconGradient: 'from-[#0284c7] via-[#0369a1] to-[#0284c7]',
    glowColor: 'rgba(2, 132, 199, 0.28)',
    tagBg: 'bg-blue-50 text-hospital-azure border-blue-200/80',
    btnGradient: 'from-hospital-azure to-blue-600',
  },
  {
    id: 'registration',
    number: '02',
    title: 'Quick Patient Registration',
    category: 'Front Desk',
    tagline: '3-Minute Digital Check-In',
    desc: 'Rapid seamless registration at our central concierge desk. Carry prior scans or upload them digitally for immediate consultant access.',
    timings: 'Front Desk: 24/7 Round-the-Clock',
    badge: '3-Min Desk',
    path: '/patient-services',
    actionText: 'Registration Desk',
    icon: FileText,
    accent: '#0ea5e9', // Sky Cyan
    accentBg: 'bg-sky-50 text-sky-700 border-sky-200/90',
    iconGradient: 'from-sky-500 via-sky-600 to-blue-600',
    glowColor: 'rgba(14, 165, 233, 0.28)',
    tagBg: 'bg-sky-50 text-sky-700 border-sky-200/80',
    btnGradient: 'from-sky-600 to-blue-600',
  },
  {
    id: 'laboratory',
    number: '03',
    title: '24/7 Diagnostic Pathology',
    category: 'Clinical Lab',
    tagline: 'Automated Biochemistry & Hormones',
    desc: 'Fully automated biochemistry, hormonal analyzers, and emergency neonatal micro-sampling delivering critical test results in under 45 minutes.',
    timings: 'Lab Operations: 24/7 Continuous',
    badge: '45-Min STAT Lab',
    path: '/patient-services',
    actionText: 'Explore Diagnostics',
    icon: FlaskConical,
    accent: '#7c3aed', // Purple / Violet
    accentBg: 'bg-purple-50 text-purple-700 border-purple-200/90',
    iconGradient: 'from-purple-600 via-violet-600 to-indigo-600',
    glowColor: 'rgba(124, 58, 237, 0.28)',
    tagBg: 'bg-purple-50 text-purple-700 border-purple-200/80',
    btnGradient: 'from-purple-600 to-indigo-600',
  },
  {
    id: 'pharmacy',
    number: '04',
    title: '24/7 In-House Specialty Pharmacy',
    category: 'Dispensary',
    tagline: 'Maternal & Paediatric Formulas',
    desc: 'Stocked exclusively with temperature-monitored obstetric, fetal wellness, and pediatric formulations dispensing verified medicines right at bedside.',
    timings: 'Open 24/7 • In-House Ground Floor',
    badge: '100% Verified Stock',
    path: '/patient-services',
    actionText: 'Pharmacy Support',
    icon: Pill,
    accent: '#059669', // Emerald
    accentBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/90',
    iconGradient: 'from-emerald-500 via-emerald-600 to-teal-700',
    glowColor: 'rgba(5, 150, 105, 0.28)',
    tagBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    btnGradient: 'from-emerald-600 to-teal-700',
  },
  {
    id: 'radiology',
    number: '05',
    title: 'Radiology & 4D Fetal Ultrasound',
    category: 'Advanced Imaging',
    tagline: 'GE Voluson High-Definition HDlive',
    desc: 'Targeted congenital anomaly detection, color Doppler velocimetry, and realistic 4D HDlive fetal bonding scans performed by consultant radiologists.',
    timings: 'Daily Clinics by Appointment',
    badge: 'GE Voluson 4D',
    path: '/patient-services',
    actionText: 'Schedule Scan',
    icon: Camera,
    accent: '#e11d48', // Rose
    accentBg: 'bg-rose-50 text-hospital-rose border-rose-200/90',
    iconGradient: 'from-rose-500 via-rose-600 to-pink-700',
    glowColor: 'rgba(225, 29, 72, 0.28)',
    tagBg: 'bg-rose-50 text-hospital-rose border-rose-200/80',
    btnGradient: 'from-hospital-rose to-rose-700',
  },
  {
    id: 'insurance-tpa',
    number: '06',
    title: 'Insurance & Cashless TPA Desk',
    category: 'Financial Desk',
    tagline: 'Zero-Hassle Direct Approvals',
    desc: 'Dedicated corporate insurance coordinators facilitating instant cashless pre-authorization, Star Health, Medi Assist, and all government panels.',
    timings: 'TPA Desk: Mon–Sat • 9 AM – 7 PM',
    badge: 'Cashless Desk',
    path: '/patient-services',
    actionText: 'Check Coverage',
    icon: CreditCard,
    accent: '#d97706', // Amber
    accentBg: 'bg-amber-50 text-amber-700 border-amber-200/90',
    iconGradient: 'from-amber-500 via-amber-600 to-orange-600',
    glowColor: 'rgba(217, 119, 6, 0.28)',
    tagBg: 'bg-amber-50 text-amber-700 border-amber-200/80',
    btnGradient: 'from-amber-600 to-orange-600',
  },
  {
    id: 'emergency-ambulance',
    number: '07',
    title: '24/7 Emergency & Critical Triage',
    category: 'Urgent Care',
    tagline: 'Dedicated Obstetric & Neonatal Resuscitation',
    desc: 'Round-the-clock emergency obstetric triage, ready surgical suites, and dedicated neonatal transport coordination with regional 108 ambulance teams.',
    timings: 'Emergency: 24/7/365 Non-Stop',
    badge: 'Direct Hotline',
    path: '/contact',
    actionText: 'Emergency Hotline',
    icon: Clock,
    accent: '#dc2626', // Red
    accentBg: 'bg-red-50 text-red-700 border-red-200/90',
    iconGradient: 'from-red-500 via-red-600 to-rose-700',
    glowColor: 'rgba(220, 38, 38, 0.28)',
    tagBg: 'bg-red-50 text-red-700 border-red-200/80',
    btnGradient: 'from-red-600 to-rose-700',
  },
  {
    id: 'online-reports',
    number: '08',
    title: 'Digital Reports & Patient Portal',
    category: 'Health Records',
    tagline: 'Instant WhatsApp & Cloud Download',
    desc: 'Encrypted digital lab reports, ultrasound imaging reels, and clinical discharge summaries accessible on WhatsApp and our patient portal 24/7.',
    timings: 'Instant Cloud Sync',
    badge: 'Cloud Portal',
    path: '/patient-services',
    actionText: 'View Reports',
    icon: FileText,
    accent: '#0284c7', // Sky Azure
    accentBg: 'bg-sky-50 text-hospital-azure border-sky-200/90',
    iconGradient: 'from-sky-500 via-blue-600 to-cyan-600',
    glowColor: 'rgba(2, 132, 199, 0.28)',
    tagBg: 'bg-sky-50 text-hospital-azure border-sky-200/80',
    btnGradient: 'from-hospital-azure to-blue-600',
  },
  {
    id: 'health-packages',
    number: '09',
    title: 'Curated Maternity & Baby Packages',
    category: 'Care Plans',
    tagline: 'Transparent Fixed-Price Delivery',
    desc: 'All-inclusive physiological birthing packages, luxury LDR suites, pediatric first-year vaccination coverage, and post-natal lactation care.',
    timings: 'Brochure & Plan Guidance',
    badge: 'Zero Hidden Fees',
    path: '/packages',
    actionText: 'View Packages',
    icon: Building,
    accent: '#4f46e5', // Indigo
    accentBg: 'bg-indigo-50 text-indigo-700 border-indigo-200/90',
    iconGradient: 'from-indigo-500 via-indigo-600 to-blue-700',
    glowColor: 'rgba(79, 70, 229, 0.28)',
    tagBg: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
    btnGradient: 'from-indigo-600 to-blue-700',
  },
  {
    id: 'patient-concierge',
    number: '10',
    title: 'Care Concierge & Patient Experience',
    category: 'Patient Relations',
    tagline: 'Bedside Nursing & Comfort Support',
    desc: 'Dedicated patient welfare officers assisting your family from admission to discharge with room amenities, dietary plans, and bilingual support.',
    timings: 'Daily • 8:00 AM – 8:00 PM',
    badge: '1:1 Guidance',
    path: '/contact',
    actionText: 'Speak to Concierge',
    icon: MessageSquare,
    accent: '#0d9488', // Teal
    accentBg: 'bg-teal-50 text-teal-700 border-teal-200/90',
    iconGradient: 'from-teal-500 via-teal-600 to-emerald-700',
    glowColor: 'rgba(13, 148, 136, 0.28)',
    tagBg: 'bg-teal-50 text-teal-700 border-teal-200/80',
    btnGradient: 'from-teal-600 to-emerald-700',
  },
  {
    id: 'campus-navigation',
    number: '11',
    title: 'Hospital Campus & Wayfinding',
    category: 'Facility Map',
    tagline: 'Dedicated Parking & Wheelchair Access',
    desc: 'Conveniently located on Wyra Road, Khammam with valet parking, barrier-free wheelchair ramps, high-speed patient elevators, and family waiting lounges.',
    timings: 'Campus Accessible 24/7',
    badge: 'Wyra Road, Khammam',
    path: '/contact',
    actionText: 'Get Directions',
    icon: NavigationIcon,
    accent: '#2563eb', // Blue
    accentBg: 'bg-blue-50 text-blue-700 border-blue-200/90',
    iconGradient: 'from-blue-600 via-indigo-600 to-blue-700',
    glowColor: 'rgba(37, 99, 235, 0.28)',
    tagBg: 'bg-blue-50 text-blue-700 border-blue-200/80',
    btnGradient: 'from-blue-600 to-indigo-700',
  },
];

const NUM_CARDS = PATIENT_SERVICES.length;

export default function PatientServicesHelix({ onNavigate }) {
  return useShortScreen() ? <ServicesRow onNavigate={onNavigate} /> : <PinnedHelix onNavigate={onNavigate} />;
}

function ServicesHeader({ onNavigate }) {
  return (
    <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-30 flex items-end justify-between gap-3 sm:gap-4">
      <div>
        <div className="short:hidden inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/90 text-hospital-azure text-[11px] sm:text-xs font-black tracking-wider sm:tracking-widest uppercase mb-2 whitespace-nowrap">
          <Sparkles className="w-3.5 h-3.5 text-hospital-azure" />
          <span>Integrated Healthcare<span className="hidden sm:inline"> • 3D Helix Passage</span></span>
        </div>
        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-hospital-primary tracking-tight">
          Patient services
        </h2>
        <p className="hidden sm:block short:hidden text-slate-500 text-sm mt-1 max-w-lg">
          Explore our 11 integrated hospital services along the 3D helix. Scroll to move one by one, or click any card to focus.
        </p>
      </div>
      <button
        onClick={() => onNavigate?.('/patient-services')}
        className="group shrink-0 inline-flex items-center gap-2 px-4 py-2.5 sm:px-6 sm:py-3 rounded-full border border-slate-300 hover:border-hospital-azure bg-white text-slate-800 hover:text-hospital-azure font-bold text-[11px] sm:text-xs uppercase tracking-wider whitespace-nowrap hover:shadow-md transition-all duration-300 cursor-pointer"
      >
        <span>View all 11<span className="hidden sm:inline"> Services</span></span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-hospital-azure" />
      </button>
    </div>
  );
}

function ServicesRow({ onNavigate }) {
  return (
    <section className="py-12 bg-gradient-to-b from-[#fbfcfe] to-[#eef4fa] border-y border-slate-200/80">
      <ServicesHeader onNavigate={onNavigate} />
      <div className="mt-6 px-4 flex gap-4 overflow-x-auto snap-x scroll-px-4 pb-4">
        {PATIENT_SERVICES.map((service) => (
          <div key={service.id} className="w-[300px] shrink-0 snap-start rounded-3xl p-6 flex flex-col justify-between bg-white border border-slate-200">
            <ServiceCardContent service={service} isFront onNavigate={onNavigate} />
          </div>
        ))}
      </div>
    </section>
  );
}

function PinnedHelix({ onNavigate }) {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const motion = useRef({ current: 0, target: 0, raf: 0, last: 0 });
  const [activeIndex, setActiveIndex] = useState(0);

  const phone = useMediaQuery('(max-width: 639px)');
  const tablet = useMediaQuery('(max-width: 1023px)');
  const radius = phone ? 175 : tablet ? 260 : 350;
  const pitch = phone ? 75 : tablet ? 85 : 90;
  const angleStep = phone ? 0.66 : tablet ? 0.64 : 0.62;

  const place = (position, speedBend) => {
    setActiveIndex(clamp(Math.round(position), 0, NUM_CARDS - 1));
    cardRefs.current.forEach((el, i) => {
      const offset = i - position;
      const distance = Math.abs(offset);
      if (distance > 3.2) {
        el.style.visibility = 'hidden';
        return;
      }
      const angle = offset * angleStep;
      const x = radius * Math.sin(angle);
      const z = radius * (Math.cos(angle) - 1);
      const rotateY = -(angle * (180 / Math.PI) * 0.6);
      const rotateX = -offset * 2.5 + speedBend;
      const scale = clamp(1.06 - distance * 0.11, 0.72, 1.06);
      el.style.visibility = 'visible';
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${(offset * pitch).toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotateY.toFixed(1)}deg) rotateX(${rotateX.toFixed(1)}deg) rotateZ(${(Math.sin(angle) * 3).toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      el.style.opacity = clamp(1 - distance * 0.28, 0.14, 1).toFixed(3);
      el.style.zIndex = Math.round(100 + z * 0.15);
    });
  };
  const placeRef = useRef(place);
  placeRef.current = place;

  // The helix eases after the scroll, bending a little with speed; the loop sleeps once it has caught up
  const tick = (now) => {
    const m = motion.current;
    const dt = Math.min(50, now - m.last);
    m.last = now;
    const step = (m.target - m.current) * (1 - Math.exp(-dt / 90));
    const settled = Math.abs(m.target - m.current) < 0.001;
    m.current = settled ? m.target : m.current + step;
    placeRef.current(m.current, settled || !dt ? 0 : clamp(((step * 16.7) / dt) * 40, -12, 12));
    m.raf = settled ? 0 : requestAnimationFrame(tick);
  };

  usePinProgress(trackRef, stageRef, (p) => {
    const m = motion.current;
    m.target = p * (NUM_CARDS - 1);
    if (!m.raf) {
      m.last = performance.now();
      m.raf = requestAnimationFrame(tick);
    }
  });

  useEffect(() => {
    placeRef.current(motion.current.current, 0);
  }, [radius]);
  useEffect(() => {
    const m = motion.current;
    return () => {
      cancelAnimationFrame(m.raf);
      m.raf = 0;
    };
  }, []);

  const jumpToCard = (index) => scrollToPin(trackRef.current, stageRef.current, index / (NUM_CARDS - 1));

  return (
    <div
      ref={trackRef}
      className="relative w-full"
      style={{ height: '320vh' }}
    >
      {/* Pinned Sticky Stage under Navigation - LIGHT THEME */}
      <div
        ref={stageRef}
        className="pin-stage flex flex-col items-center pt-3 sm:pt-4 overflow-hidden select-none bg-gradient-to-b from-[#fbfcfe] via-[#f6f9fd] to-[#eef4fa] border-y border-slate-200/80"
      >
        
        {/* Soft Ambient Light Theme Orbs & Contours */}
        <div className="absolute top-1/4 -left-28 w-96 h-96 text-blue-100/50 glow pointer-events-none" />
        <div className="absolute bottom-1/4 -right-28 w-96 h-96 text-rose-100/40 glow pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_45%,rgba(2,132,199,0.06)_0%,transparent_65%)]" />

        {/* Polished Glass/Marble Floor Reflection Fade (Light Theme) */}
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-slate-100/90 via-slate-50/50 to-transparent pointer-events-none z-20 border-b border-slate-200/60" />

        <ServicesHeader onNavigate={onNavigate} />

        {/* =============================================================
            3D HELIX GALLERY CONTAINER (Passage by Alfredo Moscoso Style)
            Cards wind gracefully along the 3D corkscrew spiral
            ============================================================= */}
        <FitBox>
        <div
          className="relative w-full max-w-6xl mx-auto h-[430px] sm:h-[510px] flex items-center justify-center"
          style={{
            perspective: phone ? '850px' : '1150px',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Virtual Center Pivot where cards wind around */}
          <div
            className="relative w-0 h-0 flex items-center justify-center"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {PATIENT_SERVICES.map((service, index) => {
              const isFront = activeIndex === index;

              return (
                <div
                  key={service.id}
                  ref={(el) => (cardRefs.current[index] = el)}
                  onClick={() => {
                    if (isFront) {
                      onNavigate?.(service.path);
                    } else {
                      jumpToCard(index);
                    }
                  }}
                  style={{
                    width: phone ? '260px' : '320px',
                    height: phone ? '340px' : '385px',
                    marginLeft: phone ? '-130px' : '-160px',
                    marginTop: phone ? '-170px' : '-192px',
                    willChange: 'transform, opacity',
                    cursor: isFront ? 'default' : 'pointer',
                    borderColor: isFront ? service.accent : undefined,
                    boxShadow: isFront
                      ? `0 0 0 4px rgba(59, 130, 246, 0.15), 0 24px 50px -10px ${service.glowColor}, 0 10px 24px -6px rgba(15, 23, 42, 0.12)`
                      : '0 12px 30px -8px rgba(15, 23, 42, 0.08), 0 4px 12px -2px rgba(15, 23, 42, 0.04)',
                  }}
                  className={cn(
                    'absolute top-0 left-0 rounded-3xl p-6 sm:p-7 flex flex-col justify-between border-2 border-slate-200/90 bg-white text-slate-800',
                    'transition-[box-shadow,border-color] duration-300',
                    !isFront && 'sm:blur-[2px]'
                  )}
                >
                  <ServiceCardContent service={service} isFront={isFront} onNavigate={onNavigate} />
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

function ServiceCardContent({ service, isFront, onNavigate }) {
  const Icon = service.icon;

  return (
    <>
                  {/* Card Top Meta */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className={cn('text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border shadow-2xs', service.tagBg)}>
                        {service.category}
                      </span>

                      <span className="text-2xl sm:text-3xl font-black text-slate-200 font-mono tracking-tighter select-none">
                        {service.number}
                      </span>
                    </div>

                    {/* Icon & Title */}
                    <div className="flex items-start gap-3.5 mb-3">
                      <div
                        style={{
                          boxShadow: `0 8px 20px -4px ${service.glowColor}`,
                        }}
                        className={cn(
                          'w-12 h-12 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-md bg-gradient-to-br',
                          service.iconGradient
                        )}
                      >
                        <Icon className="w-6 h-6" />
                      </div>

                      <div>
                        <h3 className="text-base sm:text-lg font-black text-hospital-primary leading-snug tracking-tight">
                          {service.title}
                        </h3>
                        <span className="text-[11px] font-bold text-hospital-azure uppercase tracking-wider block mt-0.5">
                          {service.badge}
                        </span>
                      </div>
                    </div>

                    {/* Description - ONLY shown on active front card */}
                    <div
                      className={cn(
                        "overflow-hidden transition-opacity duration-300",
                        isFront ? "opacity-100 mt-2" : "opacity-0 max-h-0 pointer-events-none"
                      )}
                    >
                      <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed line-clamp-5">
                        {service.desc}
                      </p>
                    </div>
                  </div>

                  {/* Card Bottom Meta & Button */}
                  <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5 mt-auto">
                    <div className={cn("flex items-center justify-between text-[11px] font-semibold text-slate-500 transition-opacity duration-300", isFront ? "opacity-100" : "opacity-40")}>
                      <span className="truncate">{service.timings}</span>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate?.(service.path);
                      }}
                      className={cn(
                        'w-full py-2.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-xs',
                        isFront
                          ? cn('text-white shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] bg-gradient-to-r', service.btnGradient)
                          : 'bg-slate-100 text-slate-400 opacity-60'
                      )}
                    >
                      <span>{service.actionText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
    </>
  );
}

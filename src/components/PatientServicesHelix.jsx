"use client";

import React, { useEffect, useRef, useState, useCallback } from 'react';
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

function clamp(v, min, max) {
  return Math.min(Math.max(v, min), max);
}

export default function PatientServicesHelix({ onNavigate }) {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const activeIndexRef = useRef(0);

  // Smooth lerp physics state (Inertia + Speed-based bending)
  const animStateRef = useRef({
    currentPos: 0,
    targetPos: 0,
    prevPos: 0,
    velocity: 0,
  });

  const numCards = PATIENT_SERVICES.length;

  // Responsive Helix geometry dimensions
  const [dimensions, setDimensions] = useState({
    radius: 350,
    verticalPitch: 90,
    angleStep: 0.62, // ~35.5 degrees per card
  });

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      setIsMobile(w < 640);
      if (w < 640) {
        setDimensions({
          radius: 175,
          verticalPitch: 75,
          angleStep: 0.66,
        });
      } else if (w < 1024) {
        setDimensions({
          radius: 260,
          verticalPitch: 85,
          angleStep: 0.64,
        });
      } else {
        setDimensions({
          radius: 350,
          verticalPitch: 90,
          angleStep: 0.62,
        });
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Jump smoothly to a specific card index along the scroll track
  const jumpToCard = useCallback((index) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY;
    const scrollableDist = rect.height - window.innerHeight;
    const stickyOffset = window.innerWidth >= 640 ? 96 : 80;

    const clampedIdx = clamp(index, 0, numCards - 1);
    const targetProgress = clampedIdx / (numCards - 1);
    const targetY = trackTop - stickyOffset + targetProgress * scrollableDist;

    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: 'smooth',
    });
  }, [numCards]);

  // Main 3D Helix Animation Loop with Framer Passage Inertia & Speed-Based Bending
  useEffect(() => {
    let animId = null;
    let isIntersecting = true;
    let isLoopRunning = false;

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

      // Set target camera position along the helix: 0 to (numCards - 1)
      animStateRef.current.targetPos = p * (numCards - 1);
      startLoop();
    };

    const renderLoop = () => {
      if (!isIntersecting) {
        isLoopRunning = false;
        return;
      }

      const state = animStateRef.current;
      
      // Silky smooth lerp interpolation (Inertia physics)
      const diff = state.targetPos - state.currentPos;
      
      // Stop loop when settled to save 100% CPU/GPU cycles
      if (Math.abs(diff) < 0.0008) {
        state.currentPos = state.targetPos;
        state.velocity = 0;
        isLoopRunning = false;
      } else {
        state.currentPos += diff * 0.14;
      }

      // Calculate real-time scrolling velocity for speed-based bending
      state.velocity = state.currentPos - state.prevPos;
      state.prevPos = state.currentPos;

      const currentPos = state.currentPos;
      const speedBend = clamp(state.velocity * 40, -12, 12);

      const activeIdx = clamp(Math.round(currentPos), 0, numCards - 1);
      setActiveIndex((prev) => (prev !== activeIdx ? activeIdx : prev));

      const { radius, verticalPitch, angleStep } = dimensions;

      // Position every card along the 3D Helix curve
      for (let i = 0; i < numCards; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        // Relative position from virtual camera
        const relPos = i - currentPos;
        const absRel = Math.abs(relPos);
        const isFar = absRel > 3.2;

        if (isFar) {
          if (el.style.visibility !== 'hidden') {
            el.style.visibility = 'hidden';
            el.style.opacity = '0';
          }
          continue;
        }

        const angle = relPos * angleStep;

        // True 3D Helix Cylindrical Coordinates
        const x = radius * Math.sin(angle);
        const z = radius * (Math.cos(angle) - 1);
        const y = relPos * verticalPitch;

        const rotY = -(angle * (180 / Math.PI) * 0.60);
        const rotX = -relPos * 2.5 + speedBend;
        const rotZ = Math.sin(angle) * 3.0;

        const scale = clamp(1.06 - absRel * 0.11, 0.72, 1.06);
        const opacity = clamp(1.0 - absRel * 0.28, 0.14, 1.0);
        const zIndex = Math.round(100 + z * 0.15);
        const isFront = absRel < 0.45;

        el.style.visibility = 'visible';
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg) rotateX(${rotX.toFixed(1)}deg) rotateZ(${rotZ.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = zIndex;

        // Light Theme Depth Shadow, Border & Crisp/Blur Focus - ONLY updated on state transition!
        if (el._wasFront !== isFront) {
          el._wasFront = isFront;
          if (isFront) {
            el.style.boxShadow = `0 24px 50px -10px ${PATIENT_SERVICES[i].glowColor}, 0 10px 24px -6px rgba(15, 23, 42, 0.12)`;
            el.style.borderColor = PATIENT_SERVICES[i].accent;
            el.style.borderWidth = '2px';
            el.style.filter = 'none';
          } else {
            el.style.boxShadow = '0 12px 30px -8px rgba(15, 23, 42, 0.08), 0 4px 12px -2px rgba(15, 23, 42, 0.04)';
            el.style.borderColor = 'rgba(226, 232, 240, 0.9)';
            el.style.borderWidth = '1px';
            el.style.filter = 'blur(2.5px)';
          }
        }
      }

      if (isLoopRunning) {
        animId = requestAnimationFrame(renderLoop);
      }
    };

    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('resize', updateScrollTarget, { passive: true });
    updateScrollTarget();
    startLoop();

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('resize', updateScrollTarget);
    };
  }, [dimensions, numCards]);

  return (
    <div
      ref={trackRef}
      className="relative w-full"
      style={{ height: '320vh' }}
    >
      {/* Pinned Sticky Stage under Navigation - LIGHT THEME */}
      <div
        ref={stageRef}
        className="sticky top-20 sm:top-24 h-[calc(100vh-80px)] sm:h-[calc(100vh-96px)] flex flex-col justify-between items-center pt-2 sm:pt-4 pb-6 overflow-hidden select-none bg-gradient-to-b from-[#fbfcfe] via-[#f6f9fd] to-[#eef4fa] border-y border-slate-200/80"
      >
        
        {/* Soft Ambient Light Theme Orbs & Contours */}
        <div className="absolute top-1/4 -left-28 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 -right-28 w-96 h-96 bg-rose-100/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_45%,rgba(2,132,199,0.06)_0%,transparent_65%)]" />

        {/* Polished Glass/Marble Floor Reflection Fade (Light Theme) */}
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-slate-100/90 via-slate-50/50 to-transparent pointer-events-none z-20 border-b border-slate-200/60" />

        {/* Section Header */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-30 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/90 text-hospital-azure text-xs font-black tracking-widest uppercase mb-2 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-hospital-azure animate-pulse" />
              <span>Tertiary Integrated Healthcare • 3D Helix Passage</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-hospital-primary tracking-tight">
              Patient services
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-1 max-w-lg">
              Explore our 11 integrated hospital services along the 3D helix. Scroll to move one by one, or click any card to focus.
            </p>
          </div>

          {/* Action Button - (No sliding number, only clean View All button) */}
          <div className="self-start sm:self-auto">
            <button
              onClick={() => onNavigate?.('/patient-services')}
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-300 hover:border-hospital-azure bg-white text-slate-800 hover:text-hospital-azure font-bold text-xs uppercase tracking-wider shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer"
            >
              <span>View all 11 Services</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-hospital-azure" />
            </button>
          </div>
        </div>

        {/* =============================================================
            3D HELIX GALLERY CONTAINER (Passage by Alfredo Moscoso Style)
            Cards wind gracefully along the 3D corkscrew spiral
            ============================================================= */}
        <div
          className="relative w-full max-w-6xl mx-auto flex-1 flex items-center justify-center pt-2 sm:pt-4"
          style={{
            perspective: isMobile ? '850px' : '1150px',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Virtual Center Pivot where cards wind around */}
          <div
            className="relative w-0 h-0 flex items-center justify-center"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {PATIENT_SERVICES.map((service, index) => {
              const Icon = service.icon;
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
                    width: isMobile ? '260px' : '320px',
                    height: isMobile ? '340px' : '385px',
                    marginLeft: isMobile ? '-130px' : '-160px',
                    marginTop: isMobile ? '-170px' : '-192px',
                    transformStyle: 'preserve-3d',
                    willChange: 'transform, opacity',
                    cursor: isFront ? 'default' : 'pointer',
                    backgroundColor: '#ffffff',
                  }}
                  className={cn(
                    'absolute top-0 left-0 rounded-3xl p-6 sm:p-7 flex flex-col justify-between select-none border transition-all duration-300',
                    'text-slate-800',
                    isFront ? 'ring-4 ring-blue-500/15' : 'hover:border-slate-300'
                  )}
                >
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
                        "overflow-hidden transition-all duration-300",
                        isFront ? "opacity-100 max-h-28 mt-2" : "opacity-0 max-h-0 mt-0 pointer-events-none"
                      )}
                    >
                      <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed line-clamp-3 sm:line-clamp-4">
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
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}

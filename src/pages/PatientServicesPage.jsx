import React from 'react';
import {
  Calendar,
  FileText,
  Activity,
  Pill,
  Camera,
  ShieldCheck,
  PhoneCall,
  MessageSquare,
  Clock,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Sparkles
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import { useNavigation } from '../context/NavigationContext';

export default function PatientServicesPage() {
  const { navigate } = useNavigation();

  const services = [
    {
      icon: Calendar,
      number: '01',
      title: 'Doctor Availability & Booking',
      category: 'Outpatient Care',
      desc: 'Check daily OPD clinic schedules for senior obstetricians, gynaecologists, and pediatricians. Morning and evening clinics run Monday to Saturday.',
      timings: 'OPD: Mon–Sat (Morning & Evening)',
      actionText: 'Book Appointment',
      isPhone: false,
      actionPath: '/contact'
    },
    {
      icon: FileText,
      number: '02',
      title: 'Quick Patient Registration',
      category: 'Front Desk',
      desc: 'First visit? Patient registration takes only 3 minutes at our central hospital desk. Carry any previous diagnostic ultrasound scans and medical records.',
      timings: 'Desk Open: 24/7 Every Day',
      actionText: 'Register Online',
      isPhone: false,
      actionPath: '/contact'
    },
    {
      icon: Activity,
      number: '03',
      title: 'In-House Diagnostic Laboratory',
      category: 'Pathology & Biochemistry',
      desc: 'Comprehensive clinical pathology, biochemistry, and hormone analyzer laboratory, ensuring urgent maternal and neonatal blood work reaches doctors immediately.',
      timings: 'Lab Operations: 24/7 Continuous',
      actionText: 'Lab Inquiries',
      isPhone: false,
      actionPath: '/contact'
    },
    {
      icon: Pill,
      number: '04',
      title: 'In-House Specialty Pharmacy',
      category: '24/7 Dispensary',
      desc: 'Stocked exclusively with verified obstetric, fetal medicine, gynaecological, and pediatric pharmaceuticals, filled right before you leave.',
      timings: 'Open: 24/7 Round-the-Clock',
      actionText: 'Pharmacy Support',
      isPhone: false,
      actionPath: '/contact'
    },
    {
      icon: Camera,
      number: '05',
      title: 'Radiology & 4D Ultrasound',
      category: 'Imaging Centre',
      desc: 'High-definition GE Voluson fetal anomaly scans, Doppler hemodynamic studies, and pelvic ultrasound imaging conducted under the same roof as your doctor.',
      timings: 'Scans: Mon–Sat by Appointment',
      actionText: 'Schedule Scan',
      isPhone: false,
      actionPath: '/contact'
    },
    {
      icon: ShieldCheck,
      number: '06',
      title: 'Insurance & Cashless TPA Desk',
      category: 'Financial Clearance',
      desc: 'Dedicated insurance desk to guide families through cashless approvals, documentation, and pre-authorizations for major insurance networks across Telangana.',
      timings: 'TPA Desk: Mon–Sat 9 AM – 7 PM',
      actionText: 'Insurance Desk',
      isPhone: false,
      actionPath: '/contact'
    },
    {
      icon: PhoneCall,
      number: '07',
      title: '24/7 Emergency & 108 Ambulance',
      category: 'Critical Care Triage',
      desc: 'Immediate emergency obstetric triage, on-call surgical theatre readiness, and neonatal transport with 108 ambulance coordination across Khammam district.',
      timings: 'Emergency: 24/7, 365 Days',
      actionText: 'Call +91 70758 00414',
      isPhone: true,
      actionHref: 'tel:+917075800414'
    },
    {
      icon: MessageSquare,
      number: '08',
      title: 'Patient Feedback & Concierge',
      category: 'Quality Assurance',
      desc: 'Something we did well — or could do better? Share your feedback directly with our hospital management team for continuous service improvement.',
      timings: 'Available Online & At Reception',
      actionText: 'Submit Feedback',
      isPhone: false,
      actionPath: '/contact'
    }
  ];

  return (
    <div className="bg-[#fbfcfe] min-h-screen text-slate-800 selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden">
      
      {/* -------------------------------------------------------------
          Header Banner with ScrollReveal
          ------------------------------------------------------------- */}
      <section className="relative pt-32 sm:pt-40 pb-20 sm:pb-28 bg-gradient-to-b from-white via-slate-50/60 to-white border-b border-slate-200/80 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-100/35 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 max-w-3xl">
          <ScrollReveal direction="up" distance={24} duration={600}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/70 text-hospital-azure text-xs font-black uppercase tracking-widest mb-4 shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              Integrated Healthcare Facilities
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-hospital-primary tracking-tight leading-[1.12] mb-6">
              Patient Services
            </h1>
            
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-2xl mx-auto">
              Everything you need under one roof: 24/7 diagnostic pathology, GE 4D ultrasound, in-house pharmacy, and seamless cashless TPA support.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => navigate('/contact')}
                className="px-8 py-3.5 rounded-full font-bold text-sm text-white bg-hospital-azure hover:bg-blue-700 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                Book Appointment Desk
              </button>
              <a
                href="tel:+917075800414"
                className="px-7 py-3.5 rounded-full font-bold text-sm text-hospital-primary bg-white border border-slate-300 hover:bg-slate-50 shadow-sm flex items-center gap-2 transition-all"
              >
                <PhoneCall className="w-4 h-4 text-hospital-azure" />
                <span>24/7 Helpline Desk</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* -------------------------------------------------------------
          8 Core Services Luxury Grid with Staggered ScrollReveal
          ------------------------------------------------------------- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <ScrollReveal
                key={idx}
                delay={idx * 80}
                direction="up"
                distance={32}
                duration={700}
                className="h-full"
              >
                <div className="card-luxury rounded-3xl p-8 flex flex-col justify-between border border-slate-200/80 hover:border-blue-400/80 relative overflow-hidden group h-full">
                  <span className="absolute top-4 right-5 text-3xl font-black text-slate-100 group-hover:text-blue-50 transition-colors pointer-events-none select-none">
                    {svc.number}
                  </span>

                  <div>
                    <div className="w-13 h-13 rounded-2xl bg-blue-50 text-hospital-azure flex items-center justify-center mb-6 shadow-xs group-hover:scale-110 group-hover:bg-hospital-azure group-hover:text-white transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>

                    <span className="text-[11px] font-black uppercase tracking-wider text-hospital-azure mb-1.5 block">
                      {svc.category}
                    </span>

                    <h2 className="text-xl font-black text-hospital-primary mb-3 leading-snug group-hover:text-hospital-azure transition-colors">
                      {svc.title}
                    </h2>

                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                      {svc.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-4 bg-slate-50 p-2 rounded-xl">
                      <Clock className="w-3.5 h-3.5 text-hospital-azure shrink-0" />
                      <span className="text-[11px] leading-tight">{svc.timings}</span>
                    </div>

                    {svc.isPhone ? (
                      <a
                        href={svc.actionHref}
                        className="w-full py-3 rounded-full font-bold text-xs uppercase tracking-wider text-white bg-hospital-azure hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-xs group-hover:shadow-md"
                      >
                        <span>{svc.actionText}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <button
                        onClick={() => navigate(svc.actionPath)}
                        className="w-full py-3 rounded-full font-bold text-xs uppercase tracking-wider text-white bg-hospital-azure hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-xs group-hover:shadow-md cursor-pointer"
                      >
                        <span>{svc.actionText}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* -------------------------------------------------------------
          Hospital Campus Timings Summary Block with ScrollReveal
          ------------------------------------------------------------- */}
      <section className="py-20 sm:py-24 bg-gradient-to-r from-[#0b1626] via-[#10223b] to-[#16283d] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" distance={24} duration={700}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center sm:text-left">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <span className="text-hospital-cyan text-xs font-bold uppercase tracking-wider block mb-2">
                  Outpatient Department
                </span>
                <h3 className="text-2xl font-black mb-2">Mon – Sat Daily</h3>
                <p className="text-slate-300 text-sm">
                  Morning Clinics: 10:00 AM – 2:00 PM<br />
                  Evening Clinics: 5:00 PM – 8:00 PM
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <span className="text-rose-400 text-xs font-bold uppercase tracking-wider block mb-2">
                  Emergency &amp; Labor Suites
                </span>
                <h3 className="text-2xl font-black mb-2">24/7 Every Day</h3>
                <p className="text-slate-300 text-sm">
                  Immediate emergency obstetric triage &amp; 108 ambulance transport readiness round-the-clock.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <span className="text-amber-400 text-xs font-bold uppercase tracking-wider block mb-2">
                  Level-III NICU Care
                </span>
                <h3 className="text-2xl font-black mb-2">Continuous 24/7</h3>
                <p className="text-slate-300 text-sm">
                  Fellowship neonatologist and neonatal critical care nurses on-duty at all hours.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
}
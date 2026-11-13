import React from 'react';
import {
  Heart,
  ShieldCheck,
  Award,
  Users,
  CheckCircle2,
  Clock,
  Building2,
  PhoneCall,
  ArrowRight,
  Sparkles,
  Baby
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import { useNavigation } from '../context/NavigationContext';

export default function AboutPage() {
  const { navigate } = useNavigation();

  const commitments = [
    {
      num: '01',
      title: 'Expert Specialists',
      desc: 'Care led by qualified, experienced consultants in obstetrics, gynaecology, minimal access laparoscopy, and fellowship neonatology.'
    },
    {
      num: '02',
      title: 'Evidence-Based Care',
      desc: 'Every treatment decision is grounded in clinical guidelines and medical evidence, clearly explained to empower mothers and families.'
    },
    {
      num: '03',
      title: 'Compassion First',
      desc: 'Medicine delivered with genuine human warmth, dignity, and active patient consent — for mothers, infants, and birth partners.'
    },
    {
      num: '04',
      title: 'Strict Hygiene & Safety',
      desc: 'Zero-tolerance infection protocols, laminar air-flow surgical theatres, HEPA neonatal rooms, and sterilized birth suites across our campus.'
    },
    {
      num: '05',
      title: '24/7 Critical Emergency',
      desc: 'Continuous round-the-clock emergency obstetricians, Level-III NICU coverage, emergency Caesarean readiness, and 108 ambulance transport.'
    },
    {
      num: '06',
      title: 'Transparent Costs',
      desc: 'Clear, upfront package pricing with zero surprise charges so expectant parents can plan with complete peace of mind.'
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
              <Building2 className="w-3.5 h-3.5" />
              Who We Are &amp; Our Legacy
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-hospital-primary tracking-tight leading-[1.12] mb-6">
              Advanced Birth Care, Khammam
            </h1>
            
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-2xl mx-auto">
              A hospital built around one core idea: women, mothers, and children deserve one continuum of care — under one roof, from one team that knows them.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => navigate('/contact')}
                className="px-8 py-3.5 rounded-full font-bold text-sm text-white bg-hospital-azure hover:bg-blue-700 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                Schedule Hospital Tour
              </button>
              <a
                href="tel:+917075800414"
                className="px-7 py-3.5 rounded-full font-bold text-sm text-hospital-primary bg-white border border-slate-300 hover:bg-slate-50 shadow-sm flex items-center gap-2 transition-all"
              >
                <PhoneCall className="w-4 h-4 text-hospital-azure" />
                <span>Call +91 70758 00414</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* -------------------------------------------------------------
          The Arogya Legacy & Continuum Narrative Block with ScrollReveal
          ------------------------------------------------------------- */}
      <section className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6">
            <ScrollReveal direction="up" distance={30} duration={700}>
              <span className="text-xs font-black uppercase tracking-widest text-hospital-azure mb-3 block">
                The Arogya Healthcare Group Heritage
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-hospital-primary tracking-tight leading-tight mb-6">
                Redefining Mother &amp; Child Care in Khammam
              </h2>
              <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                <p>
                  As part of the trusted <strong>Arogya Hospitals Group</strong>, ABC Advanced Birth Care Hospital was established to bring world-class maternity, fetal medicine, and neonatal intensive care directly to families in Telangana.
                </p>
                <p>
                  Instead of fragmented visits across disconnected diagnostic labs, nursing homes, and child clinics, ABC integrates every clinical department under one roof. From your very first positive pregnancy test to labor suites, neonatal ICU backup, and first-year child immunisations, your family is cared for by one cohesive medical team.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-slate-200">
                <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100">
                  <span className="text-2xl font-black text-hospital-azure block">24/7</span>
                  <span className="text-xs text-slate-600 font-semibold">Emergency Obstetric Triage</span>
                </div>
                <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-100">
                  <span className="text-2xl font-black text-amber-700 block">Level-III</span>
                  <span className="text-xs text-slate-600 font-semibold">Tertiary Neonatal NICU</span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-6">
            <ScrollReveal direction="zoom" distance={30} duration={800}>
              <div className="card-luxury rounded-3xl p-8 sm:p-10 border border-slate-200/80 bg-gradient-to-br from-white to-slate-50/80">
                <h3 className="text-xl font-black text-hospital-primary mb-6 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-hospital-azure" />
                  <span>The ABC Care Continuum</span>
                </h3>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-hospital-azure flex items-center justify-center shrink-0 font-bold">
                      1
                    </div>
                    <div>
                      <h4 className="font-bold text-base text-hospital-primary mb-1">Maternal &amp; Fetal Health</h4>
                      <p className="text-slate-500 text-xs sm:text-sm">Structured trimester visits, Voluson 4D anomaly screening, and high-risk diabetes/hypertension clinics.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-rose-100 text-hospital-rose flex items-center justify-center shrink-0 font-bold">
                      2
                    </div>
                    <div>
                      <h4 className="font-bold text-base text-hospital-primary mb-1">Natural Birthing &amp; Delivery</h4>
                      <p className="text-slate-500 text-xs sm:text-sm">Private LDR suites, hydrotherapy comfort, walking epidural pain relief, and 24/7 Caesarean theater readiness.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 font-bold">
                      3
                    </div>
                    <div>
                      <h4 className="font-bold text-base text-hospital-primary mb-1">Neonatal &amp; Child Growth</h4>
                      <p className="text-slate-500 text-xs sm:text-sm">Level-III NICU critical life support, kangaroo mother care, IAP vaccines, and developmental milestone tracking.</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </section>

      {/* -------------------------------------------------------------
          6 Core Commitments Grid with Staggered ScrollReveal
          ------------------------------------------------------------- */}
      <section className="py-20 sm:py-28 bg-slate-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <ScrollReveal direction="up" distance={24} duration={600}>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-hospital-azure mb-2 block">
                Our Foundational Values
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-hospital-primary tracking-tight">
                Our Core Commitments
              </h2>
              <p className="text-slate-500 text-sm sm:text-base mt-2">
                What every patient and family can expect at ABC Advanced Birth Care Hospital.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {commitments.map((c, idx) => (
              <ScrollReveal
                key={idx}
                delay={idx * 80}
                direction="up"
                distance={28}
                duration={650}
                className="h-full"
              >
                <div className="card-luxury rounded-2xl p-7 border border-slate-200/80 hover:border-blue-400/80 relative overflow-hidden h-full flex flex-col justify-between">
                  <span className="absolute top-4 right-5 text-3xl font-black text-slate-100 group-hover:text-blue-50 transition-colors pointer-events-none select-none">
                    {c.num}
                  </span>

                  <div>
                    <h3 className="text-lg font-black text-hospital-primary mb-2">
                      {c.title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                      {c.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}

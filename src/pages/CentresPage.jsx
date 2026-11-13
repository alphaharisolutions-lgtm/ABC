import React from 'react';
import {
  Heart,
  Baby,
  Activity,
  Sparkles,
  ShieldCheck,
  Stethoscope,
  Smile,
  CheckCircle2,
  PhoneCall,
  ArrowRight,
  Clock,
  Award
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import { useNavigation } from '../context/NavigationContext';

export default function CentresPage() {
  const { navigate } = useNavigation();

  const centres = [
    {
      id: 'maternal-fetal',
      number: '01',
      title: 'Maternal & Fetal Medicine',
      subtitle: 'High-risk pregnancy care, from planning to safe delivery',
      icon: Heart,
      accentColor: 'blue',
      badgeBg: 'bg-blue-50 text-hospital-azure border-blue-200/80',
      iconBg: 'bg-gradient-to-br from-blue-500 to-hospital-azure text-white shadow-blue-500/25',
      desc: 'Our maternal-fetal medicine team specializes in the diagnostic evaluation and ongoing medical management of high-risk obstetric conditions. From gestational diabetes and pregnancy-induced hypertension to multiple gestations, we partner with mothers every week of pregnancy.',
      highlights: [
        'Advanced 3D/4D fetal anomaly ultrasound scans and fetal echocardiography',
        'Non-invasive prenatal screening (NIPT) and genetic risk assessment',
        'High-risk obstetric clinic for pre-eclampsia and recurrent pregnancy loss',
        'Direct 24/7 emergency readiness with seamless Level-III NICU transfer'
      ]
    },
    {
      id: 'neonatology-nicu',
      number: '02',
      title: 'Neonatology & Level-III NICU',
      subtitle: 'Advanced intensive care for premature and vulnerable newborns',
      icon: Baby,
      accentColor: 'amber',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200/80',
      iconBg: 'bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-amber-500/25',
      desc: 'Staffed 24/7 by fellowship-trained neonatologists and pediatric critical nurses, our Level-III NICU provides round-the-clock intensive life support for premature infants, low-birth-weight babies, and newborns experiencing respiratory distress.',
      highlights: [
        'Advanced micro-preemie incubators with noise and photic dampening',
        'High-frequency gentle ventilation and surfactant therapy protocols',
        'Kangaroo Mother Care (KMC) zones to promote early maternal bonding',
        '24/7 dedicated in-house neonatologist coverage'
      ]
    },
    {
      id: 'fertility',
      number: '03',
      title: 'Fertility & Reproductive Medicine',
      subtitle: 'Helping families begin, with evidence-based fertility care',
      icon: Sparkles,
      accentColor: 'rose',
      badgeBg: 'bg-rose-50 text-hospital-rose border-rose-200/80',
      iconBg: 'bg-gradient-to-br from-hospital-rose to-pink-600 text-white shadow-rose-500/25',
      desc: 'Bringing new life into the world starts with empathetic, scientific fertility care. We provide comprehensive reproductive workups for both partners, ovulation induction, follicular monitoring, and minimally invasive fertility-enhancing surgeries.',
      highlights: [
        'Thorough couple fertility and hormonal workups',
        'Ultrasound follicular tracking and ovulation induction regimens',
        'Surgical correction for uterine fibroids, septums, and endometriosis',
        'Transparent, supportive counseling at every step of your journey'
      ]
    },
    {
      id: 'womens-health',
      number: '04',
      title: 'Women’s Health & Gynaecology',
      subtitle: 'Complete gynaecological care for every stage of life',
      icon: Activity,
      accentColor: 'rose',
      badgeBg: 'bg-rose-50 text-hospital-rose border-rose-200/80',
      iconBg: 'bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-rose-500/25',
      desc: 'From adolescent menstrual irregularities and preventive cervical cancer screening to pelvic floor conditioning and menopause transition, our gynaecologists provide comprehensive, confidential healthcare.',
      highlights: [
        'Annual Well-Woman preventive health checkups and Pap smears',
        'Menopause clinic for hormone balance and osteoporosis prevention',
        'Confidential cosmetic and functional gynaecological consultations',
        'Family planning and modern contraception counseling'
      ]
    },
    {
      id: 'laparoscopy',
      number: '05',
      title: 'Laparoscopic & Hysteroscopic Surgery',
      subtitle: 'Minimally invasive keyhole surgical expertise',
      icon: Stethoscope,
      accentColor: 'emerald',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
      iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-emerald-500/25',
      desc: 'Equipped with modern 4K surgical imaging towers, our senior laparoscopic surgeons perform complex gynaecological procedures through tiny keyhole incisions, ensuring faster recovery, less pain, and minimal scarring.',
      highlights: [
        'Laparoscopic hysterectomy and myomectomy (fibroid removal)',
        'Keyhole surgery for ovarian cysts, ectopic pregnancy, and endometriosis',
        'Diagnostic and operative hysteroscopy for abnormal uterine bleeding',
        'Rapid post-operative mobilization and short hospital stays'
      ]
    },
    {
      id: 'paediatrics-picu',
      number: '06',
      title: 'Paediatrics & PICU',
      subtitle: 'Comprehensive pediatric care from infant to adolescent',
      icon: Smile,
      accentColor: 'amber',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200/80',
      iconBg: 'bg-gradient-to-br from-amber-400 to-amber-600 text-white shadow-amber-500/25',
      desc: 'Dedicated to your child’s health at every milestone. Our pediatric department handles daily outpatient care, IAP-schedule immunisations, developmental tracking, and emergency pediatric intensive care (PICU).',
      highlights: [
        'Daily outpatient pediatric clinics for acute childhood illnesses',
        'Childhood immunisation clinic with cold-chain verified vaccines',
        'Growth and developmental milestone assessments',
        'Pediatric Intensive Care Unit (PICU) for severe infections and asthma'
      ]
    },
    {
      id: 'emergency-critical',
      number: '07',
      title: '24/7 Emergency & Critical Care',
      subtitle: 'Round-the-clock emergency obstetric and neonatal triage',
      icon: ShieldCheck,
      accentColor: 'blue',
      badgeBg: 'bg-blue-50 text-hospital-azure border-blue-200/80',
      iconBg: 'bg-gradient-to-br from-hospital-azure to-blue-700 text-white shadow-blue-500/25',
      desc: 'Medical emergencies do not follow office hours. ABC Hospital maintains continuous round-the-clock emergency staffing with resident obstetricians, pediatricians, anaesthetists, and 108 ambulance coordination.',
      highlights: [
        '24/7 emergency labor and delivery suites',
        'Immediate emergency Caesarean surgical readiness within 15 minutes',
        '108 ambulance reception and neonatal transport coordination',
        'In-house emergency pharmacy and blood bank coordination desk'
      ]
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
              Tertiary Mother &amp; Child Centre
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-hospital-primary tracking-tight leading-[1.12] mb-6">
              Centres of Excellence
            </h1>
            
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-2xl mx-auto">
              Seven dedicated clinical departments organized to deliver specialized, evidence-based medical care for mothers, infants, and women across Khammam.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => navigate('/contact')}
                className="px-8 py-3.5 rounded-full font-bold text-sm text-white bg-hospital-azure hover:bg-blue-700 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                Inquire With Our Care Team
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
          All 7 Centres Detailed Architectural Cards with ScrollReveal
          ------------------------------------------------------------- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 space-y-10">
        {centres.map((c, idx) => {
          const Icon = c.icon;
          return (
            <ScrollReveal
              key={c.id}
              delay={idx % 2 === 0 ? 0 : 100}
              direction="up"
              distance={32}
              duration={700}
            >
              <div
                id={c.id}
                className="card-luxury rounded-3xl p-8 sm:p-12 border border-slate-200/80 hover:border-blue-400/80 relative overflow-hidden group transition-all"
              >
                <span className="absolute top-6 right-8 text-5xl sm:text-6xl font-black text-slate-100 group-hover:text-blue-50 transition-colors pointer-events-none select-none">
                  {c.number}
                </span>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
                  
                  {/* Left Column: Icon & Overview */}
                  <div className="lg:col-span-5">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <div className={`w-full h-full rounded-2xl flex items-center justify-center ${c.iconBg}`}>
                        <Icon className="w-8 h-8" />
                      </div>
                    </div>

                    <span className={`inline-block text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full border mb-3 ${c.badgeBg}`}>
                      Centre {c.number}
                    </span>

                    <h2 className="text-2xl sm:text-3xl font-black text-hospital-primary mb-3 leading-snug group-hover:text-hospital-azure transition-colors">
                      {c.title}
                    </h2>

                    <p className="text-sm font-bold text-hospital-azure mb-4">
                      {c.subtitle}
                    </p>

                    <p className="text-slate-600 text-sm leading-relaxed mb-6">
                      {c.desc}
                    </p>

                    <button
                      onClick={() => navigate('/contact')}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-xs uppercase tracking-wider text-white bg-hospital-azure hover:bg-blue-700 shadow-md transition-all cursor-pointer group"
                    >
                      <span>Consult This Centre</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                  {/* Right Column: Key Clinical Highlights */}
                  <div className="lg:col-span-7 bg-slate-50/80 p-6 sm:p-8 rounded-3xl border border-slate-200/70">
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-5">
                      Key Clinical Highlights &amp; Capabilities:
                    </h3>

                    <div className="space-y-4">
                      {c.highlights.map((h, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-hospital-azure shrink-0 mt-0.5" />
                          <p className="text-sm text-slate-700 font-semibold leading-relaxed">
                            {h}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            </ScrollReveal>
          );
        })}
      </div>

      {/* -------------------------------------------------------------
          Bottom CTA with ScrollReveal
          ------------------------------------------------------------- */}
      <section className="py-20 sm:py-24 bg-gradient-to-r from-hospital-azure via-blue-600 to-[#1d4ed8] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal direction="up" distance={24} duration={700}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 tracking-tight">
              One continuum of care under one roof.
            </h2>
            <p className="text-blue-100 text-base sm:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
              Every centre at ABC Advanced Birth Care Hospital is integrated to ensure seamless care for mother and baby.
            </p>
            <button
              onClick={() => navigate('/contact')}
              className="px-8 py-4 rounded-full font-black text-sm text-[#2b2e3a] bg-[#ff7a63] hover:bg-[#ff6950] shadow-xl hover:shadow-2xl transition-all cursor-pointer"
            >
              Book Your Appointment
            </button>
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
}
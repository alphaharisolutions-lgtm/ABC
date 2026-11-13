import React from 'react';
import {
  Heart,
  Baby,
  Smile,
  ShieldCheck,
  Stethoscope,
  Sparkles,
  ArrowRight,
  Activity,
  CheckCircle2,
  Calendar,
  PhoneCall,
  Clock,
  Award,
  ChevronRight
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import { useNavigation } from '../context/NavigationContext';

export default function SpecialtiesPage() {
  const { navigate } = useNavigation();

  const specialtyCategories = [
    {
      id: 'pregnancy-birth',
      category: 'Pregnancy & Birth',
      tagline: 'Continuum I · Maternal Care',
      subtitle: 'Personalised clinical care for a healthy pregnancy and safe delivery',
      accentColor: 'blue',
      badgeBg: 'bg-blue-50 text-hospital-azure border-blue-200/70',
      iconBg: 'bg-gradient-to-br from-blue-500 to-hospital-azure text-white shadow-blue-500/25',
      items: [
        {
          title: 'Antenatal Care',
          desc: 'Structured trimester check-ups, gestational diabetes management, blood pressure monitoring, and fetal growth tracking.',
          icon: Heart,
          specs: [
            'First, second & third trimester monitoring',
            'Nutritional guidance & routine blood work',
            'Fetal heart telemetry at each visit'
          ]
        },
        {
          title: 'Normal Delivery & Caesarean',
          desc: 'Supporting natural physiological birth where safe, with walking epidurals, water comfort, and immediate surgical theatre backup.',
          icon: Award,
          specs: [
            'Painless walking epidurals on demand',
            'Continuous fetal Doppler monitoring',
            'Emergency 24/7 Caesarean readiness'
          ]
        },
        {
          title: 'Maternal-Fetal Medicine & Scans',
          desc: 'High-resolution Voluson 3D/4D anomaly scans, fetal echocardiography, and non-invasive prenatal genetic screening (NIPT).',
          icon: Activity,
          specs: [
            'Nuchal translucency (NT) & anomaly scans',
            'Twin & multiple gestation clinics',
            'High-risk pre-eclampsia prevention'
          ]
        }
      ]
    },
    {
      id: 'womens-health',
      category: 'Women’s Health & Gynaecology',
      tagline: 'Continuum II · Gynaecological Health',
      subtitle: 'Comprehensive healthcare for every stage of a woman’s life',
      accentColor: 'rose',
      badgeBg: 'bg-rose-50 text-hospital-rose border-rose-200/70',
      iconBg: 'bg-gradient-to-br from-hospital-rose to-pink-600 text-white shadow-rose-500/25',
      items: [
        {
          title: 'Menopause & Hormonal Clinic',
          desc: 'Compassionate medical care, bone density evaluation, hormone balance therapy, and clarity through the menopause transition.',
          icon: Sparkles,
          specs: [
            'Hormone replacement evaluation',
            'Osteoporosis prevention & calcium workups',
            'Emotional wellness & sleep support'
          ]
        },
        {
          title: 'Family Planning & Contraception',
          desc: 'Confidential, evidence-based contraception advice and preconception fertility roadmaps tailored to your plans.',
          icon: ShieldCheck,
          specs: [
            'IUCD insertion & removal',
            'Pre-pregnancy genetic counseling',
            'Customized family planning roadmaps'
          ]
        },
        {
          title: 'Cosmetic & Functional Gynaecology',
          desc: 'Confidential consultations and minimally invasive procedures for pelvic organ support, aesthetic concerns, and intimate wellness.',
          icon: Stethoscope,
          specs: [
            'Pelvic floor muscle rehabilitation',
            'Functional restorative therapies',
            '100% Confidential consultations'
          ]
        }
      ]
    },
    {
      id: 'child-health',
      category: 'Child Health & Paediatrics',
      tagline: 'Continuum III · Infant & Child Health',
      subtitle: 'Comprehensive pediatric support for your child’s healthy growth',
      accentColor: 'amber',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200/70',
      iconBg: 'bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-amber-500/25',
      items: [
        {
          title: 'Vaccination & Immunisation',
          desc: 'Every vaccine your child needs according to Indian Academy of Paediatrics (IAP) and WHO guidelines, strictly temperature-controlled.',
          icon: ShieldCheck,
          specs: [
            'Universal childhood vaccination card',
            'Painless vaccine options available',
            'Vaccination reminder notifications'
          ]
        },
        {
          title: 'Child Nutrition & Growth',
          desc: 'Growth chart monitoring, infant weaning guidance, fussy eating solutions, and pediatric milestone assessments.',
          icon: Smile,
          specs: [
            'Height, weight & head circumference tracking',
            'Dietitian-guided infant weaning plans',
            'Micronutrient & vitamin deficiency screenings'
          ]
        },
        {
          title: 'General & Emergency Paediatrics',
          desc: 'Outpatient consultations for childhood fevers, respiratory infections, asthma, gastrointestinal issues, and pediatric emergencies.',
          icon: Baby,
          specs: [
            'Mon–Sat daily outpatient clinics',
            '24/7 Pediatric Emergency intake',
            'Seamless admission to PICU when needed'
          ]
        }
      ]
    }
  ];

  return (
    <div className="bg-[#fbfcfe] min-h-screen text-slate-800 selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden">
      
      {/* -------------------------------------------------------------
          Page Hero Header with Ambient Architectural Glow
          ------------------------------------------------------------- */}
      <section className="relative pt-32 sm:pt-40 pb-20 sm:pb-28 bg-gradient-to-b from-white via-slate-50/60 to-white border-b border-slate-200/80 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-100/35 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-rose-100/30 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 max-w-3xl">
          <ScrollReveal direction="up" distance={24} duration={600}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/70 text-hospital-azure text-xs font-black uppercase tracking-widest mb-4 shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              Comprehensive Clinical Specialties
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-hospital-primary tracking-tight leading-[1.12] mb-6">
              Specialties &amp; Services
            </h1>
            
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-2xl mx-auto">
              From preconception genetic roadmaps to complex high-risk obstetric surgeries and tertiary Level-III NICU care — one dedicated continuum for women, mothers, and children.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => navigate('/contact')}
                className="px-8 py-3.5 rounded-full font-bold text-sm text-white bg-hospital-azure hover:bg-blue-700 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                Book Specialist Consultation
              </button>
              <a
                href="tel:+917075800414"
                className="px-7 py-3.5 rounded-full font-bold text-sm text-hospital-primary bg-white border border-slate-300 hover:bg-slate-50 shadow-sm flex items-center gap-2 transition-all"
              >
                <PhoneCall className="w-4 h-4 text-hospital-azure" />
                <span>Call 24/7 Helpline</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* -------------------------------------------------------------
          3 Specialty Continuum Sections with Unique Staggered Cards
          ------------------------------------------------------------- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 space-y-24">
        {specialtyCategories.map((cat, catIdx) => (
          <section key={cat.id} id={cat.id} className="relative">
            
            {/* Section Eyebrow & Title with ScrollReveal */}
            <ScrollReveal direction="up" distance={24} duration={600}>
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 pb-6 border-b border-slate-200/80">
                <div>
                  <span className={`inline-block text-xs font-black uppercase tracking-widest px-3.5 py-1 rounded-full border mb-3 ${cat.badgeBg}`}>
                    {cat.tagline}
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-black text-hospital-primary tracking-tight">
                    {cat.category}
                  </h2>
                  <p className="text-slate-500 text-sm sm:text-base mt-2">
                    {cat.subtitle}
                  </p>
                </div>

                <button
                  onClick={() => navigate('/contact')}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-hospital-azure hover:underline cursor-pointer group"
                >
                  <span>Book for this department</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </ScrollReveal>

            {/* Staggered Specialty Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {cat.items.map((item, itemIdx) => {
                const Icon = item.icon;
                return (
                  <ScrollReveal
                    key={itemIdx}
                    delay={itemIdx * 120}
                    direction="up"
                    distance={32}
                    duration={700}
                    className="h-full"
                  >
                    <div className="card-luxury rounded-3xl p-8 cursor-pointer group flex flex-col justify-between border border-slate-200/80 hover:border-blue-400/80 relative h-full">
                      <div>
                        {/* Icon Header */}
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-md transition-all duration-300 group-hover:scale-110 group-hover:rotate-1">
                          <div className={`w-full h-full rounded-2xl flex items-center justify-center ${cat.iconBg}`}>
                            <Icon className="w-7 h-7" />
                          </div>
                        </div>

                        <h3 className="text-2xl font-black text-hospital-primary mb-3 group-hover:text-hospital-azure transition-colors leading-snug">
                          {item.title}
                        </h3>

                        <p className="text-slate-600 text-sm leading-relaxed mb-6">
                          {item.desc}
                        </p>

                        {/* Clinical Highlights Checklist */}
                        <div className="space-y-2.5 pt-4 border-t border-slate-100 mb-6">
                          {item.specs.map((spec, sIdx) => (
                            <div key={sIdx} className="flex items-start gap-2.5 text-xs text-slate-700 font-semibold">
                              <CheckCircle2 className="w-4 h-4 text-hospital-azure shrink-0 mt-0.5" />
                              <span className="leading-snug">{spec}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Card Action */}
                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-hospital-azure">
                        <span>Consultation Available</span>
                        <span className="w-8 h-8 rounded-full bg-blue-50 group-hover:bg-hospital-azure group-hover:text-white flex items-center justify-center transition-all group-hover:translate-x-1 shadow-xs">
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

          </section>
        ))}
      </div>

      {/* -------------------------------------------------------------
          Bottom Emergency & Booking Banner with ScrollReveal
          ------------------------------------------------------------- */}
      <section className="py-20 sm:py-24 bg-gradient-to-r from-hospital-azure via-blue-600 to-[#1d4ed8] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal direction="up" distance={24} duration={700}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 tracking-tight">
              Looking for a specific procedure or specialist?
            </h2>
            <p className="text-blue-100 text-base sm:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
              Our front desk care coordinators in Khammam are available 24/7 to guide you to the right department.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => navigate('/contact')}
                className="px-8 py-4 rounded-full font-black text-sm text-[#2b2e3a] bg-[#ff7a63] hover:bg-[#ff6950] shadow-xl hover:shadow-2xl transition-all cursor-pointer"
              >
                Book Appointment Desk
              </button>
              <a
                href="tel:+917075800414"
                className="px-8 py-4 rounded-full font-bold text-sm bg-white/10 hover:bg-white/20 border border-white/25 text-white transition-all shadow-md flex items-center gap-2"
              >
                <PhoneCall className="w-4 h-4 text-white" />
                <span>Call +91 70758 00414</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
}
import React, { useState } from 'react';
import {
  CheckCircle2,
  Sparkles,
  PhoneCall,
  ArrowRight,
  ShieldCheck,
  CreditCard,
  Heart,
  Baby,
  Activity,
  ChevronDown,
  Check
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import { useNavigation } from '../context/NavigationContext';

export default function PackagesPage() {
  const { navigate } = useNavigation();
  const [openFaq, setOpenFaq] = useState(null);

  const packageList = [
    {
      id: 'maternity',
      title: 'Maternity Care Package',
      subtitle: 'Antenatal Visits, Scans & Delivery',
      popular: true,
      badge: 'Most Chosen by Families',
      accentColor: 'rose',
      borderClass: 'border-2 border-rose-300 ring-4 ring-rose-50 shadow-xl',
      badgeClass: 'bg-hospital-rose text-white',
      desc: 'Planned as one transparent package covering scheduled trimester checkups, 4D ultrasound scans, LDR birthing suite, and pediatric newborn care.',
      features: [
        'Structured trimester obstetrician consultations',
        'Routine complete blood count, blood sugar, and urine analysis',
        'Nuchal translucency (NT) & Voluson 4D anomaly ultrasound scans',
        'Choice of LDR Birthing Suite with partner presence',
        'Painless epidural anesthesia availability 24/7',
        'Senior neonatologist attending at time of birth',
        'Initial newborn vaccination (BCG, Hepatitis B, Zero-dose OPV)',
        'Certified bedside lactation and breastfeeding counseling'
      ]
    },
    {
      id: 'well-woman',
      title: 'Well-Woman Health Check',
      subtitle: 'Annual Preventive Screening Plan',
      popular: false,
      badge: 'Annual Screening',
      accentColor: 'blue',
      borderClass: 'border border-slate-200/90 shadow-sm hover:border-blue-400',
      badgeClass: 'bg-blue-50 text-hospital-azure',
      desc: 'Designed for every stage of a woman’s life to detect hormonal imbalances, cervical changes, and bone density changes early.',
      features: [
        'Comprehensive clinical breast & gynaecological examination',
        'Liquid-based Pap smear cervical cancer screening',
        'High-resolution pelvic ultrasound imaging',
        'Complete thyroid profile (T3, T4, TSH) & blood glucose',
        'Complete lipid panel & liver function test',
        'Serum calcium, Vitamin D3 & bone mineral profile',
        'One-on-one nutrition & hormone balance counseling'
      ]
    },
    {
      id: 'child-wellness',
      title: 'Child Wellness Package',
      subtitle: 'First-Year Growth & IAP Vaccines',
      popular: false,
      badge: 'First-Year Plan',
      accentColor: 'amber',
      borderClass: 'border border-slate-200/90 shadow-sm hover:border-amber-400',
      badgeClass: 'bg-amber-50 text-amber-700',
      desc: 'All childhood vaccinations according to IAP guidelines, combined with milestone tracking and pediatrician growth consultations.',
      features: [
        'Complete first-year vaccination schedule (IAP & WHO certified)',
        'Digital cold-chain verified vaccine storage and digital tracker',
        'Monthly pediatric height, weight & head circumference tracking',
        'Developmental milestone & motor skill assessments',
        'Infant weaning roadmap & dietitian nutrition guidance',
        'Priority pediatric OPD access and tele-triage helpline'
      ]
    }
  ];

  const packageFaqs = [
    {
      q: 'Are there any hidden costs in the Maternity Care Package?',
      a: 'No. Our packages are designed with complete cost transparency. Room stay, standard medications during delivery, nursing charges, and doctor fees are bundled upfront. Any optional upgrades or special blood products are always discussed before administration.'
    },
    {
      q: 'Does ABC Hospital support cashless insurance and TPA pre-authorization?',
      a: 'Yes. Our dedicated in-house Insurance & TPA Desk works with major health insurance companies and TPAs to process pre-authorizations smoothly for both planned maternity admissions and emergency procedures.'
    },
    {
      q: 'Can we customize our maternity package to include water comfort or private suites?',
      a: 'Absolutely. We offer private deluxe suites, companion stay amenities, and specialized hydrotherapy birthing suites. Speak with our front desk care team to personalize your birth plan.'
    }
  ];

  return (
    <div className="bg-[#fbfcfe] min-h-screen text-slate-800 selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden">
      
      {/* -------------------------------------------------------------
          Header Banner with ScrollReveal
          ------------------------------------------------------------- */}
      <section className="relative pt-32 sm:pt-40 pb-20 sm:pb-28 bg-gradient-to-b from-white via-slate-50/60 to-white border-b border-slate-200/80 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-rose-100/35 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 max-w-3xl">
          <ScrollReveal direction="up" distance={24} duration={600}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/70 text-hospital-azure text-xs font-black uppercase tracking-widest mb-4 shadow-xs">
              <CreditCard className="w-3.5 h-3.5" />
              Transparent Clinical Pricing
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-hospital-primary tracking-tight leading-[1.12] mb-6">
              Health Packages
            </h1>
            
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-2xl mx-auto">
              Maternity, well-woman, and child wellness packages that bundle your clinical care into one clear, transparent plan with zero surprise costs.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => navigate('/contact')}
                className="px-8 py-3.5 rounded-full font-bold text-sm text-white bg-hospital-azure hover:bg-blue-700 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                Inquire About Packages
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
          3 Main Concierge Packages with Staggered ScrollReveal
          ------------------------------------------------------------- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 items-stretch">
          {packageList.map((pkg, idx) => (
            <ScrollReveal
              key={pkg.id}
              delay={idx * 140}
              direction="up"
              distance={36}
              duration={750}
              className="h-full"
            >
              <div
                className={`card-luxury rounded-3xl p-8 sm:p-10 flex flex-col justify-between relative h-full transition-all group ${pkg.borderClass}`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3.5 right-8 bg-[#ff7a63] text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider shadow-md flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Most Chosen Plan</span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-black uppercase tracking-wider text-slate-400">
                      {pkg.subtitle}
                    </span>
                    {!pkg.popular && (
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${pkg.badgeClass}`}>
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-black text-hospital-primary mb-3 leading-snug group-hover:text-hospital-azure transition-colors">
                    {pkg.title}
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {pkg.desc}
                  </p>

                  <div className="space-y-3 pt-6 border-t border-slate-100 mb-8">
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 block mb-2">
                      Package Inclusions:
                    </span>
                    {pkg.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-hospital-azure shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-slate-700 font-semibold leading-snug">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100">
                  <button
                    onClick={() => navigate('/contact')}
                    className="w-full py-3.5 rounded-full font-bold text-xs uppercase tracking-wider text-white bg-hospital-azure hover:bg-blue-700 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Inquire About Package</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* -------------------------------------------------------------
          Cashless Insurance & TPA Guarantee Banner
          ------------------------------------------------------------- */}
      <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" distance={24} duration={600}>
            <div className="card-luxury rounded-3xl p-8 sm:p-12 border border-slate-200/80 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-200/60">
                  <ShieldCheck className="w-4 h-4" />
                  <span>100% Cashless Hospital Network</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-hospital-primary mb-2">
                  Cashless Insurance &amp; TPA Desk
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  We assist with pre-authorization, seamless claims processing, and documentation for leading health insurers and TPAs across Telangana.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                <button
                  onClick={() => navigate('/contact')}
                  className="px-6 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider text-white bg-hospital-azure hover:bg-blue-700 shadow-md transition-all cursor-pointer"
                >
                  Verify Your Insurance
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* -------------------------------------------------------------
          Package FAQs Accordion with ScrollReveal
          ------------------------------------------------------------- */}
      <section className="py-20 sm:py-28 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" distance={24} duration={600}>
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-hospital-azure mb-2 block">
              Clear Answers
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-hospital-primary tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {packageFaqs.map((faq, fIdx) => (
              <div
                key={fIdx}
                className="card-luxury rounded-2xl border border-slate-200/80 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === fIdx ? null : fIdx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-base text-hospital-primary hover:text-hospital-azure transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      openFaq === fIdx ? 'rotate-180 text-hospital-azure' : ''
                    }`}
                  />
                </button>
                {openFaq === fIdx && (
                  <div className="px-6 pb-6 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4 animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

    </div>
  );
}
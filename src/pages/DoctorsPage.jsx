import React from 'react';
import {
  Award,
  Clock,
  PhoneCall,
  CheckCircle2,
  Calendar,
  ArrowRight,
  ShieldCheck,
  Stethoscope,
  Sparkles,
  MapPin,
  Heart,
  Baby
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import { useNavigation } from '../context/NavigationContext';

export default function DoctorsPage() {
  const { navigate } = useNavigation();

  const doctorList = [
    {
      initials: 'SR',
      name: 'Dr. Sabitha Ramineni',
      badge: 'Senior Consultant',
      badgeColor: 'bg-blue-50 text-hospital-azure border-blue-200/80',
      monogramBg: 'from-hospital-azure via-blue-600 to-[#1d4ed8]',
      ringColor: 'ring-blue-100',
      role: 'Senior Consultant Obstetrician, Gynaecologist & Laparoscopic Surgeon · Cosmetic Gynaecology',
      qualification: 'MBBS, DGO, FMAS',
      regNo: 'Reg. No. 51482',
      experience: '19 Years of Clinical Practice',
      pedigree: 'Former Senior Consultant at Ankura Hospital & Avani Hospital, Khammam.',
      bio: 'One of Khammam’s most respected senior obstetricians, Dr. Sabitha has guided thousands of safe deliveries and pioneered advanced minimally invasive gynaecological laparoscopic procedures and cosmetic gynaecology in the region.',
      opdSchedule: 'Monday – Saturday: 10:00 AM – 2:00 PM & 5:00 PM – 8:00 PM',
      expertise: [
        'High-Risk Pregnancy & Normal Physiological Birth',
        'Advanced Laparoscopic & Hysteroscopic Surgeries',
        'Cosmetic & Functional Gynaecology',
        'Infertility Evaluation & Pre-conceptional Counseling'
      ]
    },
    {
      initials: 'VK',
      name: 'Dr. Vennela Kanuri',
      badge: 'Fertility & Laparoscopy Specialist',
      badgeColor: 'bg-rose-50 text-hospital-rose border-rose-200/80',
      monogramBg: 'from-hospital-rose via-rose-500 to-pink-600',
      ringColor: 'ring-rose-100',
      role: 'Consultant Obstetrician, Gynaecologist & Laparoscopic Surgeon · Fertility Specialist',
      qualification: 'MS (OBG), FMAS; Diploma in Cosmetic Gynaecology (ICCG)',
      regNo: 'Reg. No. 65745',
      experience: '12 Years of Clinical Practice',
      pedigree: 'Specialized Fellowship in Reproductive Medicine & Minimal Access Surgery.',
      bio: 'Known for her empathetic, patient-centered approach, Dr. Vennela is deeply committed to supporting expectant mothers through gentle birth choices, pain management, and evidence-based reproductive fertility pathways.',
      opdSchedule: 'Monday – Saturday: 10:30 AM – 2:30 PM & 5:30 PM – 8:30 PM',
      expertise: [
        'Gentle Natural Birthing & Water Comfort Support',
        'Keyhole Ovarian & Uterine Surgeries',
        'PCOS & Hormonal Restoration Clinics',
        'Couple Fertility Roadmaps & Follicular Tracking'
      ]
    },
    {
      initials: 'GM',
      name: 'Dr. U. T. Gita Meghana',
      badge: 'Neonatal Critical Care Specialist',
      badgeColor: 'bg-amber-50 text-amber-700 border-amber-200/80',
      monogramBg: 'from-amber-500 via-amber-600 to-orange-600',
      ringColor: 'ring-amber-100',
      role: 'Paediatrics & Neonatology · Level-III NICU Incharge',
      qualification: 'MD Paediatrics; Fellowship in Neonatology',
      regNo: 'Reg. No. TSMC/FMR/31240',
      experience: 'Fellowship-Trained Neonatal Specialist',
      pedigree: 'Advanced Clinical Training in Extreme Premature Infant Resuscitation.',
      bio: 'Heading ABC Hospital’s 24/7 Level-III Tertiary NICU, Dr. Gita Meghana provides round-the-clock intensive life support for delicate premature infants, respiratory distress management, and specialized developmental milestone care.',
      opdSchedule: 'Monday – Saturday: 9:30 AM – 1:30 PM & 4:30 PM – 7:30 PM (24/7 NICU On-Call)',
      expertise: [
        'Level-III NICU Intensive Life Support',
        'Extreme Premature Infant Management (<1000g)',
        'Pediatric Emergency Resuscitation & PICU',
        'IAP Childhood Immunisation & Milestones'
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
              <Award className="w-3.5 h-3.5" />
              Medical Faculty in Khammam
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-hospital-primary tracking-tight leading-[1.12] mb-6">
              Meet Our Doctors
            </h1>
            
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-2xl mx-auto">
              Experienced, qualified obstetricians, laparoscopic surgeons, and fellowship-trained neonatologists dedicated to clinical excellence and patient-first care.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => navigate('/contact')}
                className="px-8 py-3.5 rounded-full font-bold text-sm text-white bg-hospital-azure hover:bg-blue-700 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                Book an Appointment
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
          Doctors Detailed Luxury Cards Grid with Staggered ScrollReveal
          ------------------------------------------------------------- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10">
          {doctorList.map((doc, idx) => (
            <ScrollReveal
              key={idx}
              delay={idx * 140}
              direction="up"
              distance={36}
              duration={750}
              className="h-full"
            >
              <div className="card-luxury rounded-3xl p-8 sm:p-9 border border-slate-200/80 hover:border-blue-400/80 flex flex-col justify-between h-full relative group">
                <div>
                  
                  {/* Top Doctor Avatar & Status Badge */}
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${doc.monogramBg} text-white font-black text-2xl flex items-center justify-center shadow-lg ring-4 ${doc.ringColor} group-hover:scale-105 transition-all`}>
                      {doc.initials}
                    </div>

                    <div className="flex flex-col items-end gap-1.5">
                      <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider border shadow-xs ${doc.badgeColor}`}>
                        {doc.badge}
                      </span>
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                        <span>Booking coming soon</span>
                      </div>
                    </div>
                  </div>

                  {/* Doctor Name & Role */}
                  <h2 className="text-2xl sm:text-3xl font-black text-hospital-primary mb-1.5 group-hover:text-hospital-azure transition-colors">
                    {doc.name}
                  </h2>
                  <p className="text-xs font-bold text-hospital-azure leading-relaxed mb-4">
                    {doc.role}
                  </p>

                  {/* Verified Credentials Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-800 text-xs font-extrabold">
                      {doc.qualification}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-blue-50 text-hospital-azure text-xs font-bold border border-blue-200/60">
                      {doc.regNo}
                    </span>
                  </div>

                  {/* Experience & Hospital Pedigree */}
                  <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-100 mb-6">
                    <div className="flex items-center gap-2 text-xs font-black text-slate-800 mb-1">
                      <Award className="w-4 h-4 text-hospital-azure" />
                      <span>{doc.experience}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-snug">
                      {doc.pedigree}
                    </p>
                  </div>

                  {/* Doctor Bio Narrative */}
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                    {doc.bio}
                  </p>

                  {/* Core Clinical Expertise Checklist */}
                  <div className="space-y-2 pt-4 border-t border-slate-100 mb-6">
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 block mb-2">
                      Key Clinical Focus:
                    </span>
                    {doc.expertise.map((exp, eIdx) => (
                      <div key={eIdx} className="flex items-start gap-2 text-xs text-slate-700 font-semibold">
                        <CheckCircle2 className="w-4 h-4 text-hospital-azure shrink-0 mt-0.5" />
                        <span className="leading-snug">{exp}</span>
                      </div>
                    ))}
                  </div>

                </div>

                {/* Card Footer: OPD Hours & CTA */}
                <div className="pt-5 border-t border-slate-100">
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-4 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <Clock className="w-3.5 h-3.5 text-hospital-azure shrink-0" />
                    <span className="font-semibold text-[11px] leading-tight">{doc.opdSchedule}</span>
                  </div>

                  <button
                    onClick={() => navigate('/contact')}
                    className="w-full py-3 rounded-full font-bold text-xs uppercase tracking-wider text-white bg-hospital-azure hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-xs group-hover:shadow-md cursor-pointer"
                  >
                    <span>Request Appointment</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* -------------------------------------------------------------
          Emergency Consultation Banner with ScrollReveal
          ------------------------------------------------------------- */}
      <section className="py-20 sm:py-24 bg-gradient-to-r from-[#0b1626] via-[#10223b] to-[#16283d] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal direction="up" distance={24} duration={700}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold uppercase tracking-widest mb-4 border border-rose-500/30">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
              24/7 Consultant Emergency Duty
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 tracking-tight">
              Need immediate medical advice or emergency care?
            </h2>
            
            <p className="text-slate-300 text-base sm:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
              Our emergency obstetricians and neonatal critical care specialists are on-duty 24/7 at Bonakal Road, Khammam.
            </p>

            <a
              href="tel:+917075800414"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-black text-sm text-slate-900 bg-white hover:bg-slate-100 shadow-xl hover:shadow-2xl transition-all cursor-pointer"
            >
              <PhoneCall className="w-4 h-4 text-hospital-azure" />
              <span>Call Emergency Desk: +91 70758 00414</span>
            </a>
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
}
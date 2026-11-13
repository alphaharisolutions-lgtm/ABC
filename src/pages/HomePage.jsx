import React, { useState } from 'react';
import Hero from '../components/Hero';
import ScrollReveal from '../components/ScrollReveal';
import PluckedText from '../components/PluckedText';
import StackedCareCards from '../components/StackedCareCards';
import CentresStackReveal from '../components/CentresStackReveal';
import FocusGallery from '../components/FocusGallery';
import DoctorsStackReveal from '../components/DoctorsStackReveal';
import PatientServicesHelix from '../components/PatientServicesHelix';
import PackagesScrollServices from '../components/PackagesScrollServices';
import HealthLibraryRotateCarousel from '../components/HealthLibraryRotateCarousel';
import FlexTestimonial from '../components/FlexTestimonial';
import ShaderOfferBanner from '../components/ShaderOfferBanner';
import PinpointMap from '../components/PinpointMap';
import { useNavigation } from '../context/NavigationContext';
import {
  ArrowRight,
  Heart,
  Baby,
  Activity,
  ShieldCheck,
  Award,
  CheckCircle2,
  MapPin,
  Phone,
  Clock,
  Sparkles,
  Stethoscope,
  Calendar,
  Building,
  FileText,
  CreditCard,
  FlaskConical,
  Pill,
  Camera,
  MessageSquare,
  Navigation as NavigationIcon,
  Quote,
  BookOpen,
  ChevronRight,
  ExternalLink,
  Check
} from 'lucide-react';

export default function HomePage({ onSelectService, onAppointmentSuccess }) {
  const { navigate } = useNavigation();
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <div className="bg-[#fbfcfe] text-slate-800 selection:bg-blue-100 selection:text-blue-900 overflow-x-clip">
      
      {/* -------------------------------------------------------------
          1. HERO SECTION (STRICTLY PRESERVED 100%)
          Contains "Empowering Care" single-line headline with animation,
          concentric womb orbit with embryo.mp4 & 9 month baby images,
          and light maternal background contours.
          ------------------------------------------------------------- */}
      <Hero />

      {/* -------------------------------------------------------------
          2. HOW CAN WE CARE FOR YOU TODAY? (SCROLL ANIMATIONS + LUXURY CARDS)
          ------------------------------------------------------------- */}
      <section className="pt-20 pb-12 relative overflow-x-clip bg-gradient-to-b from-white via-slate-50/60 to-white border-y border-slate-200/60">
        
        {/* Subtle Ambient Background Lighting */}
        <div className="absolute top-1/2 -left-32 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/3 -right-32 w-96 h-96 bg-rose-100/30 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <ScrollReveal direction="up" distance={16} duration={350}>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50/90 border border-blue-200/70 text-hospital-azure text-xs font-black tracking-widest uppercase mb-4 shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-hospital-azure animate-pulse"></span>
                Continuum of Care
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-hospital-primary tracking-tight leading-[1.15]">
                How can we care for you today?
              </h2>
              <p className="text-slate-500 text-sm sm:text-base mt-3 max-w-xl mx-auto leading-relaxed">
                Select your care pathway to explore clinical specialisations, world-class consultant doctors, and dedicated hospital suites.
              </p>
            </div>
          </ScrollReveal>

          {/* Stacking Care Pathway Cards on Scroll (One by One on One) */}
          <StackedCareCards onNavigate={navigate} />

        </div>
      </section>

      {/* -------------------------------------------------------------
          3. OUR CENTRES OF EXCELLENCE (FRAMER STACK REVEAL SCROLL)
          ------------------------------------------------------------- */}
      <section className="py-12 sm:py-16 relative overflow-x-clip bg-gradient-to-b from-white via-slate-50/50 to-white">
        <CentresStackReveal onNavigate={navigate} />
      </section>

      {/* -------------------------------------------------------------
          4. WHY CHOOSE ABC? (FRAMER FOCUS GALLERY ANIMATION)
          ------------------------------------------------------------- */}
      <section className="relative overflow-x-clip bg-gradient-to-b from-slate-50/80 via-white to-slate-50/80 border-y border-slate-200/70">
        <FocusGallery onNavigate={navigate} />
      </section>

      {/* -------------------------------------------------------------
          5. MEET OUR DOCTORS (FRAMER STACK SCROLL REVEAL ANIMATION)
          ------------------------------------------------------------- */}
      <DoctorsStackReveal onNavigate={navigate} />

      {/* -------------------------------------------------------------
          6. PATIENT SERVICES (FRAMER PASSAGE 3D HELIX GALLERY)
          ------------------------------------------------------------- */}
      <PatientServicesHelix onNavigate={navigate} />

      {/* -------------------------------------------------------------
          7. HEALTH PACKAGES (FRAMER SCROLL SERVICES ANIMATION)
          ------------------------------------------------------------- */}
      <PackagesScrollServices onNavigate={navigate} />

      {/* -------------------------------------------------------------
          8. WHAT OUR PATIENTS SAY (FRAMER FLEX TESTIMONIAL SCROLL SHUFFLE)
          ------------------------------------------------------------- */}
      <FlexTestimonial />

      {/* -------------------------------------------------------------
          9. HEALTH LIBRARY (FRAMER ROTATE CAROUSEL STYLE)
          ------------------------------------------------------------- */}
      <HealthLibraryRotateCarousel onReadArticle={setSelectedArticle} />

      {/* -------------------------------------------------------------
          10. VISIT US (SCROLL ANIMATION + CAMPUS BLOCK + PINPOINT MAP)
          ------------------------------------------------------------- */}
      <section id="visit-us-section" className="py-16 sm:py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <ScrollReveal direction="zoom" distance={18} duration={420}>
            <div className="bg-gradient-to-br from-[#0b1626] via-[#10223b] to-[#16283d] rounded-[32px] sm:rounded-4xl p-6 sm:p-10 lg:p-12 text-white relative overflow-hidden shadow-2xl border border-white/10">
              
              <div className="absolute -right-20 -bottom-20 w-[500px] h-[500px] rounded-full bg-blue-600/10 blur-3xl pointer-events-none"></div>

              {/* 2-Column Responsive Layout: Left Details, Right Pinpoint Map */}
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                
                {/* Left Information Column */}
                <div className="lg:col-span-6 flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-hospital-cyan text-xs font-black tracking-widest uppercase mb-4">
                      <MapPin className="w-3.5 h-3.5" />
                      Hospital Campus &amp; Location
                    </div>

                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 tracking-tight">
                      Visit us
                    </h2>
                    
                    <div className="space-y-4 mb-8">
                      <p className="text-slate-200 text-base sm:text-lg leading-relaxed flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-hospital-cyan shrink-0 mt-1" />
                        <span>6-2-70/1, Bonakal Road, Jammibanda, Khammam, Telangana – 507001</span>
                      </p>

                      <div className="flex flex-wrap gap-3.5 pt-1 text-sm">
                        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10">
                          <Clock className="w-4 h-4 text-hospital-cyan" />
                          <span><strong className="text-white">OPD:</strong> Mon–Sat</span>
                        </div>
                        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping"></span>
                          <span><strong className="text-white">Emergency:</strong> 24/7, every day</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3.5 pt-2">
                    <a
                      href="https://maps.google.com/?q=6-2-70/1,+Bonakal+Road,+Jammibanda,+Khammam,+Telangana+507001"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white text-slate-900 font-bold text-sm hover:bg-slate-100 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02] cursor-pointer"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-4 h-4 text-slate-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                    <a
                      href="tel:+917075800414"
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-sm border border-white/15 transition-all"
                    >
                      <Phone className="w-4 h-4 text-hospital-cyan" />
                      <span>+91 70758 00414</span>
                    </a>
                  </div>
                </div>

                {/* Right Column: Framer Pinpoint Map */}
                <div className="lg:col-span-6 w-full">
                  <PinpointMap
                    lat={17.2473}
                    lng={80.1514}
                    zoom={15.4}
                    title="ABC Hospital"
                    subtitle="Bonakal Road, Jammibanda, Khammam"
                  />
                </div>

              </div>

            </div>
          </ScrollReveal>

        </div>
      </section>

      {/* -------------------------------------------------------------
          11. TAKE THE NEXT STEP TOWARDS A HEALTHIER TOMORROW. (FRAMER SHADER OFFER BANNER)
          ------------------------------------------------------------- */}
      <ShaderOfferBanner />

      {/* Article Detail Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-black bg-blue-50 text-hospital-azure mb-3 uppercase tracking-wider">
              {selectedArticle.tag}
            </span>
            <h3 className="text-2xl font-black text-hospital-primary mb-2">
              {selectedArticle.title}
            </h3>
            <p className="text-sm font-bold text-slate-500 mb-4">
              {selectedArticle.subtitle}
            </p>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              {selectedArticle.content}
            </p>
            <button
              onClick={() => setSelectedArticle(null)}
              className="w-full py-3.5 rounded-full bg-hospital-azure text-white font-bold text-sm hover:bg-blue-700 transition-colors cursor-pointer shadow-md"
            >
              Close Article
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
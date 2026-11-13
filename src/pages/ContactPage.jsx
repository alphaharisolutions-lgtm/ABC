import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Send,
  Navigation,
  ExternalLink,
  PhoneCall,
  Sparkles
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

export default function ContactPage({ onAppointmentSuccess }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    emailAddress: '',
    department: 'Maternity & Delivery',
    preferredDate: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      if (onAppointmentSuccess) onAppointmentSuccess();
      setFormData({
        fullName: '',
        phoneNumber: '',
        emailAddress: '',
        department: 'Maternity & Delivery',
        preferredDate: '',
        message: ''
      });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1000);
  };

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
              Patient Care Desk &amp; Campus Location
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-hospital-primary tracking-tight leading-[1.12] mb-6">
              Contact &amp; Appointments
            </h1>
            
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-2xl mx-auto">
              Our front desk care team is available 24/7 to answer your clinical questions, schedule doctor appointments, or coordinate emergency admissions.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* -------------------------------------------------------------
          Main 2-Column Contact & Interactive Booking Form with ScrollReveal
          ------------------------------------------------------------- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Campus Info, Hours, 24/7 Emergency */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* 24/7 Emergency Dispatch Block */}
            <ScrollReveal direction="up" distance={28} duration={650}>
              <div className="p-7 rounded-3xl bg-gradient-to-br from-rose-500 to-rose-700 text-white shadow-xl relative overflow-hidden">
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="w-3 h-3 rounded-full bg-white animate-ping"></span>
                  <span className="text-xs font-black uppercase tracking-widest text-white/90">
                    24/7 Emergency &amp; Ambulance Desk
                  </span>
                </div>
                <h3 className="text-2xl font-black mb-2">Immediate Critical Intake</h3>
                <p className="text-white/80 text-xs sm:text-sm leading-relaxed mb-5">
                  Labor suites, emergency obstetricians, and Level-III NICU neonatologists are on active duty every minute of the year.
                </p>
                <a
                  href="tel:+917075800414"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-rose-700 font-black text-sm shadow-md hover:bg-slate-100 transition-all"
                >
                  <Phone className="w-4 h-4 text-rose-700" />
                  <span>Call +91 70758 00414</span>
                </a>
              </div>
            </ScrollReveal>

            {/* Campus Address Card */}
            <ScrollReveal delay={100} direction="up" distance={28} duration={650}>
              <div className="card-luxury rounded-3xl p-7 border border-slate-200/80">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-hospital-azure flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                      Hospital Campus
                    </span>
                    <h3 className="text-lg font-black text-hospital-primary mb-1">
                      ABC Advanced Birth Care Hospital
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                      6-2-70/1, Bonakal Road, Jammibanda, Khammam, Telangana – 507001
                    </p>
                  </div>
                </div>

                <a
                  href="https://maps.google.com/?q=6-2-70/1,+Bonakal+Road,+Jammibanda,+Khammam,+Telangana+507001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-full font-bold text-xs uppercase tracking-wider text-hospital-azure bg-blue-50 hover:bg-hospital-azure hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </ScrollReveal>

            {/* Timings Card */}
            <ScrollReveal delay={200} direction="up" distance={28} duration={650}>
              <div className="card-luxury rounded-3xl p-7 border border-slate-200/80">
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                      Department Hours
                    </span>
                    <h3 className="text-lg font-black text-hospital-primary">
                      Operational Timings
                    </h3>
                  </div>
                </div>

                <div className="space-y-3 text-xs text-slate-600">
                  <div className="flex justify-between pb-2 border-b border-slate-100">
                    <span className="font-bold text-slate-800">OPD Clinics:</span>
                    <span>Mon–Sat: 10 AM – 2 PM &amp; 5 PM – 8 PM</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-slate-100">
                    <span className="font-bold text-slate-800">Emergency &amp; Labor:</span>
                    <span className="text-rose-600 font-bold">24 Hours / 7 Days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-bold text-slate-800">Pharmacy &amp; Lab:</span>
                    <span className="text-hospital-azure font-bold">Round-the-Clock (24/7)</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Email Contact Card */}
            <ScrollReveal delay={300} direction="up" distance={28} duration={650}>
              <div className="card-luxury rounded-3xl p-6 border border-slate-200/80 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 block">
                    Direct Email Inquiries
                  </span>
                  <a
                    href="mailto:arogyahealthcityllp@gmail.com"
                    className="text-xs sm:text-sm font-bold text-hospital-primary hover:text-hospital-azure transition-colors break-all"
                  >
                    arogyahealthcityllp@gmail.com
                  </a>
                </div>
              </div>
            </ScrollReveal>

          </div>

          {/* Right Column: Luxury Interactive Booking Form */}
          <div className="lg:col-span-7">
            <ScrollReveal direction="zoom" distance={30} duration={750}>
              <div className="card-luxury rounded-4xl p-8 sm:p-12 border border-slate-200/90 shadow-xl bg-white relative">
                
                <div className="mb-8">
                  <span className="text-xs font-black uppercase tracking-widest text-hospital-azure mb-2 block">
                    Fast Online Request
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-hospital-primary">
                    Request an Appointment
                  </h2>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1">
                    Fill out the form below. Our patient care coordinators will call you back within 15 minutes to confirm your slot.
                  </p>
                </div>

                {submitted && (
                  <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center gap-3 animate-in fade-in">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>Thank you! Your appointment request has been submitted. Our hospital front desk in Khammam will contact you shortly.</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Full Name & Phone Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-2">
                        Patient Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Priya Sharma"
                        className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-hospital-azure text-sm text-slate-800 bg-slate-50/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-2">
                        Mobile Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        required
                        placeholder="e.g. 98484 50414"
                        className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-hospital-azure text-sm text-slate-800 bg-slate-50/50"
                      />
                    </div>
                  </div>

                  {/* Email & Preferred Department */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-2">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        name="emailAddress"
                        value={formData.emailAddress}
                        onChange={handleChange}
                        placeholder="name@example.com"
                        className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-hospital-azure text-sm text-slate-800 bg-slate-50/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-2">
                        Select Department *
                      </label>
                      <select
                        name="department"
                        value={formData.department}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-hospital-azure text-sm text-slate-800 bg-slate-50/50"
                      >
                        <option value="Maternity & Delivery">Maternity &amp; Delivery</option>
                        <option value="High-Risk Obstetrics">High-Risk Obstetrics</option>
                        <option value="Women's Health & Gynaecology">Women's Health &amp; Gynaecology</option>
                        <option value="Laparoscopic Surgery">Laparoscopic Surgery</option>
                        <option value="Fertility & Reproductive Medicine">Fertility &amp; Reproductive Medicine</option>
                        <option value="Paediatrics & Child Health">Paediatrics &amp; Child Health</option>
                        <option value="Neonatology & Level-III NICU">Neonatology &amp; Level-III NICU</option>
                        <option value="Ultrasound & Scans">Ultrasound &amp; Scans</option>
                      </select>
                    </div>
                  </div>

                  {/* Preferred Date */}
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-2">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-hospital-azure text-sm text-slate-800 bg-slate-50/50"
                    />
                  </div>

                  {/* Message / Symptoms Notes */}
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-2">
                      How Can We Help You? (Brief Description)
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Mention any symptoms, gestational week, or specific consultant you wish to see..."
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:border-hospital-azure text-sm text-slate-800 bg-slate-50/50 resize-none"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-full font-black text-sm uppercase tracking-wider text-[#2b2e3a] bg-[#ff7a63] hover:bg-[#ff6950] shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Submitting Request...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Confirm Appointment Request</span>
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-slate-400 text-center leading-tight">
                    For life-threatening or labor emergencies, call our 24/7 hotline directly at <strong>+91 70758 00414</strong>.
                  </p>

                </form>

              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>

    </div>
  );
}
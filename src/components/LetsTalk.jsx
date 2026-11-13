import React, { useState } from 'react';
import { Phone, Mail, MapPin, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';

export default function LetsTalk({ onAppointmentSuccess }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    emailAddress: '',
    serviceInterest: '',
    preferredDate: '',
    stageOfPregnancy: 'planning',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      onAppointmentSuccess();
      setFormData({
        fullName: '',
        phoneNumber: '',
        emailAddress: '',
        serviceInterest: '',
        preferredDate: '',
        stageOfPregnancy: 'planning',
        message: ''
      });
    }, 1000);
  };

  return (
    <section id="lets-talk" className="relative py-20 sm:py-28 bg-gradient-to-b from-hospital-navy to-hospital-darkest text-white">
      {/* Anchor target for Contact nav link */}
      <span id="contact" className="absolute -top-20"></span>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Contact Info Column */}
          <div className="lg:col-span-5">
            <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-wider text-hospital-cyan bg-white/10 px-3.5 py-1 rounded-full mb-4">
              Reach Out
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6">
              Let's Talk About Your Birth Journey
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-10">
              Whether you are planning your pregnancy, seeking a second opinion, or ready to book an exclusive hospital tour, our medical concierges are here to assist.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 text-hospital-cyan flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    24/7 Emergency &amp; Appointment Helpline
                  </span>
                  <a
                    href="tel:+917075800414"
                    className="text-lg sm:text-xl font-bold text-hospital-cyan hover:underline block"
                  >
                    +91 70758 00414
                  </a>
                  <span className="text-xs text-slate-400">Also: 98484 50414 · 92984 50414</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 text-hospital-cyan flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Email Correspondence
                  </span>
                  <a
                    href="mailto:arogyahealthcityllp@gmail.com"
                    className="text-base sm:text-lg font-bold text-white hover:text-hospital-cyan block break-all"
                  >
                    arogyahealthcityllp@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 text-hospital-cyan flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Hospital Campus Location
                  </span>
                  <p className="text-white font-medium text-sm sm:text-base leading-snug">
                    6-2-70/1, Bonakal Road, Jammibanda,<br />
                    Khammam, Telangana – 507001
                  </p>
                  <span className="text-xs text-slate-400 block mt-1">OPD: Mon–Sat · Emergency: 24/7</span>
                </div>
              </div>
            </div>

            {/* Accreditations */}
            <div className="flex flex-wrap gap-2.5 pt-6 border-t border-white/10">
              <span className="px-3.5 py-1.5 rounded-full bg-white/10 text-xs font-semibold text-slate-200 border border-white/15">
                JCI Accredited
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-white/10 text-xs font-semibold text-slate-200 border border-white/15">
                Level-III NICU Certified
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-white/10 text-xs font-semibold text-slate-200 border border-white/15">
                Baby-Friendly Hospital (BFHI)
              </span>
            </div>
          </div>

          {/* Right Consultation Booking Card */}
          <div className="lg:col-span-7">
            <div className="bg-white text-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl">
              <div className="mb-8">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-hospital-primary mb-2">
                  Schedule a Consultation or Tour
                </h3>
                <p className="text-slate-500 text-sm sm:text-base">
                  Fill out the details below and our patient care team will get back to you within 2 hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-hospital-primary mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Jane Foster"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-hospital-primary focus:ring-2 focus:ring-hospital-primary/10 transition-all text-sm outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-hospital-primary mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      required
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      placeholder="e.g. (555) 000-1234"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-hospital-primary focus:ring-2 focus:ring-hospital-primary/10 transition-all text-sm outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-hospital-primary mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="emailAddress"
                      required
                      value={formData.emailAddress}
                      onChange={handleChange}
                      placeholder="jane@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-hospital-primary focus:ring-2 focus:ring-hospital-primary/10 transition-all text-sm outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-hospital-primary mb-1">
                      Care Area *
                    </label>
                    <select
                      name="serviceInterest"
                      required
                      value={formData.serviceInterest}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-hospital-primary focus:ring-2 focus:ring-hospital-primary/10 transition-all text-sm outline-none"
                    >
                      <option value="">Select Care Interest</option>
                      <option value="maternity">Comprehensive Maternity Care</option>
                      <option value="high-risk">High-Risk Obstetrics &amp; Fetal Medicine</option>
                      <option value="painless-birth">Painless Delivery / Suite Tour</option>
                      <option value="nicu">NICU Consultation</option>
                      <option value="postnatal">Postnatal &amp; Lactation Support</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-hospital-primary mb-1">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-hospital-primary focus:ring-2 focus:ring-hospital-primary/10 transition-all text-sm outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-hospital-primary mb-1">
                      Stage of Pregnancy / Gestation
                    </label>
                    <select
                      name="stageOfPregnancy"
                      value={formData.stageOfPregnancy}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-hospital-primary focus:ring-2 focus:ring-hospital-primary/10 transition-all text-sm outline-none"
                    >
                      <option value="planning">Preconception / Planning</option>
                      <option value="1st-trimester">1st Trimester (1-12 weeks)</option>
                      <option value="2nd-trimester">2nd Trimester (13-27 weeks)</option>
                      <option value="3rd-trimester">3rd Trimester (28+ weeks)</option>
                      <option value="postnatal">Recently Delivered</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-hospital-primary mb-1">
                    How can our care team assist you?
                  </label>
                  <textarea
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your birth preferences, questions, or specific needs..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-hospital-primary focus:ring-2 focus:ring-hospital-primary/10 transition-all text-sm outline-none resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full text-base font-bold text-white bg-hospital-primary hover:bg-hospital-navy shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Processing Request...</span>
                  ) : (
                    <>
                      <span>Confirm Appointment Request</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-slate-400 pt-2 flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>HIPAA Compliant &amp; Confidential. We never share your medical details.</span>
                </p>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

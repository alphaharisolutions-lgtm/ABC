import React from 'react';
import { Heart, Activity, Star } from 'lucide-react';

export default function OurStory() {
  return (
    <section id="our-story" className="relative py-20 sm:py-28 bg-hospital-subtle">
      {/* Anchor target for About nav link */}
      <span id="about" className="absolute -top-20"></span>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7">
            <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-wider text-hospital-azure bg-hospital-azure/10 px-3.5 py-1 rounded-full mb-4">
              Part of Arogya Hospitals Family, Khammam
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-hospital-primary tracking-tight leading-tight mb-6">
              One Continuum of Care
            </h2>
            <p className="text-lg sm:text-xl font-semibold text-slate-700 leading-snug mb-6">
              A hospital built around one idea: women, mothers and children deserve one continuum of care — under one roof, from one team that knows them.
            </p>

            <div className="space-y-4 text-slate-600 text-base leading-relaxed mb-8">
              <p>
                Most families meet us at a beginning — planning a pregnancy, expecting a baby, or holding a newborn. ABC Advanced Birth Care Hospital exists so that from that first moment onwards, every stage of care happens in one place: gynaecology and fertility, pregnancy and delivery, newborn intensive care, and the paediatric care that follows a child through the growing years.
              </p>
              <p>
                That continuity is not a slogan; it is how our hospital in Khammam is organised. Our seven Centres of Excellence share one campus, one unified record of your care, and one compassionate culture — so the obstetrician who delivers your baby and the neonatologist who receives them are colleagues, not strangers.
              </p>
              <p>
                As the dedicated mother &amp; child hospital of the Arogya Hospitals family (grown from a 30-bed facility in 2016 to a 300-bed network across 1,20,000 sq ft), ABC brings that same clinical standard to every family in Telangana.
              </p>
            </div>

            {/* Feature Highlights */}
            <div className="space-y-4 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-hospital-azure/10 text-hospital-azure flex items-center justify-center shrink-0">
                  <Heart className="w-5 h-5 fill-current text-hospital-rose" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-hospital-primary">Evidence-Based Medicine in Plain Language</h4>
                  <p className="text-sm text-slate-500">We support normal delivery where it is safe, intervene without delay when needed, and involve you in every decision.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-hospital-azure/10 text-hospital-azure flex items-center justify-center shrink-0">
                  <Activity className="w-5 h-5 text-hospital-azure" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-hospital-primary">24/7 Maternal &amp; Neonatal Emergency</h4>
                  <p className="text-sm text-slate-500">Continuous emergency and critical care with Level-III NICU &amp; PICU readiness every hour of every day.</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#care-options"
                className="px-8 py-3.5 rounded-full text-base font-bold text-white bg-hospital-primary hover:bg-hospital-navy shadow-md transition-all"
              >
                Our Centres of Excellence
              </a>
              <a
                href="#specialists"
                className="px-8 py-3.5 rounded-full text-base font-bold text-hospital-primary border-2 border-hospital-primary/30 hover:border-hospital-primary hover:bg-hospital-primary hover:text-white transition-all"
              >
                Meet Doctors
              </a>
            </div>
          </div>

          {/* Right Visual Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-slate-100 group">
              <img
                src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=85"
                alt="Expert compassionate medical specialist attending to family at ABC Hospital"
                className="w-full h-[480px] sm:h-[540px] object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Tag on image */}
              <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-full shadow-lg flex items-center gap-3">
                <span className="text-hospital-azure font-bold text-lg">✳</span>
                <div className="text-left">
                  <p className="text-xs font-bold text-hospital-primary">24/7 Dedicated Care Team</p>
                  <p className="text-[10px] text-slate-500">Always by your family’s side</p>
                </div>
              </div>
            </div>

            {/* Floating review card */}
            <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-white p-5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4">
              <div className="flex -space-x-2">
                <img
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=120&q=80"
                  alt="Doctor avatar"
                  className="w-10 h-10 rounded-full border-2 border-white object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=120&q=80"
                  alt="Doctor avatar"
                  className="w-10 h-10 rounded-full border-2 border-white object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1594824813511-205e4fa01948?auto=format&fit=crop&w=120&q=80"
                  alt="Doctor avatar"
                  className="w-10 h-10 rounded-full border-2 border-white object-cover"
                />
              </div>
              <div>
                <div className="flex text-amber-400 text-xs mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-xs font-bold text-slate-800">4.9 / 5 Hospital Rating</p>
                <p className="text-[10px] text-slate-500">3,200+ Verified Patient Reviews</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

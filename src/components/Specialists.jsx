import React from 'react';
import { doctors } from '../data/hospitalData';

export default function Specialists() {
  return (
    <section id="specialists" className="relative py-20 sm:py-28 bg-blush">
      {/* Anchor target for Doctors nav link */}
      <span id="doctors" className="absolute -top-20"></span>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-wider text-hospital-azure bg-hospital-azure/10 px-3.5 py-1 rounded-full mb-3">
            Khammam Medical Team
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-hospital-primary tracking-tight mb-4">
            Meet Our Doctors
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Experienced obstetricians, laparoscopic surgeons, and neonatologists dedicated to clinical excellence and compassionate care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doc, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-slate-200 bg-hospital-subtle/50 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group flex flex-col justify-between"
            >
              <div>
                <div className="relative h-72 sm:h-80 overflow-hidden bg-slate-200">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 rounded-full bg-white/95 text-hospital-primary text-xs font-extrabold shadow-sm">
                      {doc.badge}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3.5 py-1 rounded-full bg-hospital-primary/90 text-white text-xs font-bold backdrop-blur-sm">
                      {doc.specialty}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <h3 className="text-xl font-bold text-hospital-primary mb-1">
                    {doc.name}
                  </h3>
                  <p className="text-xs font-bold text-slate-500 mb-2">
                    {doc.qualification}
                  </p>
                  <p className="text-sm font-semibold text-hospital-azure mb-3">
                    {doc.role}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {doc.desc}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-0">
                <a
                  href="#lets-talk"
                  className="w-full block text-center py-2.5 rounded-full text-sm font-bold text-hospital-primary border border-hospital-primary/20 hover:border-hospital-primary hover:bg-hospital-primary hover:text-white transition-all"
                >
                  Consult with {doc.name.split(' ')[1]}
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

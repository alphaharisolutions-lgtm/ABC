import React from 'react';
import { CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { packages } from '../data/hospitalData';

export default function PackagesSection() {
  return (
    <section id="packages" className="relative py-20 sm:py-28 bg-[#f8fafc] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-wider text-hospital-azure bg-hospital-azure/10 px-3.5 py-1 rounded-full mb-3">
            Transparent Care Plans
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-hospital-primary tracking-tight mb-4">
            Health Packages
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Maternity, well-woman, and child wellness packages that bundle your clinical care into one clear, transparent plan.
          </p>
        </div>

        {/* 3 Packages Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-3xl p-8 transition-all duration-300 flex flex-col justify-between relative ${
                pkg.popular
                  ? 'bg-white border-2 border-hospital-azure shadow-xl ring-4 ring-blue-50'
                  : 'bg-white border border-slate-200 shadow-sm hover:shadow-lg'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3.5 right-6 bg-hospital-azure text-white px-3.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>Most Chosen</span>
                </div>
              )}

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                  {pkg.subtitle}
                </span>
                <h3 className="text-2xl font-black text-hospital-primary mb-3">
                  {pkg.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {pkg.desc}
                </p>

                <div className="space-y-3 pt-4 border-t border-slate-100 mb-8">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    What's Included:
                  </span>
                  {pkg.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-hospital-azure shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-slate-700 font-medium leading-snug">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <a
                  href="#contact"
                  className={`w-full py-3 px-4 rounded-full text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                    pkg.popular
                      ? 'bg-hospital-azure hover:bg-hospital-azureHover text-white shadow-md'
                      : 'bg-hospital-primary hover:bg-hospital-darkest text-white shadow-sm'
                  }`}
                >
                  <span>Inquire About Package</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

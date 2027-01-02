import React from 'react';
import { X, Check } from 'lucide-react';

export default function CareModal({ service, onClose, onBookAppointment }) {
  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-hospital-darkest/80 transition-opacity"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="relative w-full max-w-2xl bg-white rounded-3xl max-h-full p-6 sm:p-10 shadow-2xl overflow-y-auto transition-all transform animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <span className="inline-block text-xs font-bold text-hospital-azure uppercase tracking-wider mb-2">
          Care Option {service.number}
        </span>

        <h3 className="text-2xl sm:text-3xl font-extrabold text-hospital-primary mb-4 leading-snug">
          {service.title}
        </h3>

        <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
          {service.fullDesc}
        </p>

        <div className="border-y border-slate-100 py-6 mb-8">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
            Included Clinical &amp; Care Services
          </h4>
          <ul className="space-y-3">
            {service.specs.map((spec, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                </span>
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onBookAppointment();
            }}
            className="px-8 py-3 rounded-full text-sm font-bold text-white bg-hospital-primary hover:bg-hospital-navy shadow-md transition-all"
          >
            Book This Service
          </a>
          <button
            onClick={onClose}
            className="px-6 py-3 rounded-full text-sm font-bold text-slate-600 hover:bg-slate-100 transition-all"
          >
            Back to Options
          </button>
        </div>
      </div>
    </div>
  );
}

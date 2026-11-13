import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { faqs } from '../data/hospitalData';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section id="faq" className="py-20 sm:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-wider text-hospital-azure bg-hospital-azure/10 px-3.5 py-1 rounded-full mb-3">
            Answers &amp; Clarity
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-hospital-primary tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Find immediate answers about our maternity admission, birth suites, insurance, and medical protocols.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`border rounded-2xl transition-all duration-200 overflow-hidden ${
                  isOpen ? 'border-slate-300 shadow-sm bg-hospital-subtle/40' : 'border-slate-200 bg-white'
                }`}
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-6 sm:p-7 text-left flex items-center justify-between gap-4"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-bold text-hospital-primary">
                    {faq.question}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0 text-hospital-primary">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 sm:px-7 pb-6 sm:pb-7 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-100/80 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonials } from '../data/hospitalData';

export default function PatientStories() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const prevStory = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const nextStory = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section id="patient-stories" className="relative py-20 sm:py-24 bg-slate-100">
      {/* Anchor target for Patient Services nav link */}
      <span id="patient-services" className="absolute -top-20"></span>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-4">
            <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-wider text-hospital-azure bg-hospital-azure/10 px-3.5 py-1 rounded-full mb-3">
              Heartfelt Journeys
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-hospital-primary tracking-tight mb-4">
              Words From Our Families
            </h2>
            <p className="text-slate-600 text-base mb-8">
              Every birth story is sacred. Here is what parents have shared about their experience with ABC Hospital.
            </p>

            <div className="flex items-center gap-3">
              <button
                onClick={prevStory}
                className="w-12 h-12 rounded-full border-2 border-hospital-primary text-hospital-primary hover:bg-hospital-primary hover:text-white flex items-center justify-center transition-colors"
                aria-label="Previous story"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextStory}
                className="w-12 h-12 rounded-full border-2 border-hospital-primary text-hospital-primary hover:bg-hospital-primary hover:text-white flex items-center justify-center transition-colors"
                aria-label="Next story"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="relative bg-white rounded-3xl p-8 sm:p-12 shadow-xl min-h-[300px] flex flex-col justify-between">
              <div className="text-6xl text-slate-300 font-serif leading-none mb-4 select-none">
                “
              </div>

              <blockquote className="text-xl sm:text-2xl font-serif italic text-slate-800 leading-relaxed mb-8">
                {testimonials[current].quote}
              </blockquote>

              <div className="border-t border-slate-100 pt-6 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-hospital-primary text-base sm:text-lg">
                    {testimonials[current].author}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-500">
                    {testimonials[current].context}
                  </p>
                </div>
                <div className="flex gap-1.5">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrent(i)}
                      className={`h-2 rounded-full transition-all ${
                        i === current ? 'w-8 bg-hospital-azure' : 'w-2 bg-slate-200'
                      }`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

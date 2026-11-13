import React, { useState, useEffect, useRef } from 'react';
import { hospitalStats } from '../data/hospitalData';

export default function StatsRibbon() {
  const [counts, setCounts] = useState(hospitalStats.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          hospitalStats.forEach((stat, idx) => {
            const duration = 2000;
            const startTime = performance.now();

            const update = (now) => {
              const elapsed = now - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = eased * stat.value;

              setCounts((prev) => {
                const next = [...prev];
                next[idx] = stat.isDecimal ? current.toFixed(1) : Math.floor(current);
                return next;
              });

              if (progress < 1) {
                requestAnimationFrame(update);
              } else {
                setCounts((prev) => {
                  const next = [...prev];
                  next[idx] = stat.isDecimal ? stat.value.toFixed(1) : stat.value;
                  return next;
                });
              }
            };

            requestAnimationFrame(update);
          });
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} className="bg-white border-y border-slate-200/80 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
          {hospitalStats.map((stat, i) => (
            <div key={i} className="pt-6 first:pt-0 lg:pt-0 px-4">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-hospital-primary tracking-tight mb-2">
                {counts[i].toLocaleString()}
                <span className="text-hospital-azure">{stat.suffix}</span>
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-500 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

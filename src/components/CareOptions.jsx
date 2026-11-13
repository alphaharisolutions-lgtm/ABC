import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { careServices } from '../data/hospitalData';

export default function CareOptions({ onSelectService }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const wrapperRef = useRef(null);

  const [translateX, setTranslateX] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const checkViewport = () => {
      setIsDesktop(window.innerWidth > 1024);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    const handleScroll = () => {
      if (!sectionRef.current || !trackRef.current || !wrapperRef.current) return;

      const section = sectionRef.current;
      const track = trackRef.current;
      const wrapper = wrapperRef.current;

      const trackWidth = track.scrollWidth;
      const wrapperWidth = wrapper.clientWidth;
      const maxScroll = Math.max(trackWidth - wrapperWidth + 100, 0);

      // Set section height to create enough scroll distance
      section.style.height = `${window.innerHeight + maxScroll}px`;

      const rect = section.getBoundingClientRect();
      const scrollTravel = -rect.top;

      if (scrollTravel >= 0 && scrollTravel <= maxScroll) {
        const prog = maxScroll > 0 ? scrollTravel / maxScroll : 0;
        setProgress(prog);
        setTranslateX(-scrollTravel);
      } else if (scrollTravel < 0) {
        setProgress(0);
        setTranslateX(0);
      } else if (scrollTravel > maxScroll) {
        setProgress(1);
        setTranslateX(-maxScroll);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isDesktop]);

  const shiftCards = (direction) => {
    const cardStep = 410;
    if (isDesktop && sectionRef.current) {
      const track = trackRef.current;
      const wrapper = wrapperRef.current;
      const maxScroll = Math.max(track.scrollWidth - wrapper.clientWidth + 100, 0);
      const newX = Math.max(Math.min(translateX + direction * cardStep, 0), -maxScroll);
      const targetScroll = sectionRef.current.offsetTop - newX;
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    } else if (wrapperRef.current) {
      wrapperRef.current.scrollBy({ left: -direction * cardStep, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="care-options"
      className="relative bg-gradient-to-br from-hospital-navy via-hospital-slate to-hospital-darkest text-white transition-all overflow-hidden"
    >
      {/* Anchor targets for nav links */}
      <span id="specialties" className="absolute -top-20"></span>
      <span id="centres-of-excellence" className="absolute -top-20"></span>
      <span id="packages" className="absolute -top-20"></span>
      <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col lg:flex-row items-center justify-between w-full">
        
        {/* Left Column (Sticky Intro) */}
        <div className="w-full lg:w-[38%] max-w-xl p-8 sm:p-12 lg:p-16 shrink-0 z-10">
          <div className="inline-flex items-center gap-2 text-hospital-cyan text-xs sm:text-sm font-bold uppercase tracking-widest mb-4">
            <span className="text-xl leading-none">✳</span>
            <span>7 Centres of Excellence</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08] mb-6">
            Specialties &amp; Centres
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
            Everything we do in Khammam, in one place — from pregnancy and birth to newborn intensive care, paediatrics, and women's health.
          </p>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-6 items-start">
            <a
              href="#packages"
              className="px-8 py-3.5 rounded-full text-base font-bold text-hospital-darkest bg-white hover:bg-slate-100 shadow-lg transition-all"
            >
              Health Packages
            </a>

            {/* Navigation buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => shiftCards(1)}
                className="w-11 h-11 rounded-full border border-white/20 bg-white/5 hover:bg-white hover:text-hospital-navy text-white flex items-center justify-center transition-all"
                aria-label="Previous service"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => shiftCards(-1)}
                className="w-11 h-11 rounded-full border border-white/20 bg-white/5 hover:bg-white hover:text-hospital-navy text-white flex items-center justify-center transition-all"
                aria-label="Next service"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
              <span className="text-xs text-slate-400 pl-2 hidden sm:inline">
                Scroll down or drag cards &rarr;
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden mt-8">
            <div
              className="h-full bg-gradient-to-r from-hospital-cyan to-blue-400 transition-all duration-150 rounded-full"
              style={{ width: `${Math.max(progress * 100, 16)}%` }}
            ></div>
          </div>
        </div>

        {/* Right Column (Horizontal Cards Track) */}
        <div
          ref={wrapperRef}
          className="w-full lg:w-[62%] overflow-x-auto lg:overflow-hidden p-6 sm:p-8 lg:p-12 no-scrollbar cursor-grab active:cursor-grabbing"
        >
          <div
            ref={trackRef}
            className="flex gap-6 sm:gap-8 transition-transform duration-200 ease-out will-change-transform"
            style={{
              transform: isDesktop ? `translateX(${translateX}px)` : 'none',
            }}
          >
            {careServices.map((service) => (
              <article
                key={service.id}
                onClick={() => onSelectService(service)}
                className={`flex-none w-[310px] sm:w-[380px] min-h-[440px] rounded-3xl p-8 sm:p-10 flex flex-col justify-between border transition-all duration-300 group cursor-pointer ${
                  service.highlight
                    ? 'bg-gradient-to-b from-hospital-lightNavy/80 to-hospital-slate/90 border-blue-400/50 shadow-darkGlow'
                    : 'bg-hospital-cardDark/80 hover:bg-hospital-lightNavy/60 border-white/15 hover:border-hospital-cyan/50 hover:shadow-darkGlow'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-4xl text-hospital-cyan font-bold leading-none group-hover:rotate-45 transition-transform duration-300 inline-block">
                      ✳
                    </span>
                    <span className="text-xs font-mono font-bold tracking-widest text-white/40">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug mb-4 group-hover:text-hospital-cyan transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                    {service.shortDesc}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {service.bullets.map((b, idx) => (
                      <li key={idx} className="text-xs sm:text-sm text-slate-400 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-hospital-cyan"></span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-sm font-semibold text-white group-hover:text-hospital-cyan transition-colors flex items-center gap-1.5">
                    Learn Details
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <span className="text-xs text-white/30 uppercase tracking-widest font-semibold">
                    Explore
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

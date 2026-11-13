import React, { useRef, useEffect, useState } from 'react';
import { X, ArrowRight } from 'lucide-react';

// The 9 Months of Child Birth & Fetal Development Cycle
const NINE_MONTHS = [
  {
    month: 1,
    weeks: 'Weeks 1 – 4',
    title: 'Month 1: Conception & Inception',
    image: '/months/month1.png',
    sizeName: 'Poppy Seed',
    length: '2 mm',
    weight: '< 0.1 g',
    bpm: 105,
    highlights: 'Fertilization and blastocyst implantation into the uterine lining. Formation of early embryonic vesicle and neural tube.'
  },
  {
    month: 2,
    weeks: 'Weeks 5 – 8',
    title: 'Month 2: First Heartbeat & Limb Buds',
    image: '/months/month2.png',
    sizeName: 'Raspberry',
    length: '16 mm',
    weight: '1 g',
    bpm: 160,
    highlights: 'The tiny embryonic heart begins rapid contractions. Distinct limb buds, spinal column, and facial contours emerge.'
  },
  {
    month: 3,
    weeks: 'Weeks 9 – 12',
    title: 'Month 3: Organogenesis & Fetus Formation',
    image: '/months/month3.png',
    sizeName: 'Plum / Lime',
    length: '60 mm',
    weight: '14 g',
    bpm: 155,
    highlights: 'Transitions medically to a fetus. Delicate fingers, toes, and vocal cords develop with initial fluid swallowing reflexes.'
  },
  {
    month: 4,
    weeks: 'Weeks 13 – 16',
    title: 'Month 4: Fine Features & Senses',
    image: '/months/month4.png',
    sizeName: 'Avocado',
    length: '115 mm',
    weight: '100 g',
    bpm: 152,
    highlights: 'Skeletal ossification accelerates. Baby can make facial expressions and suck their thumb while floating in amniotic fluid.'
  },
  {
    month: 5,
    weeks: 'Weeks 17 – 20',
    title: 'Month 5: Brain Awakening & Quickening',
    image: '/months/month5.png',
    sizeName: 'Sweet Banana',
    length: '250 mm',
    weight: '300 g',
    bpm: 148,
    highlights: 'Mother feels first fluttery kicks (quickening). Brain cortex develops rapidly, and baby hears mother’s heartbeat.'
  },
  {
    month: 6,
    weeks: 'Weeks 21 – 24',
    title: 'Month 6: Sensory Reflexes & Viability',
    image: '/months/month6.png',
    sizeName: 'Ear of Corn',
    length: '300 mm',
    weight: '600 g',
    bpm: 145,
    highlights: 'Rapid sensory development with distinct sleep-wake cycles. Eyebrows and eyelashes form, responsive to sound and light.'
  },
  {
    month: 7,
    weeks: 'Weeks 25 – 28',
    title: 'Month 7: Surfactant & Eye Opening',
    image: '/months/month7.png',
    sizeName: 'Large Eggplant',
    length: '360 mm',
    weight: '1,000 g',
    bpm: 140,
    highlights: 'Lungs begin manufacturing essential surfactant. Baby opens eyes, dreams in REM sleep, and practices breathing motions.'
  },
  {
    month: 8,
    weeks: 'Weeks 29 – 34',
    title: 'Month 8: Cephalic Alignment & Fat Layer',
    image: '/months/month8.png',
    sizeName: 'Honeydew Melon',
    length: '440 mm',
    weight: '2,200 g',
    bpm: 135,
    highlights: 'Rapid accumulation of subcutaneous body fat. Baby naturally begins rotating downward into cephalic (head-down) presentation.'
  },
  {
    month: 9,
    weeks: 'Weeks 35 – 40',
    title: 'Month 9: Full Term & Birth Arrival',
    image: '/months/month9.png',
    sizeName: 'Full-Term Newborn',
    length: '510 mm',
    weight: '3,400 g',
    bpm: 130,
    highlights: 'Complete physiological maturity! Settled deep in the pelvic cradle, ready for labor and gentle delivery into loving arms.'
  }
];

export default function WombOrbitCycle() {
  const containerRef = useRef(null);
  // Only show data when user clicks a month (starts null)
  const [clickedMonth, setClickedMonth] = useState(null);
  const [orbitAngle, setOrbitAngle] = useState(0);

  const videoRef = useRef(null);

  // Smooth continuous auto-rotation ONLY when visible in viewport (saves 120fps CPU when scrolled past Hero)
  useEffect(() => {
    let animId;
    let isVisible = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          if (videoRef.current) videoRef.current.play().catch(() => {});
          cancelAnimationFrame(animId);
          animId = requestAnimationFrame(animate);
        } else {
          if (videoRef.current) videoRef.current.pause();
          cancelAnimationFrame(animId);
        }
      },
      { threshold: 0.05 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    const animate = () => {
      if (!isVisible) return;
      setOrbitAngle((prev) => (prev + 0.09) % 360);
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
    };
  }, []);

  const handleMonthClick = (stage) => {
    setClickedMonth(stage);
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-[620px] aspect-square flex items-center justify-center select-none mx-auto">
      
      {/* ---------------------------------------------------------------------
          EXACT CIRCULAR ORBIT RING (Centered Mathematically) - Light Pink Edition
          --------------------------------------------------------------------- */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[76%] h-[76%] rounded-full border-[2.5px] border-pink-300/90 shadow-[0_0_30px_rgba(244,114,182,0.35)] bg-gradient-to-b from-pink-100/25 via-transparent to-rose-50/15 pointer-events-none"></div>

      {/* Ambient Radial Soft Glow Core */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[44%] h-[44%] rounded-full bg-gradient-to-br from-rose-100/50 via-pink-100/40 to-sky-100/35 blur-2xl pointer-events-none"></div>

      {/* ---------------------------------------------------------------------
          MIDDLE OF ORBIT: Exact Centered Embryo Video Circle
          (Concentric with the orbit ring!)
          --------------------------------------------------------------------- */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center justify-center pointer-events-none">
        
        {/* Exact Circular Viewport */}
        <div className="relative w-36 h-36 sm:w-56 sm:h-56 lg:w-64 lg:h-64 rounded-full p-1.5 sm:p-2 bg-gradient-to-tr from-white via-rose-50 to-pink-50 shadow-2xl border-2 sm:border-4 border-white ring-4 sm:ring-8 ring-pink-100/70 pointer-events-auto overflow-hidden">
          
          <div className="w-full h-full rounded-full overflow-hidden bg-black/5 shadow-inner flex items-center justify-center">
            {/* User's Embryo Video Playing in Center */}
            <video
              ref={videoRef}
              src="/embryo.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover scale-105"
            />
            {/* Ambient Circular Highlight */}
            <div className="absolute inset-0 rounded-full border border-white/40 pointer-events-none"></div>
          </div>
        </div>

        {/* Realistic Ground Floor Shadow */}
        <div className="w-32 sm:w-48 h-4 sm:h-5 rounded-[100%] bg-slate-900/15 blur-md -mt-2"></div>
      </div>

      {/* ---------------------------------------------------------------------
          THE 9 MONTH CIRCLES ORBITING PRECISELY ON THE ORBIT RING
          (Radius: exactly 38% from center, matching the 76% ring diameter)
          --------------------------------------------------------------------- */}
      <div className="absolute inset-0 pointer-events-none z-20">
        {NINE_MONTHS.map((stage, idx) => {
          const total = NINE_MONTHS.length; // 9 circles
          // Distribute 9 circles evenly: 360 / 9 = 40 degrees apart
          const angleDeg = (idx / total) * 360 + orbitAngle;
          const angleRad = (angleDeg * Math.PI) / 180;

          // Radius matches the 76% diameter ring (76 / 2 = 38%)
          const radius = 38;
          const leftPercent = 50 + radius * Math.cos(angleRad);
          const topPercent = 50 + radius * Math.sin(angleRad);

          const isSelected = clickedMonth && clickedMonth.month === stage.month;

          return (
            <div
              key={stage.month}
              style={{
                left: `${leftPercent}%`,
                top: `${topPercent}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className="absolute pointer-events-auto flex flex-col items-center group cursor-pointer transition-transform duration-200"
              onClick={() => handleMonthClick(stage)}
            >
              {/* Circular Month Node with Exact Baby Image */}
              <div
                className={`w-10 h-10 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full p-0.5 sm:p-1 bg-white shadow-md sm:shadow-xl transition-all duration-300 border sm:border-2 overflow-hidden flex items-center justify-center ${
                  isSelected
                    ? 'scale-125 border-hospital-azure shadow-[0_0_22px_rgba(37,99,235,0.55)] ring-4 ring-blue-300'
                    : 'border-slate-200 hover:border-hospital-azure hover:scale-110'
                }`}
                title={`Click to view Month ${stage.month} data`}
              >
                <img
                  src={stage.image}
                  alt={stage.title}
                  className="w-full h-full object-contain pointer-events-none"
                />
              </div>

              {/* Pill Label Underneath */}
              <div
                className={`mt-0.5 sm:mt-1 px-1.5 sm:px-2.5 py-0.5 rounded-full text-[9px] sm:text-[11px] font-extrabold shadow-xs sm:shadow-md backdrop-blur-md transition-all duration-200 border whitespace-nowrap ${
                  isSelected
                    ? 'bg-hospital-primary text-white border-hospital-primary scale-105 shadow-lg'
                    : 'bg-white/95 text-slate-700 border-slate-200 group-hover:bg-white group-hover:border-slate-300'
                }`}
              >
                <span>Month {stage.month}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ---------------------------------------------------------------------
          ONLY SHOW DATA OF THAT MONTH WHEN CLICKED!
          (Clean Floating Dismissible Card)
          --------------------------------------------------------------------- */}
      {clickedMonth && (
        <div className="absolute inset-x-2 bottom-2 sm:bottom-auto sm:top-4 sm:left-4 sm:inset-x-auto z-40 pointer-events-auto bg-white/98 backdrop-blur-xl border border-slate-200 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl max-w-full sm:max-w-[310px] animate-in fade-in zoom-in-95 duration-200">
          
          {/* Header with Close X Button */}
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-hospital-azure">
              Month 0{clickedMonth.month} • {clickedMonth.weeks}
            </span>
            <button
              onClick={() => setClickedMonth(null)}
              className="w-6 h-6 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors"
              title="Close details"
              aria-label="Close details"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Month Image & Title */}
          <div className="flex items-center gap-3 mb-3">
            <div className="w-14 h-14 rounded-2xl bg-pink-50 border border-pink-200/80 p-1 shrink-0 overflow-hidden shadow-inner flex items-center justify-center">
              <img
                src={clickedMonth.image}
                alt={clickedMonth.title}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-hospital-primary leading-tight">
                {clickedMonth.title}
              </h4>
              <span className="text-xs font-bold text-rose-500 flex items-center gap-1 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping"></span>
                Heartbeat: {clickedMonth.bpm} BPM
              </span>
            </div>
          </div>

          {/* Highlights */}
          <p className="text-xs text-slate-600 leading-relaxed mb-3">
            {clickedMonth.highlights}
          </p>

          {/* Physical Stats Grid */}
          <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-100 mb-3">
            <div className="bg-slate-50 rounded-xl p-2">
              <span className="text-[10px] text-slate-400 block font-semibold">Baby Size</span>
              <span className="font-bold text-slate-800 text-xs">{clickedMonth.sizeName}</span>
            </div>
            <div className="bg-slate-50 rounded-xl p-2">
              <span className="text-[10px] text-slate-400 block font-semibold">Est. Length</span>
              <span className="font-bold text-slate-800 text-xs">{clickedMonth.length}</span>
            </div>
            <div className="bg-slate-50 rounded-xl p-2">
              <span className="text-[10px] text-slate-400 block font-semibold">Weight</span>
              <span className="font-bold text-slate-800 text-xs">{clickedMonth.weight}</span>
            </div>
            <div className="bg-slate-50 rounded-xl p-2">
              <span className="text-[10px] text-slate-400 block font-semibold">Fetal Pulse</span>
              <span className="font-bold text-hospital-azure text-xs">{clickedMonth.bpm} BPM</span>
            </div>
          </div>

          {/* Action CTA */}
          <div className="pt-1">
            <a
              href="#lets-talk"
              className="w-full py-2 px-3 rounded-full text-center text-xs font-bold text-white bg-hospital-primary hover:bg-hospital-navy shadow-md transition-all flex items-center justify-center gap-1"
            >
              <span>Consult for Month {clickedMonth.month}</span>
              <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      )}

    </div>
  );
}

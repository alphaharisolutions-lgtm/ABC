import React from 'react';
import { ArrowRight, ShieldCheck, Heart, Award } from 'lucide-react';
import WombOrbitCycle from './WombOrbitCycle';
import CradleText from './CradleText';
import DynamicText from './DynamicText';
import TypewriterTitle from './TypewriterTitle';
import EyeFollowButton from './EyeFollowButton';
import NudgeButton from './NudgeButton';

export default function Hero() {
  return (
    <section className="relative pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 bg-[#f8fafc] overflow-hidden">
      
      {/* ---------------------------------------------------------------------
          Unique Light Ambient Background Design (Maternal Contours & Mesh Glow)
          --------------------------------------------------------------------- */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        
        {/* Soft Radial Ambient Auras */}
        <div className="absolute -top-24 -left-20 w-[550px] h-[550px] rounded-full bg-sky-200/35 blur-3xl"></div>
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full bg-pink-200/40 blur-3xl"></div>
        <div className="absolute -bottom-20 left-1/3 w-[500px] h-[400px] rounded-full bg-rose-100/40 blur-3xl"></div>

        {/* Delicate Micro-Dot Constellation Grid */}
        <div className="absolute inset-0 opacity-[0.22] bg-[radial-gradient(#64748b_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"></div>

        {/* Elegant Fluid Maternal Contour Waves (Unique Light Architectural Lines) */}
        <svg
          className="absolute inset-0 w-full h-full opacity-60"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 800"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="waveGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#f472b6" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.12" />
            </linearGradient>
            <linearGradient id="waveGradient2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.2" />
              <stop offset="70%" stopColor="#cbd5e1" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#fbcfe8" stopOpacity="0.25" />
            </linearGradient>
          </defs>

          {/* Sweeping organic contour wave 1 */}
          <path
            d="M -100,280 C 240,180 480,360 840,240 C 1140,140 1380,260 1600,200"
            fill="none"
            stroke="url(#waveGradient1)"
            strokeWidth="1.75"
            strokeDasharray="4 4"
          />

          {/* Sweeping organic contour wave 2 */}
          <path
            d="M -50,420 C 320,320 620,520 980,390 C 1260,280 1460,420 1650,340"
            fill="none"
            stroke="url(#waveGradient1)"
            strokeWidth="2.2"
          />

          {/* Harmonic contour wave 3 */}
          <path
            d="M 100,600 C 420,480 780,680 1140,540 C 1380,440 1520,580 1700,500"
            fill="none"
            stroke="url(#waveGradient2)"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />

          {/* Ambient architectural decorative circles in the background */}
          <circle cx="85%" cy="45%" r="380" fill="none" stroke="rgba(203, 213, 225, 0.4)" strokeWidth="1" strokeDasharray="8 8" />
          <circle cx="85%" cy="45%" r="480" fill="none" stroke="rgba(244, 114, 182, 0.22)" strokeWidth="1" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Two-Column Hero Layout: Content on Left, Orbit on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Hero Typography & Actions */}
          <div className="lg:col-span-6 text-left z-20">
            
            {/* Cradle Text Animation: Newton's Cradle Physics with Hanging Thread & Rail */}
            <div className="inline-block mb-5 max-w-full overflow-visible">
              <CradleText
                text="ABC Advanced Birth Care Hospital"
                className="justify-start"
                textColor="text-[#16283d]"
                stageClassName="px-0.5 text-[13px] sm:text-base md:text-xl lg:text-2xl font-bold tracking-tight text-[#16283d]"
                railClassName="bg-slate-300 h-[1.5px]"
                threadClassName="bg-slate-400/80"
                underline={false}
                intro={true}
                bounce={0.96}
              />
            </div>

            {/* Title: Strictly ONE LINE, Exact Font Styling, Dynamic Morphing Physics Animation */}
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-black text-hospital-primary tracking-[-0.035em] leading-[1.12] mb-6 overflow-visible">
              <span className="relative inline-block overflow-visible whitespace-nowrap">
                <DynamicText
                  words={[
                    "Empowering Care",
                    "Compassionate Care",
                    "Advanced Care",
                    "Maternal Care",
                  ]}
                  mode="morph"
                  interval={3200}
                  animateEntrance={true}
                  className="font-black text-hospital-primary tracking-[-0.035em]"
                />
              </span>
            </h1>

            {/* Subtitle with KokonutUI Typewriter Animation */}
            <div className="mb-6 sm:mb-8 max-w-xl">
              <TypewriterTitle
                sequences={[
                  {
                    text: "Compassionate care for women, mothers and children in Khammam — from family planning to every milestone. One continuum of care under one roof.",
                    deleteAfter: false,
                  },
                ]}
                typingSpeed={24}
                startDelay={300}
                naturalVariance={true}
                autoLoop={false}
                as="p"
                className="justify-start text-left"
                textClassName="text-sm sm:text-lg text-slate-600 leading-relaxed font-normal"
              />
            </div>

            {/* CTA Buttons: Contact Us (Framer Eye-Follow) + Explore Care Options (Framer Nudge Button) Side by Side */}
            <div className="flex flex-row items-center gap-2 sm:gap-4 mb-8 sm:mb-10 max-w-full overflow-visible">
              <EyeFollowButton
                text="Contact Us"
                href="#lets-talk"
              />
              <NudgeButton
                text="Explore Care Options"
                href="#care-options"
                buttonColor="#ffd6e8"
                textColor="#841347"
                arrowColor="#841347"
              />
            </div>

            {/* Trust Highlights */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-5 sm:pt-6 border-t border-slate-200/80 max-w-lg">
              <div className="flex flex-col">
                <span className="text-lg sm:text-2xl font-extrabold text-hospital-primary">19+ Yrs</span>
                <span className="text-[10px] sm:text-[11px] font-semibold text-slate-500">Expert Specialists</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg sm:text-2xl font-extrabold text-hospital-azure">24/7</span>
                <span className="text-[10px] sm:text-[11px] font-semibold text-slate-500">Level-III NICU</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg sm:text-2xl font-extrabold text-hospital-rose">7 Centres</span>
                <span className="text-[10px] sm:text-[11px] font-semibold text-slate-500">Of Excellence</span>
              </div>
            </div>
          </div>

          {/* Right Column: Exact 3D Child Birth Cycle Orbit */}
          <div className="lg:col-span-6 flex justify-center items-center relative mt-2 sm:mt-4 lg:mt-0">
            <WombOrbitCycle />
          </div>

        </div>

      </div>
    </section>
  );
}

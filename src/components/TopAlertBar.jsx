import React from 'react';
import { PhoneCall, ShieldCheck } from 'lucide-react';

export default function TopAlertBar() {
  return (
    <aside className="bg-hospital-darkest text-slate-300 text-xs py-1.5 sm:py-2 px-3 sm:px-4 border-b border-white/10 block">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        
        {/* Left: 24/7 Maternal Emergency Status */}
        <div className="flex items-center gap-1.5 sm:gap-2 font-medium min-w-0">
          <span className="w-2 h-2 rounded-full bg-hospital-rose animate-pulse-dot shrink-0"></span>
          <span className="text-white font-semibold flex items-center gap-1 text-[11px] sm:text-xs whitespace-nowrap">
            <ShieldCheck className="w-3.5 h-3.5 text-hospital-cyan shrink-0" />
            <span className="md:hidden">24/7 Maternal Emergency</span>
            <span className="hidden md:inline">24/7 Maternal &amp; Neonatal Emergency Ready</span>
          </span>
          <span className="hidden xl:inline text-slate-400">|</span>
          <span className="hidden xl:inline">
            24/7 Emergency:{' '}
            <a href="tel:+917075800414" className="text-hospital-cyan font-bold hover:underline">
              +91 70758 00414
            </a>{' '}
            · 108 Ambulance Ready
          </span>
        </div>

        {/* Right: Direct Click-to-Call on Mobile + Campus Location on Desktop */}
        <div className="flex items-center gap-2 sm:gap-4 text-xs shrink-0">
          <span className="hidden sm:inline text-slate-300 font-medium">Khammam, Telangana</span>
          <span className="hidden sm:inline opacity-30">|</span>
          <a href="/about" className="hidden lg:inline hover:text-white transition-colors">
            Arogya Hospitals Group
          </a>
          <span className="hidden lg:inline opacity-30">|</span>
          <a
            href="tel:+917075800414"
            className="whitespace-nowrap text-hospital-rose font-bold flex items-center gap-1 hover:underline text-[11px] sm:text-xs py-0.5 px-2 rounded-full bg-white/5 sm:bg-transparent border border-white/10 sm:border-transparent"
          >
            <PhoneCall className="w-3 h-3 text-hospital-rose shrink-0" />
            <span>+91 70758 00414</span>
          </a>
        </div>

      </div>
    </aside>
  );
}

import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function Toast({ show, message, subtext }) {
  if (!show) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 bg-hospital-darkest text-white px-6 py-4 rounded-2xl shadow-2xl border border-white/15 flex items-center gap-4 animate-in slide-in-from-bottom-5 duration-300">
      <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
        <CheckCircle2 className="w-6 h-6" />
      </div>
      <div>
        <p className="text-sm font-bold text-white">{message}</p>
        <p className="text-xs text-slate-400">{subtext}</p>
      </div>
    </div>
  );
}

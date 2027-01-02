"use client";

import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import NudgeFooter from './NudgeFooter';

export default function Footer() {
  const { navigate } = useNavigation();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail('');
    }
  };

  return (
    <footer className="bg-blush py-8 sm:py-12 md:py-14 px-3 sm:px-6 lg:px-8 overflow-hidden select-none border-t border-[#841347]/10">
      <div className="max-w-[1360px] mx-auto">
        
        {/* =================================================================
            SIGNATURE FRAMER PLAYFUL FOOTER (Maternity Light Pink Edition)
            Warm Light Pink #ffd6e8 Card with "ABC CARE" in Lilita One & Deep Wine #841347
            ================================================================= */}
        <div className="bg-[#ffd6e8] rounded-[28px] sm:rounded-[40px] md:rounded-[48px] p-6 sm:p-10 md:p-12 lg:p-14 shadow-xl border border-pink-200/70 relative overflow-hidden flex flex-col justify-between text-slate-800">
          
          {/* Top 4-Column Header: Navigation, Connect, Visit Us, Sign up */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-6 sm:pb-8 border-b border-pink-300/60">
            
            {/* Column 1: Navigation */}
            <div className="lg:col-span-3">
              <h4 className="text-[#841347] font-bold text-sm sm:text-base tracking-wide mb-3 font-sans">
                Navigation
              </h4>
              <ul className="space-y-1.5 text-xs sm:text-sm font-sans text-slate-700">
                <li>
                  <button
                    onClick={() => navigate('/specialties')}
                    className="hover:text-[#841347] font-medium transition-colors cursor-pointer text-left"
                  >
                    Our Services
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate('/doctors')}
                    className="hover:text-[#841347] font-medium transition-colors cursor-pointer text-left"
                  >
                    Doctors
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate('/packages')}
                    className="hover:text-[#841347] font-medium transition-colors cursor-pointer text-left"
                  >
                    Maternity Packages
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate('/centres')}
                    className="hover:text-[#841347] font-medium transition-colors cursor-pointer text-left"
                  >
                    Centres of Excellence
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 2: Connect */}
            <div className="lg:col-span-3">
              <h4 className="text-[#841347] font-bold text-sm sm:text-base tracking-wide mb-3 font-sans">
                Connect
              </h4>
              <ul className="space-y-1.5 text-xs sm:text-sm font-sans text-slate-700">
                <li>
                  <a
                    href="mailto:arogyahealthcityllp@gmail.com"
                    className="hover:text-[#841347] font-medium transition-colors cursor-pointer"
                  >
                    Email
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+917075800414"
                    className="hover:text-[#841347] transition-colors cursor-pointer font-bold text-[#841347]"
                  >
                    Phone (+91 70758 00414)
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/917075800414"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#841347] font-medium transition-colors cursor-pointer"
                  >
                    Whatsapp
                  </a>
                </li>
                <li>
                  <span className="text-[#c2185b] font-bold text-xs">
                    24/7 Ambulance Care
                  </span>
                </li>
              </ul>
            </div>

            {/* Column 3: Visit Us */}
            <div className="lg:col-span-3">
              <h4 className="text-[#841347] font-bold text-sm sm:text-base tracking-wide mb-3 font-sans">
                Visit Us
              </h4>
              <div className="space-y-1.5 text-xs sm:text-sm font-sans text-slate-700">
                <p>6-2-70/1, Bonakal Road,</p>
                <p>Jammibanda, Khammam</p>
                <p className="pt-1 text-slate-800">
                  <span className="text-[#841347] font-semibold">OPD:</span> Mon–Sat 9am–7pm
                </p>
                <p className="text-slate-800">
                  <span className="text-[#841347] font-semibold">Emergency:</span> 24/7 All Days
                </p>
              </div>
            </div>

            {/* Column 4: Newsletter / Little Joy */}
            <div className="lg:col-span-3">
              <h4 className="text-[#841347] font-bold text-xs sm:text-sm tracking-wide mb-2.5 font-sans">
                Sign up for a little joy.
              </h4>
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="bg-white/80 border border-pink-300 rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#841347] focus:bg-white w-full font-sans transition-all"
                />
                <button
                  type="submit"
                  className="bg-[#841347] hover:bg-[#6b0e38] text-white font-black uppercase tracking-wider text-[11px] px-4 py-2 rounded-xl shrink-0 cursor-pointer transition-all shadow-sm"
                >
                  {subscribed ? 'Subscribed!' : 'Sign Up'}
                </button>
              </form>
            </div>

          </div>

          {/* Center Signature Nudge Wordmark Area: "ABC CARE" in Deep Wine #841347 */}
          <div className="pt-6 sm:pt-10 pb-4 sm:pb-6 w-full relative">
            <NudgeFooter
              wordmark="ABC CARE"
              color="#841347"
              aspectRatio={2.6}
              mobileRatio={1.65}
              enabled={true}
              radius={190}
              distance={120}
              stiffness={115}
              damping={15}
              twist={17}
              shadow={false}
            />
          </div>

          {/* Bottom Bar: Copyright & Legal Links */}
          <div className="pt-6 sm:pt-8 border-t border-pink-300/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-slate-600">
            
            {/* Copyright */}
            <div className="text-center sm:text-left">
              &copy; 2026 ABC Care by Advanced Birth Care Hospital. All rights reserved.
            </div>

            {/* Legal / Policy */}
            <div className="flex items-center gap-4 text-center sm:text-right">
              <button
                onClick={() => navigate('/about')}
                className="hover:text-[#841347] transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <span>.</span>
              <button
                onClick={() => navigate('/about')}
                className="hover:text-[#841347] transition-colors cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
            </div>

          </div>

        </div>

      </div>
    </footer>
  );
}

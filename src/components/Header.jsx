import React, { useState, useEffect, useRef } from 'react';
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Sparkles,
  Zap,
  Heart,
  Activity,
  Baby,
  Eye,
  Stethoscope,
  Smile,
  ShieldCheck,
  Clock,
  BookOpen,
  Award,
  Package,
  Bed,
  Calendar,
  Layers,
  PhoneCall
} from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';
import LiquidPillNavbar from './LiquidPillNavbar';
import { useMediaQuery } from '../lib/pin';

export default function Header() {
  const { currentPath, navigate } = useNavigation();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);

  const narrowDesktop = useMediaQuery('(max-width: 1199px)');

  const timeoutRef = useRef(null);
  const dropdownRef = useRef(null);

  const NAV_ITEMS = [
    { title: 'Home', link: '/' },
    { title: 'Specialties', link: '/specialties' },
    { title: 'Centres', link: '/centres' },
    { title: 'Doctors', link: '/doctors' },
    { title: 'Packages', link: '/packages' },
    { title: 'Services', link: '/patient-services' },
    { title: 'About', link: '/about' },
    { title: 'Contact', link: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // The page behind the open mobile menu stays put
  useEffect(() => {
    if (!mobileMenuOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Close dropdown on outside click or escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      setDropdownOpen(false);
      setMobileMenuOpen(false);
    };
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 220);
  };

  const handleNavClick = (path) => {
    navigate(path);
    setDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* 
        Full-width Sticky Navbar:
        - At start of page (!isScrolled): Transparent background (no background, no border, no shadow).
        - When scrolled (isScrolled): Fades in clean frosted white background with subtle shadow & border.
      */}
      <header
        className={`sticky top-0 z-50 w-full transition-colors duration-300 ease-in-out ${
          isScrolled
            ? 'bg-blush/95 shadow-sm border-b border-[#841347]/10 py-2.5 sm:py-3'
            : 'bg-transparent border-b border-transparent shadow-none py-3.5 sm:py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          
          {/* Logo on Left (Navigates to Home) */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/');
            }}
            className="flex items-center gap-3 transition-transform hover:scale-[1.02] flex-shrink-0 cursor-pointer"
          >
            <img
              src="/logo.png"
              alt="ABC Advanced Birth Care Hospital"
              className="h-10 sm:h-11 w-auto object-contain"
            />
          </a>

          {/* Center Navigation: Framer Liquid Pill Navbar */}
          <div className="hidden lg:flex items-center justify-center relative" ref={dropdownRef}>
            <LiquidPillNavbar
              items={NAV_ITEMS}
              currentPath={currentPath}
              onNavigate={(link) => handleNavClick(link)}
              onItemHover={(index, item) => {
                if (item?.title === 'Centres') {
                  if (timeoutRef.current) clearTimeout(timeoutRef.current);
                  setDropdownOpen(true);
                } else {
                  setDropdownOpen(false);
                }
              }}
              onNavLeave={() => {
                timeoutRef.current = setTimeout(() => {
                  setDropdownOpen(false);
                }, 220);
              }}
              itemPadding={narrowDesktop ? '7px 9px 7px 9px' : '7px 14px 7px 14px'}
              font={{ fontSize: narrowDesktop ? 13 : 13.5, fontWeight: 550, letterSpacing: '-0.01em' }}
            />

            {/* Mega Menu Dropdown for Centres */}
            {dropdownOpen && (
              <div
                className="absolute top-full left-1/2 -translate-x-1/2 pt-3.5 w-[92vw] max-w-5xl z-50"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                  <div className="bg-white rounded-[26px] shadow-[0_25px_60px_-15px_rgba(15,23,42,0.22)] border border-slate-200/90 overflow-hidden grid grid-cols-12 divide-x divide-slate-100 animate-in fade-in slide-in-from-top-2 duration-200">
                    
                    {/* COLUMN 1: Solid Vibrant Green Panel (Reference Image 2) */}
                    <div className="col-span-3 bg-gradient-to-b from-[#10b981] via-[#059669] to-[#047857] text-white p-6 flex flex-col justify-between">
                      <div>
                        <div className="text-[11px] font-black uppercase tracking-widest text-white/95 mb-5 flex items-center justify-between">
                          <span>CORE CENTRES</span>
                          <button
                            onClick={() => handleNavClick('/centres')}
                            className="text-[10px] text-white/85 hover:text-white underline font-bold"
                          >
                            View All 7 &rarr;
                          </button>
                        </div>

                        <div className="space-y-4">
                          <button
                            onClick={() => handleNavClick('/centres')}
                            className="w-full text-left flex items-start gap-3 p-2 -mx-2 rounded-xl hover:bg-white/10 transition-all group cursor-pointer"
                          >
                            <div className="w-8 h-8 rounded-lg bg-white/20 border border-white/20 flex items-center justify-center shrink-0 mt-0.5">
                              <Heart className="w-4 h-4 text-white" />
                            </div>
                            <div>
                              <span className="text-[13px] font-bold text-white group-hover:underline block leading-tight">
                                Natural Birth Suites
                              </span>
                              <span className="text-[11px] text-white/80 leading-snug mt-0.5 block">
                                Hydrotherapy &amp; gentle birth
                              </span>
                            </div>
                          </button>

                          <button
                            onClick={() => handleNavClick('/centres')}
                            className="w-full text-left flex items-start gap-3 p-2 -mx-2 rounded-xl hover:bg-white/10 transition-all group cursor-pointer"
                          >
                            <div className="w-8 h-8 rounded-lg bg-white/20 border border-white/20 flex items-center justify-center shrink-0 mt-0.5">
                              <Activity className="w-4 h-4 text-white" />
                            </div>
                            <div>
                              <span className="text-[13px] font-bold text-white group-hover:underline block leading-tight">
                                Maternal &amp; Fetal Medicine
                              </span>
                              <span className="text-[11px] text-white/80 leading-snug mt-0.5 block">
                                High-risk pregnancy care
                              </span>
                            </div>
                          </button>

                          <button
                            onClick={() => handleNavClick('/centres')}
                            className="w-full text-left flex items-start gap-3 p-2 -mx-2 rounded-xl hover:bg-white/10 transition-all group cursor-pointer"
                          >
                            <div className="w-8 h-8 rounded-lg bg-white/20 border border-white/20 flex items-center justify-center shrink-0 mt-0.5">
                              <Baby className="w-4 h-4 text-white" />
                            </div>
                            <div>
                              <span className="text-[13px] font-bold text-white group-hover:underline block leading-tight">
                                Neonatology &amp; Level-III NICU
                              </span>
                              <span className="text-[11px] text-white/80 leading-snug mt-0.5 block">
                                24/7 Neonatal critical care
                              </span>
                            </div>
                          </button>

                          <button
                            onClick={() => handleNavClick('/centres')}
                            className="w-full text-left flex items-start gap-3 p-2 -mx-2 rounded-xl hover:bg-white/10 transition-all group cursor-pointer"
                          >
                            <div className="w-8 h-8 rounded-lg bg-white/20 border border-white/20 flex items-center justify-center shrink-0 mt-0.5">
                              <Eye className="w-4 h-4 text-white" />
                            </div>
                            <div>
                              <span className="text-[13px] font-bold text-white group-hover:underline block leading-tight">
                                Fertility &amp; Reproductive
                              </span>
                              <span className="text-[11px] text-white/80 leading-snug mt-0.5 block">
                                Helping families begin
                              </span>
                            </div>
                          </button>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/20 text-[11px] text-white/85 font-medium">
                        Khammam, Telangana · 24/7 Emergency
                      </div>
                    </div>

                    {/* COLUMN 2: Clinical Services (Reference Image 2) */}
                    <div className="col-span-3 bg-white p-6">
                      <div className="text-[11px] font-black uppercase tracking-widest text-slate-800 mb-5 flex items-center justify-between">
                        <span>CLINICAL SERVICES</span>
                        <button
                          onClick={() => handleNavClick('/specialties')}
                          className="text-[10px] text-emerald-600 hover:underline font-bold"
                        >
                          View All &rarr;
                        </button>
                      </div>

                      <div className="space-y-4">
                        <button
                          onClick={() => handleNavClick('/specialties')}
                          className="w-full text-left flex items-start gap-3 p-2 -mx-2 rounded-xl hover:bg-slate-50 transition-all group cursor-pointer"
                        >
                          <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-emerald-50 text-slate-600 group-hover:text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                            <Stethoscope className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[13px] font-bold text-slate-800 group-hover:text-emerald-600 block leading-tight transition-colors">
                              Antenatal Care
                            </span>
                            <span className="text-[11px] text-slate-500 leading-snug mt-0.5 block">
                              Trimester checkups &amp; scans
                            </span>
                          </div>
                        </button>

                        <button
                          onClick={() => handleNavClick('/specialties')}
                          className="w-full text-left flex items-start gap-3 p-2 -mx-2 rounded-xl hover:bg-slate-50 transition-all group cursor-pointer"
                        >
                          <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-emerald-50 text-slate-600 group-hover:text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                            <Smile className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[13px] font-bold text-slate-800 group-hover:text-emerald-600 block leading-tight transition-colors">
                              Normal &amp; Painless Birth
                            </span>
                            <span className="text-[11px] text-slate-500 leading-snug mt-0.5 block">
                              Walking epidural protocols
                            </span>
                          </div>
                        </button>

                        <button
                          onClick={() => handleNavClick('/centres')}
                          className="w-full text-left flex items-start gap-3 p-2 -mx-2 rounded-xl hover:bg-slate-50 transition-all group cursor-pointer"
                        >
                          <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-emerald-50 text-slate-600 group-hover:text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                            <ShieldCheck className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[13px] font-bold text-slate-800 group-hover:text-emerald-600 block leading-tight transition-colors">
                              Laparoscopic Surgery
                            </span>
                            <span className="text-[11px] text-slate-500 leading-snug mt-0.5 block">
                              Minimally invasive keyhole
                            </span>
                          </div>
                        </button>

                        <button
                          onClick={() => handleNavClick('/specialties')}
                          className="w-full text-left flex items-start gap-3 p-2 -mx-2 rounded-xl hover:bg-slate-50 transition-all group cursor-pointer"
                        >
                          <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-emerald-50 text-slate-600 group-hover:text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                            <Baby className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[13px] font-bold text-slate-800 group-hover:text-emerald-600 block leading-tight transition-colors">
                              Vaccination &amp; Child Health
                            </span>
                            <span className="text-[11px] text-slate-500 leading-snug mt-0.5 block">
                              Full immunization schedule
                            </span>
                          </div>
                        </button>
                      </div>
                    </div>

                    {/* COLUMN 3: Patient Services (Reference Image 2) */}
                    <div className="col-span-3 bg-white p-6">
                      <div className="text-[11px] font-black uppercase tracking-widest text-slate-800 mb-5 flex items-center justify-between">
                        <span>PATIENT SERVICES</span>
                        <button
                          onClick={() => handleNavClick('/patient-services')}
                          className="text-[10px] text-emerald-600 hover:underline font-bold"
                        >
                          Learn More &rarr;
                        </button>
                      </div>

                      <div className="space-y-4">
                        <button
                          onClick={() => handleNavClick('/patient-services')}
                          className="w-full text-left flex items-start gap-3 p-2 -mx-2 rounded-xl hover:bg-slate-50 transition-all group cursor-pointer"
                        >
                          <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-emerald-50 text-slate-600 group-hover:text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                            <Clock className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[13px] font-bold text-slate-800 group-hover:text-emerald-600 block leading-tight transition-colors">
                              Doctor Availability &amp; OPD
                            </span>
                            <span className="text-[11px] text-slate-500 leading-snug mt-0.5 block">
                              Mon – Sat daily clinics
                            </span>
                          </div>
                        </button>

                        <button
                          onClick={() => handleNavClick('/patient-services')}
                          className="w-full text-left flex items-start gap-3 p-2 -mx-2 rounded-xl hover:bg-slate-50 transition-all group cursor-pointer"
                        >
                          <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-emerald-50 text-slate-600 group-hover:text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                            <Baby className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[13px] font-bold text-slate-800 group-hover:text-emerald-600 block leading-tight transition-colors">
                              Lactation &amp; Feeding Clinic
                            </span>
                            <span className="text-[11px] text-slate-500 leading-snug mt-0.5 block">
                              Certified bedside counseling
                            </span>
                          </div>
                        </button>

                        <button
                          onClick={() => handleNavClick('/patient-services')}
                          className="w-full text-left flex items-start gap-3 p-2 -mx-2 rounded-xl hover:bg-slate-50 transition-all group cursor-pointer"
                        >
                          <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-emerald-50 text-slate-600 group-hover:text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                            <BookOpen className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[13px] font-bold text-slate-800 group-hover:text-emerald-600 block leading-tight transition-colors">
                              Diagnostic Lab &amp; Scans
                            </span>
                            <span className="text-[11px] text-slate-500 leading-snug mt-0.5 block">
                              In-house tests &amp; 4D ultrasound
                            </span>
                          </div>
                        </button>

                        <button
                          onClick={() => handleNavClick('/patient-services')}
                          className="w-full text-left flex items-start gap-3 p-2 -mx-2 rounded-xl hover:bg-slate-50 transition-all group cursor-pointer"
                        >
                          <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-emerald-50 text-slate-600 group-hover:text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                            <Award className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[13px] font-bold text-slate-800 group-hover:text-emerald-600 block leading-tight transition-colors">
                              Cashless Insurance &amp; TPA
                            </span>
                            <span className="text-[11px] text-slate-500 leading-snug mt-0.5 block">
                              Pre-authorization desk
                            </span>
                          </div>
                        </button>
                      </div>
                    </div>

                    {/* COLUMN 4: Health Packages with Peach Gradient Banner (Reference Image 2) */}
                    <div className="col-span-3 bg-white p-6 relative">
                      <div className="bg-gradient-to-r from-orange-100/90 via-rose-100/80 to-amber-100/90 -mx-6 -mt-6 p-4 mb-4 border-b border-orange-200/60 flex items-center justify-between">
                        <div className="text-[11px] font-black uppercase tracking-widest text-[#a84c3c]">
                          HEALTH PACKAGES
                        </div>
                        <button
                          onClick={() => handleNavClick('/packages')}
                          className="text-[10px] text-[#a84c3c] hover:underline font-bold"
                        >
                          View Plans &rarr;
                        </button>
                      </div>

                      <div className="space-y-4">
                        <button
                          onClick={() => handleNavClick('/packages')}
                          className="w-full text-left flex items-start gap-3 p-2 -mx-2 rounded-xl hover:bg-slate-50 transition-all group cursor-pointer"
                        >
                          <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-emerald-50 text-slate-600 group-hover:text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                            <Package className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[13px] font-bold text-slate-800 group-hover:text-emerald-600 block leading-tight transition-colors">
                              Maternity Care Package
                            </span>
                            <span className="text-[11px] text-slate-500 leading-snug mt-0.5 block">
                              Antenatal scans &amp; delivery
                            </span>
                          </div>
                        </button>

                        <button
                          onClick={() => handleNavClick('/packages')}
                          className="w-full text-left flex items-start gap-3 p-2 -mx-2 rounded-xl hover:bg-slate-50 transition-all group cursor-pointer"
                        >
                          <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-emerald-50 text-slate-600 group-hover:text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                            <Bed className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[13px] font-bold text-slate-800 group-hover:text-emerald-600 block leading-tight transition-colors">
                              Well-Woman Screening
                            </span>
                            <span className="text-[11px] text-slate-500 leading-snug mt-0.5 block">
                              Annual checkup for every stage
                            </span>
                          </div>
                        </button>

                        <button
                          onClick={() => handleNavClick('/packages')}
                          className="w-full text-left flex items-start gap-3 p-2 -mx-2 rounded-xl hover:bg-slate-50 transition-all group cursor-pointer"
                        >
                          <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-emerald-50 text-slate-600 group-hover:text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                            <Calendar className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[13px] font-bold text-slate-800 group-hover:text-emerald-600 block leading-tight transition-colors">
                              Child Wellness Plan
                            </span>
                            <span className="text-[11px] text-slate-500 leading-snug mt-0.5 block">
                              First-year growth &amp; vaccines
                            </span>
                          </div>
                        </button>

                        <button
                          onClick={() => handleNavClick('/contact')}
                          className="w-full text-left flex items-start gap-3 p-2 -mx-2 rounded-xl hover:bg-slate-50 transition-all group cursor-pointer"
                        >
                          <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-emerald-50 text-slate-600 group-hover:text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                            <Layers className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[13px] font-bold text-slate-800 group-hover:text-emerald-600 block leading-tight transition-colors">
                              Cashless TPA Desk
                            </span>
                            <span className="text-[11px] text-slate-500 leading-snug mt-0.5 block">
                              Insurance pre-authorization
                            </span>
                          </div>
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              )}
          </div>

          {/* Right CTA Button: Book Appointment with conveyor dual-arrow bubble (Light Pink theme) */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => handleNavClick('/contact')}
              className="group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full font-bold text-sm whitespace-nowrap text-[#841347] bg-[#ffd6e8] hover:bg-[#ffc0db] border border-pink-200/80 shadow-sm hover:shadow-md transition-all duration-300 transform hover:scale-[1.02] cursor-pointer select-none"
            >
              <span>Book Appointment</span>

              {/* Fluid White Bubble Viewport with Conveyor Arrow Animation */}
              <span className="relative w-7 h-7 rounded-full bg-white flex items-center justify-center overflow-hidden transition-all duration-300 shadow-sm shrink-0 group-hover:scale-110 group-hover:translate-x-0.5 group-hover:shadow-md">
                <ArrowRight className="w-3.5 h-3.5 text-[#841347] transition-all duration-300 ease-out transform group-hover:translate-x-7 group-hover:opacity-0" />
                <ArrowRight className="absolute w-3.5 h-3.5 text-[#841347] transition-all duration-300 ease-out transform -translate-x-7 opacity-0 group-hover:translate-x-0 group-hover:opacity-100" />
              </span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle & Compact CTA */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => handleNavClick('/contact')}
              className="group inline-flex items-center gap-1.5 pl-3 pr-1 py-1 rounded-full font-bold text-xs text-[#841347] bg-[#ffd6e8] border border-pink-200/80 shadow-sm"
            >
              <span>Book</span>
              <span className="relative w-6 h-6 rounded-full bg-white flex items-center justify-center overflow-hidden transition-all duration-300 shrink-0 group-hover:scale-105">
                <ArrowRight className="w-3 h-3 text-[#841347] transition-all duration-300 ease-out transform group-hover:translate-x-5 group-hover:opacity-0" />
                <ArrowRight className="absolute w-3 h-3 text-[#841347] transition-all duration-300 ease-out transform -translate-x-5 opacity-0 group-hover:translate-x-0 group-hover:opacity-100" />
              </span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 text-hospital-primary rounded-lg hover:bg-slate-100 transition-colors"
              aria-label="Toggle navigation"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/60"
            onClick={() => setMobileMenuOpen(false)}
          ></div>
          <div data-lenis-prevent className="fixed right-0 top-0 bottom-0 w-5/6 max-w-sm bg-white p-6 shadow-2xl flex flex-col justify-between overflow-y-auto overscroll-contain">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                <img src="/logo.png" alt="ABC Hospital" className="h-10 w-auto" />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2.5 -mr-2.5 rounded-full text-slate-500 hover:bg-slate-100"
                  aria-label="Close navigation"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="mt-4 flex flex-col gap-1.5">
                <button
                  onClick={() => handleNavClick('/')}
                  className={`text-left text-base font-bold py-2 border-b border-slate-50 ${
                    currentPath === '/' ? 'text-hospital-azure' : 'text-slate-800'
                  }`}
                >
                  Home
                </button>
                <button
                  onClick={() => handleNavClick('/specialties')}
                  className={`text-left text-base font-bold py-2 border-b border-slate-50 ${
                    currentPath === '/specialties' ? 'text-hospital-azure' : 'text-slate-800'
                  }`}
                >
                  Specialties
                </button>
                <button
                  onClick={() => handleNavClick('/centres')}
                  className={`text-left text-base font-bold py-2 border-b border-slate-50 ${
                    currentPath === '/centres' ? 'text-hospital-azure' : 'text-slate-800'
                  }`}
                >
                  Centres of Excellence
                </button>
                <button
                  onClick={() => handleNavClick('/doctors')}
                  className={`text-left text-base font-bold py-2 border-b border-slate-50 ${
                    currentPath === '/doctors' ? 'text-hospital-azure' : 'text-slate-800'
                  }`}
                >
                  Doctors
                </button>
                <button
                  onClick={() => handleNavClick('/packages')}
                  className={`text-left text-base font-bold py-2 border-b border-slate-50 ${
                    currentPath === '/packages' ? 'text-hospital-azure' : 'text-slate-800'
                  }`}
                >
                  Packages
                </button>
                <button
                  onClick={() => handleNavClick('/patient-services')}
                  className={`text-left text-base font-bold py-2 border-b border-slate-50 ${
                    currentPath === '/patient-services' ? 'text-hospital-azure' : 'text-slate-800'
                  }`}
                >
                  Patient Services
                </button>
                <button
                  onClick={() => handleNavClick('/about')}
                  className={`text-left text-base font-bold py-2 border-b border-slate-50 ${
                    currentPath === '/about' ? 'text-hospital-azure' : 'text-slate-800'
                  }`}
                >
                  About Us
                </button>
                <button
                  onClick={() => handleNavClick('/contact')}
                  className={`text-left text-base font-bold py-2 border-b border-slate-50 ${
                    currentPath === '/contact' ? 'text-hospital-azure' : 'text-slate-800'
                  }`}
                >
                  Contact
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-6 border-t border-slate-100 mt-6">
              <button
                onClick={() => handleNavClick('/contact')}
                className="group w-full py-3.5 px-5 flex items-center justify-center gap-3 rounded-full text-sm font-bold text-[#841347] bg-[#ffd6e8] hover:bg-[#ffc0db] border border-pink-200/80 shadow-md transition-all cursor-pointer"
              >
                <span>Book Appointment</span>
                <span className="relative w-7 h-7 rounded-full bg-white flex items-center justify-center overflow-hidden transition-all duration-300 shadow-sm group-hover:scale-110 group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4 text-[#841347] transition-all duration-300 ease-out transform group-hover:translate-x-6 group-hover:opacity-0" />
                  <ArrowRight className="absolute w-4 h-4 text-[#841347] transition-all duration-300 ease-out transform -translate-x-6 opacity-0 group-hover:translate-x-0 group-hover:opacity-100" />
                </span>
              </button>
              <a
                href="tel:+917075800414"
                className="w-full py-3 text-center rounded-full text-sm font-bold text-hospital-primary border border-hospital-primary hover:bg-hospital-primary hover:text-white transition-colors flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call 24/7 Emergency</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

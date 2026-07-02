"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#080c14]/90 backdrop-blur-xl border-b border-white/5 shadow-lg" : ""}`}>
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#2342B0] to-[#4169E1] flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none"><path d="M3 9.5L10 3l7 6.5V17a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" stroke="white" strokeWidth="1.8" strokeLinejoin="round"/><path d="M7 18v-5h6v5" stroke="white" strokeWidth="1.8" strokeLinejoin="round"/></svg>
            </div>
            <span className="font-bold text-[16px] text-white">RealtyAvatar<span className="text-[#d4a03c]">.ai</span></span>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {["Features", "Demo", "Pricing"].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-[14px] text-white/60 hover:text-white transition-colors">{item}</a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a href="https://realtyavatar-dashboard.vercel.app/login" className="text-[14px] text-white/60 hover:text-white transition-colors px-3 py-2">Sign in</a>
            <a href="#pricing" className="btn-primary text-[14px] !py-2.5 !px-5">Start Free Trial</a>
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setOpen(!open)} className="md:hidden text-white p-2">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              {open
                ? <><path d="M4 4l14 14M18 4L4 18" stroke="white" strokeWidth="1.8" strokeLinecap="round"/></>
                : <><path d="M3 6h16M3 11h16M3 16h16" stroke="white" strokeWidth="1.8" strokeLinecap="round"/></>
              }
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden py-4 border-t border-white/10 space-y-1">
            {["Features", "Demo", "Pricing"].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)} className="block px-4 py-3 text-[15px] text-white/70 hover:text-white hover:bg-white/5 rounded-xl transition-colors">{item}</a>
            ))}
            <div className="pt-2 px-4">
              <a href="#pricing" className="btn-primary w-full justify-center">Start Free Trial</a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

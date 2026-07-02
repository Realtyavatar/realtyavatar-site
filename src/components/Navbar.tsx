"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import clsx from "clsx";

const links = [
  { href: "#properties", label: "Properties" },
  { href: "#assistant", label: "AI Assistant" },
  { href: "#platform", label: "Platform" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div
        className={clsx(
          "mx-auto flex w-full max-w-7xl items-center justify-between rounded-full border px-4 py-3 transition-all duration-500 sm:px-6",
          scrolled
            ? "border-white/70 bg-[rgba(249,246,239,0.84)] shadow-[0_24px_60px_rgba(15,23,42,0.16)] backdrop-blur-xl"
            : "border-white/45 bg-white/10 shadow-[0_18px_40px_rgba(15,23,42,0.12)] backdrop-blur-md",
        )}
      >
        <Link href="#top" className="flex items-center gap-3">
          <Image
            src="/images/branding/realtyavatar-logo.jpg"
            alt="RealtyAvatar"
            width={188}
            height={54}
            className="h-10 w-auto rounded-md object-contain mix-blend-multiply sm:h-12"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium tracking-[0.02em] text-slate-700 transition hover:text-slate-950">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="#assistant"
            className="hidden rounded-full border border-slate-200/80 bg-white/75 px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-white sm:inline-flex"
          >
            Talk to the Assistant
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white transition hover:scale-[1.02] hover:bg-slate-900"
          >
            Book a Demo
            <ArrowUpRight className="size-4" />
          </Link>
          <button className="inline-flex rounded-full border border-white/60 bg-white/70 p-2 text-slate-800 lg:hidden">
            <Menu className="size-5" />
          </button>
        </div>
      </div>
    </header>
  );
}

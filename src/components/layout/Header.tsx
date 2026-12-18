"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { COMPANY, NAV_LINKS, buildWhatsAppUrl } from "@/lib/company";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Transparent glass over dark hero on Home when at top; solid white with crisp border once scrolled or on light pages
  const useLightHeaderText = isHome && !scrolled && !mobileOpen;

  const consultationHref = buildWhatsAppUrl(COMPANY.consultationWhatsappMessage);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        useLightHeaderText
          ? "bg-[#101B35]/35 backdrop-blur-md border-b border-white/10"
          : "bg-white/95 backdrop-blur-lg border-b border-[#DCE4F2] shadow-[0_6px_28px_-12px_rgba(16,27,53,0.12)]"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link
            href="/"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3978DB] rounded-lg"
            aria-label="Web Team Services Home"
          >
            <Logo theme={useLightHeaderText ? "dark" : "light"} size="md" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-xs font-semibold tracking-[0.14em] transition-colors py-2 ${
                    useLightHeaderText
                      ? active
                        ? "text-white"
                        : "text-white/80 hover:text-white"
                      : active
                      ? "text-[#3978DB]"
                      : "text-[#101B35]/80 hover:text-[#101B35]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full ${
                        useLightHeaderText ? "bg-[#5B9BFF]" : "bg-[#3978DB]"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Consultation CTA */}
          <div className="hidden md:flex items-center">
            <a
              href={consultationHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#3978DB] px-5 py-2.5 text-xs font-semibold tracking-[0.08em] text-white shadow-sm shadow-[#3978DB]/25 transition-all hover:bg-[#2C64BF] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3978DB] focus-visible:ring-offset-2"
            >
              <span>GET A FREE CONSULTATION</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border transition-colors ${
              useLightHeaderText
                ? "border-white/20 text-white hover:bg-white/10"
                : "border-[#DCE4F2] text-[#101B35] hover:bg-[#F4F7FC]"
            }`}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-[#DCE4F2] shadow-xl">
          <div className="px-4 py-5 space-y-2">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-sm font-semibold tracking-[0.1em] transition-colors ${
                    active
                      ? "bg-[#EAF1FC] text-[#3978DB]"
                      : "text-[#101B35] hover:bg-[#F4F7FC]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3">
              <a
                href={consultationHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#3978DB] px-5 py-3.5 text-xs font-semibold tracking-[0.08em] text-white transition-colors hover:bg-[#2C64BF]"
              >
                <span>GET A FREE CONSULTATION</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, MessageSquare } from "lucide-react";
import { HeroCanvasWrapper } from "@/components/three/HeroCanvasWrapper";
import { COMPANY } from "@/lib/company";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-[#101B35] text-white pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      {/* Background Architecture Lighting & Subtle Grid */}
      <div className="absolute inset-0 corporate-grid-dark pointer-events-none" />
      <div
        className="absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-[#3978DB]/20 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 right-1/5 w-[440px] h-[440px] rounded-full bg-[#5B9BFF]/15 blur-[110px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="hero-stagger inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-md px-4 py-1.5 text-xs font-medium tracking-[0.08em] text-[#93C5FD]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B9BFF]" />
              <span>{COMPANY.positioning}</span>
            </div>

            <h1 className="hero-stagger font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] text-white">
              <span className="block text-sm sm:text-base font-bold uppercase tracking-[0.2em] text-[#93C5FD] mb-3">
                Web Team Services
              </span>
              BUILDING THE{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5B9BFF] via-[#93C5FD] to-white">
                DIGITAL FUTURE
              </span>
            </h1>

            <p className="hero-stagger font-display text-lg sm:text-xl font-medium text-slate-200 leading-relaxed">
              Website Development, E-Commerce Stores, Mobile App Building,
              WhatsApp Integration &amp; SEO Services in Ongole, Andhra Pradesh.
            </p>

            <p className="hero-stagger text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              We transform business ideas into powerful digital experiences
              through innovative technology, creative design, and intelligent
              solutions.
            </p>

            <div className="hero-stagger flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#3978DB] px-7 py-4 text-xs sm:text-sm font-semibold tracking-[0.08em] text-white shadow-lg shadow-[#3978DB]/30 transition-all hover:bg-[#2C64BF] hover:-translate-y-0.5"
              >
                <span>EXPLORE OUR SERVICES</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/25 bg-white/5 backdrop-blur-md px-7 py-4 text-xs sm:text-sm font-semibold tracking-[0.08em] text-white transition-all hover:bg-white/15 hover:border-white/40"
              >
                <MessageSquare className="w-4 h-4 text-[#93C5FD]" aria-hidden="true" />
                <span>CONTACT OUR TEAM</span>
              </Link>
            </div>
          </div>

          {/* Right 3D Architectural Canvas */}
          <div className="lg:col-span-6">
            <HeroCanvasWrapper />
          </div>
        </div>
      </div>
    </section>
  );
}

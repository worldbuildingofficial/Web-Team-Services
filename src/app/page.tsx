import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  MessageCircle,
  Sliders,
  Cpu,
  Lightbulb,
  Target,
} from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { CompanyVisual } from "@/components/home/CompanyVisual";
import { WorkProcessTimeline } from "@/components/home/WorkProcessTimeline";
import { ServiceCard } from "@/components/services/ServiceCard";
import { TechIcon } from "@/components/icons/TechIcons";
import { Reveal } from "@/components/motion/Reveal";
import { COMPANY, buildWhatsAppUrl } from "@/lib/company";
import {
  SERVICES,
  TECH_STACK,
  WHY_CHOOSE_ITEMS,
} from "@/lib/services";

export const metadata: Metadata = {
  title: {
    absolute:
      "Web Team Services | Web Development, E-Commerce, Apps & SEO in Ongole",
  },
  description:
    "Web Team Services provides custom website development, e-commerce stores, mobile app building, WhatsApp integration, and SEO services in Ongole, Andhra Pradesh. Contact us at 9989173897.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Web Team Services | Web Development, E-Commerce, Apps & SEO in Ongole",
    description:
      "Web Team Services provides custom website development, e-commerce stores, mobile app building, WhatsApp integration, and SEO services in Ongole, Andhra Pradesh. Contact us at 9989173897.",
    siteName: "Web Team Services",
    url: "/",
  },
};

const featureIcons = [Sliders, Cpu, Lightbulb, Target];

export default function HomePage() {
  const defaultWaUrl = buildWhatsAppUrl(COMPANY.defaultWhatsappMessage);

  return (
    <div className="flex flex-col">
      {/* SECTION 01: HERO SECTION */}
      <HeroSection />

      {/* SECTION 02: COMPANY INTRODUCTION */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6 order-2 lg:order-1">
              <CompanyVisual />
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF1FC] px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] text-[#3978DB] uppercase">
                About Web Team Services
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101B35] leading-[1.15]">
                TECHNOLOGY THAT MOVES YOUR BUSINESS FORWARD
              </h2>

              <div className="space-y-4 text-base text-[#4A5975] leading-relaxed">
                <p>
                  <strong>Web Team Services</strong> is a digital technology
                  company in Ongole, Andhra Pradesh providing custom website
                  development, e-commerce websites, mobile app building,
                  WhatsApp integration, digital marketing, SEO services, and
                  AI-powered advertising solutions.
                </p>
                <p>
                  We help businesses establish a strong digital presence and
                  build scalable software solutions that support long-term
                  growth.
                </p>
              </div>

              {/* Glass Information Card */}
              <div className="glass-panel rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-l-4 border-l-[#3978DB]">
                <div>
                  <p className="font-display text-sm font-bold text-[#101B35]">
                    {COMPANY.tagline}
                  </p>
                  <p className="text-xs text-[#4A5975] mt-1">
                    Serving growing enterprises and businesses from{" "}
                    {COMPANY.location}.
                  </p>
                </div>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#101B35] px-5 py-3 text-xs font-semibold tracking-[0.08em] uppercase text-white transition-all hover:bg-[#3978DB] shrink-0 self-start sm:self-center"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 03: OUR SERVICES OVERVIEW */}
      <section className="py-20 sm:py-24 bg-[#F4F7FC] border-y border-[#DCE4F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-14 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#3978DB]">
              Web Team Services — Services Overview
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101B35]">
              OUR DIGITAL SOLUTIONS
            </h2>
            <p className="text-base text-[#4A5975] leading-relaxed">
              Structured website development, e-commerce stores, app building,
              WhatsApp integration, and SEO services from Web Team Services in
              Ongole.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.05}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04: WHY CHOOSE WEB TEAM SERVICES? */}
      <section className="py-20 sm:py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 corporate-grid opacity-45 pointer-events-none" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#3978DB]">
              Why Choose Web Team Services
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101B35]">
              YOUR TRUSTED DIGITAL TECHNOLOGY PARTNER
            </h2>
            <p className="text-base text-[#4A5975]">
              Focused on reliable engineering, transparent collaboration, and
              practical business outcomes.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = featureIcons[idx];
              return (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="glass-panel rounded-2xl p-7 h-full flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#3978DB]/45">
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#101B35] to-[#23386B] text-white flex items-center justify-center mb-6 shadow-sm">
                        <Icon className="w-5 h-5 text-[#93C5FD]" aria-hidden="true" />
                      </div>
                      <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3978DB] mb-2">
                        {item.tag}
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#101B35] mb-3">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#4A5975] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 05: TECHNOLOGY EXPERTISE */}
      <section className="py-20 sm:py-24 bg-[#F4F7FC] border-y border-[#DCE4F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-14 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#3978DB]">
              Technology Ecosystem
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101B35]">
              TECHNOLOGIES WE WORK WITH
            </h2>
            <p className="text-base text-[#4A5975]">
              Modern languages, frameworks, cloud platforms, and intelligent
              automation selected for performance and long-term reliability.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TECH_STACK.map((group, idx) => (
              <Reveal
                key={group.category}
                delay={idx * 0.05}
                className={
                  idx === TECH_STACK.length - 1 && TECH_STACK.length % 3 === 2
                    ? "md:col-span-2 lg:col-span-1"
                    : ""
                }
              >
                <div className="bg-white rounded-2xl border border-[#DCE4F2] p-6 sm:p-7 h-full shadow-[0_8px_30px_-14px_rgba(16,27,53,0.08)]">
                  <div className="border-b border-[#EEF2F9] pb-4 mb-5">
                    <h3 className="font-display text-base font-bold text-[#101B35]">
                      {group.category}
                    </h3>
                    <p className="text-xs text-[#697791] mt-0.5">
                      {group.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {group.items.map((tech) => (
                      <div
                        key={tech.name}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#DCE4F2] bg-[#F4F7FC]/75 px-3.5 py-2 text-xs font-semibold text-[#101B35] transition-colors hover:border-[#3978DB] hover:bg-white"
                      >
                        <TechIcon icon={tech.icon} className="w-4 h-4 shrink-0" />
                        <span>{tech.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06: OUR WORK PROCESS */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#3978DB]">
              Execution Workflow
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101B35]">
              FROM IDEA TO DIGITAL REALITY
            </h2>
            <p className="text-base text-[#4A5975]">
              A disciplined six-step delivery process from initial discovery to
              ongoing production support.
            </p>
          </Reveal>

          <WorkProcessTimeline />
        </div>
      </section>

      {/* SECTION 07: FINAL CTA */}
      <section className="py-20 sm:py-24 bg-[#101B35] text-white relative overflow-hidden">
        <div className="absolute inset-0 corporate-grid-dark opacity-70 pointer-events-none" />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[280px] rounded-full bg-[#3978DB]/25 blur-[110px] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal className="space-y-6">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#93C5FD]">
              Start Collaboration
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              HAVE A PROJECT IN MIND?
            </h2>
            <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto leading-relaxed">
              Let&apos;s discuss your idea with Web Team Services in Ongole and
              build a digital solution for your business. Call{" "}
              <a
                href={COMPANY.phoneHref}
                className="text-white underline underline-offset-4 hover:text-[#93C5FD]"
              >
                {COMPANY.phoneDisplay}
              </a>{" "}
              or message us on WhatsApp.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#3978DB] px-8 py-4 text-xs sm:text-sm font-semibold tracking-[0.08em] uppercase text-white shadow-lg shadow-[#3978DB]/30 transition-all hover:bg-[#2C64BF] hover:-translate-y-0.5"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <a
                href={defaultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 backdrop-blur-md px-8 py-4 text-xs sm:text-sm font-semibold tracking-[0.08em] uppercase text-white transition-all hover:bg-white/20"
              >
                <MessageCircle className="w-4 h-4 text-[#93C5FD]" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

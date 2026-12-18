import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Check, MessageCircle, ArrowRight } from "lucide-react";
import { ServiceVisual } from "@/components/services/ServiceVisual";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { Reveal } from "@/components/motion/Reveal";
import { COMPANY } from "@/lib/company";
import { SERVICES, getServiceWhatsAppUrl } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services — Website Development, E-Commerce, Apps & SEO in Ongole",
  description:
    "Explore Web Team Services in Ongole, Andhra Pradesh: Website Development, E-Commerce Websites, Mobile App Building, WhatsApp Integration, Software Development, Digital Marketing, SEO Services & AI Cinematic Ads.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title:
      "Services | Web Team Services — Web Development, E-Commerce, Apps & SEO in Ongole",
    description:
      "Explore Web Team Services in Ongole, Andhra Pradesh: custom website development, e-commerce stores, mobile app building, WhatsApp integration, and SEO services.",
    siteName: "Web Team Services",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col pt-20">
      {/* Services Page Hero Header */}
      <section className="relative bg-[#101B35] text-white py-20 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 corporate-grid-dark opacity-80 pointer-events-none" />
        <div
          className="absolute -top-24 right-1/4 w-[420px] h-[420px] rounded-full bg-[#3978DB]/20 blur-[110px] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
              {COMPANY.name}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              WEB TEAM SERVICES — OUR SERVICES
            </h1>
            <p className="text-lg sm:text-xl text-slate-200 leading-relaxed">
              Comprehensive website development, e-commerce websites, mobile app
              building, WhatsApp integration, and SEO services in Ongole,
              Andhra Pradesh.
            </p>

            {/* Quick Section Jump Navigation */}
            <div className="pt-4 flex flex-wrap gap-2.5">
              {SERVICES.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-[#3978DB] hover:border-[#3978DB] hover:text-white transition-colors"
                >
                  <span className="text-[#93C5FD] font-semibold">
                    {service.number}
                  </span>
                  <span>{service.shortTitle}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Six Detailed Service Sections */}
      <div className="divide-y divide-[#DCE4F2]">
        {SERVICES.map((service, idx) => {
          const isReversed = idx % 2 === 1;
          const waUrl = getServiceWhatsAppUrl(service);
          const contactHref = `/contact?service=${encodeURIComponent(
            service.shortTitle
          )}`;

          return (
            <section
              key={service.id}
              id={service.id}
              className={`scroll-mt-24 py-16 sm:py-24 ${
                isReversed ? "bg-[#F4F7FC]" : "bg-white"
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  {/* Details Column */}
                  <Reveal
                    className={`lg:col-span-6 space-y-6 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#EAF1FC] border border-[#DCE4F2] text-[#3978DB] flex items-center justify-center">
                        <ServiceIcon iconKey={service.iconKey} className="w-5 h-5" />
                      </div>
                      <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#3978DB]">
                        SERVICE {service.number}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#101B35]">
                      {service.id === "seo" ? "SEO" : service.title}
                    </h2>

                    <p className="text-base text-[#4A5975] leading-relaxed">
                      {service.detailedSummary}
                    </p>

                    {/* Glassmorphism Deliverables Card */}
                    <div className="glass-panel rounded-2xl p-6">
                      <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#101B35] mb-4">
                        What We Deliver
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#101B35]"
                          >
                            <span className="mt-0.5 w-5 h-5 rounded-full bg-[#EAF1FC] text-[#3978DB] flex items-center justify-center shrink-0">
                              <Check className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#3978DB] px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.04em] text-white shadow-md shadow-[#3978DB]/20 transition-all hover:bg-[#2C64BF] hover:-translate-y-0.5"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>{service.ctaLabel}</span>
                      </a>

                      <Link
                        href={contactHref}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DCE4F2] bg-white px-5 py-3.5 text-xs sm:text-sm font-semibold text-[#101B35] transition-colors hover:border-[#3978DB] hover:text-[#3978DB]"
                      >
                        <span>Request Proposal</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </Reveal>

                  {/* Visual Column */}
                  <Reveal
                    delay={0.08}
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <ServiceVisual service={service} />
                  </Reveal>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

import React, { Suspense } from "react";
import type { Metadata } from "next";
import { MapPin, Phone, MessageCircle, ArrowUpRight, Building2 } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { COMPANY, buildWhatsAppUrl } from "@/lib/company";

export const metadata: Metadata = {
  title: "Contact Web Team Services — Ongole, Andhra Pradesh",
  description:
    "Contact Web Team Services at 8/535, Revenue Ward No 6, Pandaripuram, Ongole, Prakasam, Andhra Pradesh 523001 or call +91-9989173897 for Website Development, E-Commerce, Mobile Apps, WhatsApp Integration & SEO.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Web Team Services | Ongole, Andhra Pradesh",
    description:
      "Reach Web Team Services in Pandaripuram, Ongole at +91-9989173897 for website development, e-commerce stores, app building, WhatsApp integration, and SEO services.",
    siteName: "Web Team Services",
    url: "/contact",
  },
};

export default function ContactPage() {
  const defaultWaUrl = buildWhatsAppUrl(COMPANY.defaultWhatsappMessage);

  return (
    <div className="flex flex-col pt-20">
      {/* Contact Hero Header */}
      <section className="relative bg-[#101B35] text-white py-20 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 corporate-grid-dark opacity-80 pointer-events-none" />
        <div
          className="absolute -top-24 left-1/3 w-[420px] h-[420px] rounded-full bg-[#3978DB]/20 blur-[110px] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
              Web Team Services · Project Consultation
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              CONTACT WEB TEAM SERVICES
            </h1>
            <p className="text-lg sm:text-xl text-slate-200 leading-relaxed">
              Tell us what you are planning. Our team in Ongole, Andhra Pradesh
              is ready to discuss your website, e-commerce, app, WhatsApp
              integration, or SEO requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Form & Company Info Grid */}
      <section className="py-16 sm:py-24 bg-[#F4F7FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Direct Company Information & WhatsApp */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="glass-panel rounded-2xl p-7 sm:p-8 space-y-6 bg-white/90">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#3978DB]">
                    Contact Information
                  </span>
                  <h2 className="font-display text-2xl font-extrabold text-[#101B35] mt-2">
                    {COMPANY.name}
                  </h2>
                  <p className="text-sm text-[#4A5975] mt-1">
                    {COMPANY.positioning}
                  </p>
                </div>

                <div className="space-y-5 pt-2 border-t border-[#E6ECF7]">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#EAF1FC] text-[#3978DB] flex items-center justify-center shrink-0">
                      <Building2 className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#697791]">
                        Business Category
                      </p>
                      <p className="text-sm font-semibold text-[#101B35] mt-0.5">
                        {COMPANY.category}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#EAF1FC] text-[#3978DB] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#697791]">
                        Office Address
                      </p>
                      <p className="text-sm font-semibold text-[#101B35] mt-0.5 leading-relaxed">
                        {COMPANY.fullAddress}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#EAF1FC] text-[#3978DB] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#697791]">
                        Telephone &amp; WhatsApp
                      </p>
                      <a
                        href={COMPANY.phoneHref}
                        className="text-sm font-semibold text-[#101B35] hover:text-[#3978DB] transition-colors mt-0.5 block"
                      >
                        Phone: {COMPANY.phoneDisplay}
                      </a>
                      <a
                        href={defaultWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-[#3978DB] hover:underline mt-0.5 inline-block"
                      >
                        WhatsApp: {COMPANY.whatsappDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Alternative CTA */}
                <div className="pt-4 border-t border-[#E6ECF7]">
                  <p className="text-xs text-[#4A5975] mb-3">
                    Prefer an immediate conversation with our team?
                  </p>
                  <a
                    href={defaultWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#101B35] px-6 py-4 text-xs sm:text-sm font-semibold tracking-[0.06em] uppercase text-white transition-all hover:bg-[#3978DB]"
                  >
                    <MessageCircle className="w-4 h-4 text-[#5B9BFF]" aria-hidden="true" />
                    <span>CONTACT US ON WHATSAPP</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Embedded Google Map centered on Ongole, Andhra Pradesh */}
              <div className="glass-panel rounded-2xl overflow-hidden bg-white">
                <div className="px-6 py-4 border-b border-[#E6ECF7] flex items-center justify-between">
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#101B35]">
                      Web Team Services Location Map
                    </h3>
                    <p className="text-xs text-[#697791]">
                      Pandaripuram, Ongole, Andhra Pradesh 523001
                    </p>
                  </div>
                  <MapPin className="w-4 h-4 text-[#3978DB]" aria-hidden="true" />
                </div>
                <div className="relative w-full h-64 bg-[#EAF1FC]">
                  <iframe
                    title="Web Team Services — Pandaripuram, Ongole, Andhra Pradesh Map"
                    src="https://maps.google.com/maps?q=8%2F535%2C%20Revenue%20Ward%20No%206%2C%20Pandaripuram%2C%20Ongole%2C%20Prakasam%2C%20Andhra%20Pradesh%20523001%2C%20India&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </Reveal>

            {/* Right Column: Project Enquiry Form */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="bg-white rounded-2xl border border-[#DCE4F2] p-7 sm:p-10 shadow-[0_18px_48px_-18px_rgba(16,27,53,0.1)]">
                <div className="border-b border-[#EEF2F9] pb-6 mb-7">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#3978DB]">
                    Project Enquiry Form
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#101B35] mt-2">
                    Share Your Requirements
                  </h2>
                  <p className="text-sm text-[#4A5975] mt-1">
                    Fill out the details below and our engineering &amp; digital
                    team will respond promptly.
                  </p>
                </div>

                <Suspense
                  fallback={
                    <div className="py-12 text-center text-sm text-[#697791]">
                      Loading enquiry form...
                    </div>
                  }
                >
                  <ContactForm />
                </Suspense>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}

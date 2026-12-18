import React from "react";
import Link from "next/link";
import { MapPin, Phone, MessageCircle, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { COMPANY, NAV_LINKS, buildWhatsAppUrl } from "@/lib/company";
import { SERVICES } from "@/lib/services";

export function Footer() {
  const defaultWaUrl = buildWhatsAppUrl(COMPANY.defaultWhatsappMessage);

  return (
    <footer className="bg-[#101B35] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block" aria-label="Web Team Services Home">
              <Logo theme="dark" size="lg" />
            </Link>
            <p className="text-sm font-medium text-[#93C5FD]">
              {COMPANY.tagline}
            </p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              <strong>Web Team Services</strong> ({COMPANY.alternateName}) delivers custom website
              development, e-commerce websites, mobile app building, WhatsApp
              integration, digital marketing, SEO services, and AI cinematic
              ads in {COMPANY.location}.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-white mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300 hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>
                      {link.label.charAt(0) + link.label.slice(1).toLowerCase()}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-white mb-5">
              Our Services
            </h3>
            <ul className="space-y-3">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    {service.id === "mobile-app-development"
                      ? "App Development"
                      : service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-white mb-5">
              Contact
            </h3>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#5B9BFF] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{COMPANY.fullAddress}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#5B9BFF] shrink-0" aria-hidden="true" />
                <a
                  href={COMPANY.phoneHref}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="pt-2">
              <a
                href={defaultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-semibold tracking-[0.06em] text-white transition-all hover:bg-[#3978DB] hover:border-[#3978DB]"
              >
                <MessageCircle className="w-4 h-4 text-[#5B9BFF]" aria-hidden="true" />
                <span>WhatsApp Us</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>{COMPANY.copyright}</p>
          <p className="text-slate-400">
            {COMPANY.category} — {COMPANY.location}
          </p>
        </div>
      </div>
    </footer>
  );
}

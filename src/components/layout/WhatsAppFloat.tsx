"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "@/lib/company";

export function WhatsAppFloat() {
  const href = buildWhatsAppUrl(COMPANY.defaultWhatsappMessage);

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with WEB TEAM SERVICES on WhatsApp"
        className="group relative flex items-center gap-2.5 rounded-full bg-white/85 backdrop-blur-xl border border-[#DCE4F2] px-4 py-3 min-h-[52px] min-w-[52px] text-[#101B35] shadow-[0_14px_34px_-8px_rgba(16,27,53,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-[#3978DB] hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3978DB]"
      >
        <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white shadow-sm">
          <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-30 animate-ping motion-reduce:animate-none" />
          <MessageCircle className="relative w-4 h-4 fill-current" aria-hidden="true" />
        </span>
        <span className="hidden sm:inline-block text-xs font-semibold tracking-[0.04em] pr-1 text-[#101B35] group-hover:text-[#3978DB] transition-colors">
          WhatsApp
        </span>
      </a>
    </div>
  );
}

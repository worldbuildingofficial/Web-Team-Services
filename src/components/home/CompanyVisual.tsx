import React from "react";
import Image from "next/image";
import { ShieldCheck, Layers, Globe2, Sparkles } from "lucide-react";

export function CompanyVisual() {
  return (
    <div className="relative rounded-2xl border border-[#DCE4F2] bg-gradient-to-br from-[#F4F7FC] via-white to-[#EAF1FC] p-6 sm:p-8 shadow-[0_20px_50px_-20px_rgba(16,27,53,0.14)] overflow-hidden">
      <div className="absolute inset-0 corporate-grid opacity-70 pointer-events-none" />

      <div className="relative z-10 space-y-5">
        {/* Architectural Window Chrome + Showcase Image */}
        <div className="rounded-xl border border-[#DCE4F2] bg-white/90 backdrop-blur-md p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#EEF2F9] pb-3.5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#101B35]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#3978DB]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#DCE4F2]" />
            </div>
            <span className="text-[11px] font-semibold tracking-[0.12em] text-[#697791] uppercase">
              Digital Architecture
            </span>
          </div>

          <Image
            src="/brand/wts-showcase.svg"
            alt="Web Team Services mobile app and website showcase"
            width={560}
            height={176}
            className="w-full h-auto rounded-lg border border-[#DCE4F2]"
            priority={false}
          />

          <div className="grid grid-cols-2 gap-3.5">
            <div className="rounded-lg bg-[#F4F7FC] border border-[#DCE4F2]/80 p-3.5">
              <Layers className="w-5 h-5 text-[#3978DB] mb-2" aria-hidden="true" />
              <p className="font-display text-xs font-bold text-[#101B35]">
                Software &amp; Mobile Apps
              </p>
              <p className="text-[11px] text-[#4A5975] mt-1 leading-relaxed">
                Custom app building and software engineered for speed.
              </p>
            </div>

            <div className="rounded-lg bg-[#F4F7FC] border border-[#DCE4F2]/80 p-3.5">
              <Globe2 className="w-5 h-5 text-[#3978DB] mb-2" aria-hidden="true" />
              <p className="font-display text-xs font-bold text-[#101B35]">
                Websites, E-Commerce &amp; SEO
              </p>
              <p className="text-[11px] text-[#4A5975] mt-1 leading-relaxed">
                E-commerce stores, WhatsApp integration &amp; search growth.
              </p>
            </div>
          </div>
        </div>

        {/* Lower Floating Glass Card */}
        <div className="glass-panel rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-[#101B35] text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#5B9BFF]" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-[#101B35]">
                Web Team Services
              </p>
              <p className="text-xs text-[#4A5975] mt-0.5">
                Your Technology Partner for Digital Growth.
              </p>
            </div>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF1FC] px-3 py-1.5 text-[11px] font-semibold text-[#3978DB] shrink-0 self-start sm:self-center">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ongole · India</span>
          </div>
        </div>
      </div>
    </div>
  );
}

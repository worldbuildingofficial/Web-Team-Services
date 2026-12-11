import React from "react";
import { CheckCircle2 } from "lucide-react";
import { ServiceItem } from "@/lib/services";
import { ServiceIcon } from "./ServiceIcon";

export function ServiceVisual({ service }: { service: ServiceItem }) {
  return (
    <div className="relative rounded-2xl border border-[#DCE4F2] bg-gradient-to-br from-[#101B35] via-[#152447] to-[#1D3261] p-7 sm:p-9 text-white shadow-[0_24px_54px_-18px_rgba(16,27,53,0.35)] overflow-hidden">
      <div className="absolute inset-0 corporate-grid-dark opacity-70 pointer-events-none" />
      <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#3978DB]/25 blur-3xl pointer-events-none" />
      <div className="absolute -left-10 -bottom-10 w-40 h-40 rounded-full bg-[#5B9BFF]/15 blur-2xl pointer-events-none" />

      <div className="relative z-10 space-y-6">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#3978DB]/25 border border-[#5B9BFF]/40 text-[#93C5FD] flex items-center justify-center">
              <ServiceIcon iconKey={service.iconKey} className="w-6 h-6" />
            </div>
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#93C5FD]">
                Service {service.number}
              </span>
              <span className="font-display text-sm font-bold text-white">
                {service.shortTitle}
              </span>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#5B9BFF]" />
            <span className="w-2 h-2 rounded-full bg-white/30" />
            <span className="w-2 h-2 rounded-full bg-white/15" />
          </div>
        </div>

        {/* Layered Glass Architecture Preview */}
        <div className="glass-panel-dark rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between text-[11px] text-slate-300 border-b border-white/10 pb-2.5">
            <span className="font-semibold uppercase tracking-[0.14em] text-[#93C5FD]">
              Core Capabilities
            </span>
            <span>Production Ready</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {service.deliverables.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2 rounded-lg bg-white/5 border border-white/10 px-3 py-2.5 text-xs text-slate-100 leading-snug"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#5B9BFF] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

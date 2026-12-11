import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { ServiceItem, getServiceWhatsAppUrl } from "@/lib/services";
import { ServiceIcon } from "./ServiceIcon";

export function ServiceCard({ service }: { service: ServiceItem }) {
  const waUrl = getServiceWhatsAppUrl(service);

  return (
    <article className="group glass-panel rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:border-[#3978DB]/45 hover:shadow-[0_20px_44px_-16px_rgba(16,27,53,0.16)]">
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="w-12 h-12 rounded-xl bg-[#EAF1FC] border border-[#DCE4F2] text-[#3978DB] flex items-center justify-center transition-colors duration-300 group-hover:bg-[#3978DB] group-hover:text-white group-hover:border-[#3978DB]">
            <ServiceIcon iconKey={service.iconKey} className="w-5 h-5" />
          </div>
          <span className="font-display text-xs font-bold tracking-[0.16em] text-[#697791]">
            {service.number}
          </span>
        </div>

        <h3 className="font-display text-lg font-bold tracking-tight text-[#101B35] mb-3">
          {service.title}
        </h3>

        <p className="text-sm text-[#4A5975] leading-relaxed mb-7">
          {service.overviewDescription}
        </p>
      </div>

      <div className="pt-5 border-t border-[#E6ECF7] flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/services#${service.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.06em] uppercase text-[#101B35] hover:text-[#3978DB] transition-colors"
        >
          <span>Learn More</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#F4F7FC] border border-[#DCE4F2] px-3 py-2 text-xs font-semibold text-[#101B35] hover:bg-[#3978DB] hover:text-white hover:border-[#3978DB] transition-colors"
          aria-label={`WhatsApp enquiry for ${service.shortTitle}`}
        >
          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </article>
  );
}

"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { WORK_PROCESS } from "@/lib/services";

export function WorkProcessTimeline() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative">
      {/* Horizontal animated connector line on desktop */}
      <div className="hidden lg:block absolute top-8 left-[6%] right-[6%] h-[2px] bg-[#DCE4F2] overflow-hidden rounded-full">
        <motion.div
          className="h-full bg-gradient-to-r from-[#3978DB] via-[#5B9BFF] to-[#3978DB]"
          initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "left" }}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
        {WORK_PROCESS.map((item, idx) => (
          <motion.div
            key={item.step}
            initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.45,
              delay: prefersReduced ? 0 : idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative flex flex-col items-start lg:items-center lg:text-center"
          >
            {/* Step Badge */}
            <div className="relative z-10 w-16 h-16 rounded-2xl bg-white border border-[#DCE4F2] shadow-sm flex flex-col items-center justify-center mb-5 transition-colors hover:border-[#3978DB]">
              <span className="text-[10px] font-bold tracking-[0.16em] text-[#3978DB]">
                STEP
              </span>
              <span className="font-display text-lg font-extrabold text-[#101B35] leading-none mt-0.5">
                {item.step}
              </span>
            </div>

            <div className="glass-panel rounded-xl p-5 w-full flex-1">
              <h3 className="font-display text-base font-bold text-[#101B35] mb-2">
                {item.title}
              </h3>
              <p className="text-xs text-[#4A5975] leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

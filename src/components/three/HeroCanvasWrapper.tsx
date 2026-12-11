"use client";

import React, { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { Code2, Layers, Cpu } from "lucide-react";

const LazyHeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => null,
});

function StaticCorporateVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-4">
      <div className="relative w-full max-w-md aspect-[4/3]">
        <div className="absolute inset-4 rounded-2xl border border-white/15 bg-white/5 backdrop-blur-md shadow-2xl" />
        <div className="absolute top-2 right-2 w-48 rounded-xl border border-white/20 bg-[#1B2B4D]/80 backdrop-blur-lg p-4 shadow-xl animate-subtle-float">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#3978DB]/25 border border-[#5B9BFF]/40 flex items-center justify-center text-[#93C5FD]">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-white">Enterprise Architecture</p>
              <p className="text-[10px] text-slate-300">Web · Mobile · Cloud</p>
            </div>
          </div>
        </div>
        <div className="absolute bottom-3 left-2 w-52 rounded-xl border border-white/20 bg-white/10 backdrop-blur-lg p-4 shadow-xl">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#3978DB] flex items-center justify-center text-white">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-white">Intelligent Digital Growth</p>
              <p className="text-[10px] text-slate-300">SEO · Marketing · AI Ads</p>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-24 h-24 rounded-2xl border border-[#5B9BFF]/45 bg-[#3978DB]/20 backdrop-blur-xl flex items-center justify-center rotate-12 shadow-lg">
            <Code2 className="w-9 h-9 text-white -rotate-12" />
          </div>
        </div>
      </div>
    </div>
  );
}

function subscribeMedia(callback: () => void) {
  const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const desktopMq = window.matchMedia("(min-width: 768px)");
  reducedMq.addEventListener("change", callback);
  desktopMq.addEventListener("change", callback);
  return () => {
    reducedMq.removeEventListener("change", callback);
    desktopMq.removeEventListener("change", callback);
  };
}

function getClient3DCapability(): boolean {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isDesktopOrTablet = window.matchMedia("(min-width: 768px)").matches;
  if (reduced || !isDesktopOrTablet) return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function HeroCanvasWrapper() {
  const enable3D = useSyncExternalStore(
    subscribeMedia,
    getClient3DCapability,
    () => false
  );

  return (
    <div className="relative w-full h-[320px] sm:h-[380px] lg:h-[470px]">
      {enable3D ? <LazyHeroScene /> : <StaticCorporateVisual />}
    </div>
  );
}

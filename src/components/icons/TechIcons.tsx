import React from "react";
import { Cpu, Cloud, Workflow, Network, Smartphone } from "lucide-react";

export function TechIcon({ icon, className = "w-5 h-5" }: { icon: string; className?: string }) {
  switch (icon) {
    case "html5":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3l1.45 16.2L12 21l6.55-1.8L20 3H4z" fill="#E34F26" />
          <path d="M12 4.3v15.3l5.3-1.47L18.47 4.3H12z" fill="#EF652A" />
          <path d="M7.2 7.5h9.6l-.25 2.4H9.8l.22 2.45h6.3l-.55 5.45-3.77 1.05-3.78-1.05-.26-2.9h2.4l.13 1.4 1.51.4 1.52-.4.2-2.1H7.75L7.2 7.5z" fill="#FFF" />
        </svg>
      );
    case "css3":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3l1.45 16.2L12 21l6.55-1.8L20 3H4z" fill="#1572B6" />
          <path d="M12 4.3v15.3l5.3-1.47L18.47 4.3H12z" fill="#33A9DC" />
          <path d="M7.3 7.5h9.4l-.23 2.4H9.8l.2 2.35h6.25l-.55 5.5-3.7 1.05-3.72-1.05-.25-2.85h2.4l.12 1.4 1.45.4 1.47-.4.2-2.1H7.8l-.2-2.3h6.4l.16-1.9H7.5L7.3 7.5z" fill="#FFF" />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="#F7DF1E" />
          <path d="M10.7 17.4c0 1.4-.82 2.04-2.02 2.04-.97 0-1.53-.5-1.82-1.1l1.3-.78c.18.32.35.58.74.58.38 0 .62-.15.62-.73v-4.2h1.58v4.19zm4.95 2.04c-1.36 0-2.24-.65-2.67-1.5l1.3-.75c.34.56.78.97 1.56.97.65 0 1.07-.33 1.07-.78 0-.54-.43-.73-1.15-1.05l-.4-.17c-1.14-.49-1.9-1.1-1.9-2.39 0-1.19.91-2.1 2.33-2.1 1.01 0 1.74.35 2.26 1.28l-1.24.79c-.27-.49-.57-.68-1.02-.68-.47 0-.77.3-.77.68 0 .48.3.67 1 .97l.4.17c1.35.58 2.11 1.17 2.11 2.5 0 1.43-1.12 2.21-2.78 2.21z" fill="#101B35" />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#0EA5E9" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="#0EA5E9" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(60 12 12)" stroke="#0EA5E9" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(120 12 12)" stroke="#0EA5E9" strokeWidth="1.4" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#101B35" />
          <path d="M9.1 15.8V8.4l7.6 9.5M14.9 8.4v4.6" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 2.5L20.2 7.25v9.5L12 21.5l-8.2-4.75v-9.5L12 2.5z" fill="#339933" />
          <path d="M12 7.2l4.1 2.38v4.75L12 16.7l-4.1-2.37V9.58L12 7.2z" stroke="#FFFFFF" strokeWidth="1.4" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M11.9 3c-4 0-3.75 1.73-3.75 1.73v1.8h3.82v.55H6.62S4 6.78 4 10.9c0 4.1 2.28 3.96 2.28 3.96h1.36v-1.9s-.07-2.28 2.24-2.28h3.85s2.16.04 2.16-2.09V5.15S16.22 3 11.9 3zm-2.13 1.24a.69.69 0 110 1.38.69.69 0 010-1.38z" fill="#3776AB" />
          <path d="M12.1 21c4 0 3.75-1.73 3.75-1.73v-1.8h-3.82v-.55h5.35S20 17.22 20 13.1c0-4.1-2.28-3.96-2.28-3.96h-1.36v1.9s.07 2.28-2.24 2.28H10.27s-2.16-.04-2.16 2.09v3.44S7.78 21 12.1 21zm2.13-1.24a.69.69 0 110-1.38.69.69 0 010 1.38z" fill="#FFD43B" />
        </svg>
      );
    case "java":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M9.5 16.5s-.8.46.57.62c1.66.19 2.51.16 4.35-.18 0 0 .48.3 1.15.56-4.1 1.76-9.28-.1-6.07-1zm-.5-2.1s-.9.66.47.8c1.77.18 3.17.2 5.59-.27 0 0 .34.34.87.53-4.96 1.45-10.48.11-6.93-1.06z" fill="#5382A1" />
          <path d="M13.1 11.1c.97 1.12-.25 2.13-.25 2.13s2.46-1.27 1.33-2.86c-1.05-1.48-1.86-2.22 2.51-4.76 0 0-6.86 1.71-3.59 5.49z" fill="#E76F00" />
          <path d="M17.3 18.7s.58.48-.64.85c-2.32.7-9.66.91-11.7.03-.73-.32.64-.76 1.07-.86.45-.1.7-.08.7-.08-.81-.57-5.23 1.12-2.25 1.6 8.14 1.32 14.84-.59 12.82-1.54z" fill="#5382A1" />
        </svg>
      );
    case "flutter":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M13.7 3L4.7 12l2.8 2.8L19.3 3h-5.6z" fill="#47C5FB" />
          <path d="M13.7 11.3L8.9 16.1l2.8 2.8 4.8-4.8h-2.8v-2.8z" fill="#00569E" />
          <path d="M13.7 11.3l-2.8 2.8 2.8 2.8 5.6-5.6h-5.6z" fill="#00B5F8" />
          <path d="M11.7 18.9l2 2h5.6l-4.8-4.8-2.8 2.8z" fill="#00569E" />
        </svg>
      );
    case "android":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M7.2 9.5a4.8 4.8 0 019.6 0v.5H7.2v-.5z" fill="#3DDC84" />
          <path d="M9.4 4.8L8.2 3M14.6 4.8L15.8 3" stroke="#3DDC84" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="9.8" cy="7.6" r="0.7" fill="#FFFFFF" />
          <circle cx="14.2" cy="7.6" r="0.7" fill="#FFFFFF" />
          <rect x="7.2" y="10.8" width="9.6" height="7" rx="1.2" fill="#3DDC84" />
          <rect x="4.5" y="10.8" width="1.8" height="5.2" rx="0.9" fill="#3DDC84" />
          <rect x="17.7" y="10.8" width="1.8" height="5.2" rx="0.9" fill="#3DDC84" />
        </svg>
      );
    case "ios":
      return <Smartphone className={`${className} text-[#101B35]`} />;
    case "mysql":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" fill="#00758F" />
          <path d="M5 6.5v5c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-5" stroke="#00758F" strokeWidth="1.6" />
          <path d="M5 11.5v5c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-5" stroke="#F29111" strokeWidth="1.6" />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="6.8" ry="2.8" fill="#336791" />
          <path d="M5.2 6.5v10.2c0 1.55 3.04 2.8 6.8 2.8s6.8-1.25 6.8-2.8V6.5" stroke="#336791" strokeWidth="1.7" />
          <path d="M5.2 11.6c0 1.55 3.04 2.8 6.8 2.8s6.8-1.25 6.8-2.8" stroke="#336791" strokeWidth="1.4" />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 2.6c2.6 3.1 4.8 6.1 4.8 10.1 0 3.4-2.1 6-4.8 7.5-2.7-1.5-4.8-4.1-4.8-7.5 0-4 2.2-7 4.8-10.1z" fill="#47A248" />
          <path d="M12 6.5v14.8" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case "supabase":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M13.5 21.1c-.45.57-1.36.25-1.38-.48l-.16-8.4h7.15c1.1 0 1.72 1.27 1.03 2.13L13.5 21.1z" fill="#3ECF8E" />
          <path d="M10.5 2.9c.45-.57 1.36-.25 1.38.48l.16 8.4H4.89c-1.1 0-1.72-1.27-1.03-2.13L10.5 2.9z" fill="#249E68" />
        </svg>
      );
    case "apis":
      return <Network className={`${className} text-[#3978DB]`} />;
    case "ai":
      return <Cpu className={`${className} text-[#3978DB]`} />;
    case "cloud":
      return <Cloud className={`${className} text-[#3978DB]`} />;
    case "automation":
    default:
      return <Workflow className={`${className} text-[#3978DB]`} />;
  }
}

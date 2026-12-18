import React from "react";

interface LogoProps {
  variant?: "horizontal" | "icon";
  theme?: "light" | "dark";
  className?: string;
  size?: "sm" | "md" | "lg";
}

/**
 * Original geometric WT monogram combining W and T into a precision architectural mark.
 */
export function LogoMark({
  theme = "light",
  className = "w-10 h-10",
}: {
  theme?: "light" | "dark";
  className?: string;
}) {
  const primaryColor = theme === "dark" ? "#FFFFFF" : "#101B35";
  const accentColor = theme === "dark" ? "#5B9BFF" : "#3978DB";
  const accentSecondary = theme === "dark" ? "#93C5FD" : "#245BB5";

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Web Team Services Logo"
    >
      <title>Web Team Services Logo</title>
      {/* T Horizontal Capstone Bar */}
      <path
        d="M7 9.5C7 8.67157 7.67157 8 8.5 8H39.5C40.3284 8 41 8.67157 41 9.5V12.5C41 13.0523 40.5523 13.5 40 13.5H26.75V28.2L24 33L21.25 28.2V13.5H8C7.44772 13.5 7 13.0523 7 12.5V9.5Z"
        fill={accentColor}
      />
      {/* T Center Architectural Highlight */}
      <path
        d="M21.25 13.5H26.75V28.2L24 33L21.25 28.2V13.5Z"
        fill={accentSecondary}
        opacity="0.35"
      />
      {/* W Left Facet Ribbon */}
      <path
        d="M6.5 17.5H12.1L16.6 31.4L21.3 21.8L24 26.8L17.9 39.2C17.55 39.9 16.84 40.34 16.06 40.34H15.2C14.3 40.34 13.5 39.76 13.22 38.9L6.5 17.5Z"
        fill={primaryColor}
      />
      {/* W Right Facet Ribbon */}
      <path
        d="M41.5 17.5H35.9L31.4 31.4L26.7 21.8L24 26.8L30.1 39.2C30.45 39.9 31.16 40.34 31.94 40.34H32.8C33.7 40.34 34.5 39.76 34.78 38.9L41.5 17.5Z"
        fill={primaryColor}
      />
      {/* Central Apex Diamond Node */}
      <path
        d="M24 20.5L26.6 25.1L24 29.7L21.4 25.1L24 20.5Z"
        fill={accentColor}
      />
    </svg>
  );
}

export function Logo({
  variant = "horizontal",
  theme = "light",
  className = "",
  size = "md",
}: LogoProps) {
  const iconSizes = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  };

  if (variant === "icon") {
    return <LogoMark theme={theme} className={`${iconSizes[size]} ${className}`} />;
  }

  const titleColor = theme === "dark" ? "text-white" : "text-[#101B35]";
  const subColor = theme === "dark" ? "text-[#93C5FD]" : "text-[#3978DB]";

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <LogoMark theme={theme} className={iconSizes[size]} />
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-[0.06em] ${
            size === "sm" ? "text-sm" : size === "lg" ? "text-lg" : "text-[15px] sm:text-base"
          } ${titleColor}`}
        >
          WEB TEAM
        </span>
        <span
          className={`font-sans font-semibold tracking-[0.26em] mt-1 ${
            size === "sm" ? "text-[9px]" : "text-[10px]"
          } ${subColor}`}
        >
          SERVICES
        </span>
      </div>
    </div>
  );
}

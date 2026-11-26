import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 56" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="gss-swoosh" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#13C9BE" />
          <stop offset="1" stopColor="#008C89" />
        </linearGradient>
      </defs>
      <text x="4" y="38" fontFamily="var(--font-jakarta), Arial, sans-serif" fontSize="40" fontWeight="800" fontStyle="italic" fill="currentColor" letterSpacing="-1">
        GSS
      </text>
      <path d="M2 50 C 30 40, 70 38, 116 30 C 80 44, 40 50, 2 50 Z" fill="url(#gss-swoosh)" />
    </svg>
  );
}

export function Logo({ variant = "dark", showTagline = true, className }: { variant?: "dark" | "light"; showTagline?: boolean; className?: string }) {
  const light = variant === "light";
  return (
    <Link href="/" aria-label={`${siteConfig.name} home`} className={cn("group flex min-w-0 items-center gap-2.5 sm:gap-3", className)}>
      <LogoMark className={cn("h-9 w-auto shrink-0 sm:h-11", light ? "text-white" : "text-navy-900")} />
      <span className={cn("h-9 w-px", light ? "bg-white/25" : "bg-navy-900/15")} aria-hidden="true" />
      <span className="flex flex-col leading-tight">
        <span className={cn("whitespace-nowrap font-display text-[0.98rem] font-extrabold tracking-tight min-[360px]:text-[1.05rem] sm:text-lg", light ? "text-white" : "text-navy-900")}>
          {siteConfig.name}
        </span>
        {showTagline && (
          <span className={cn("hidden whitespace-nowrap text-[0.72rem] font-medium min-[360px]:block sm:text-xs", light ? "text-white/70" : "text-muted")}>{siteConfig.tagline}</span>
        )}
      </span>
    </Link>
  );
}

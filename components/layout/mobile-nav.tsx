"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, MapPin, Menu, Phone, UserPlus, X } from "lucide-react";
import { ctaLinks, mainNav } from "@/config/navigation";
import { fullAddress, phoneHref, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function MobileNav({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close after navigating to a new route.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && panelRef.current) {
        const focusables = [toggleRef.current, ...panelRef.current.querySelectorAll<HTMLElement>("a,button")].filter(Boolean) as HTMLElement[];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        className="relative z-[60] grid size-11 place-items-center rounded-xl border border-line bg-white text-navy-900 transition-colors hover:border-teal-600"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
      </button>

      <div
        className={cn("fixed inset-0 top-[4.5rem] z-50 bg-navy-950/40 transition-opacity duration-300", open ? "opacity-100" : "pointer-events-none opacity-0")}
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />

      <div
        id="mobile-menu"
        ref={panelRef}
        inert={!open}
        className={cn(
          "fixed inset-x-0 top-[4.5rem] z-50 max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-white px-4 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-lift transition-[opacity,transform] duration-300 ease-out sm:px-6",
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0",
        )}
      >
        <nav aria-label="Mobile">
          <ul className="divide-y divide-line">
            {mainNav.map((item, i) => {
              const active = pathname === item.href;
              return (
                <li key={item.href} style={{ transitionDelay: open ? `${60 + i * 40}ms` : "0ms" }} className={cn("transition-[opacity,transform] duration-300", open ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0")}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn("flex min-h-14 items-center justify-between font-display text-lg font-semibold", active ? "text-teal-700" : "text-navy-900")}
                  >
                    {item.label}
                    <ArrowRight className={cn("size-5", active ? "text-teal-600" : "text-navy-900/30")} aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="mt-5 space-y-3">
          <Link href={ctaLinks.register} onClick={() => setOpen(false)} className="btn-primary w-full">
            <UserPlus className="size-5" aria-hidden="true" /> Register With Us
          </Link>
          {siteConfig.contact.phone && (
            <a href={phoneHref} className="btn-outline w-full">
              <Phone className="size-5" aria-hidden="true" /> {siteConfig.contact.phone}
            </a>
          )}
          <p className="flex items-start gap-2 pt-2 text-sm text-muted">
            <MapPin className="mt-0.5 size-4 shrink-0 text-teal-600" aria-hidden="true" /> {fullAddress}
          </p>
        </div>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Phone, UserPlus } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ctaLinks, mainNav } from "@/config/navigation";
import { phoneHref, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      {/* Background on its own layer: backdrop-filter on the header itself would trap the fixed mobile menu. */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-10 border-b transition-[background-color,box-shadow,border-color] duration-300",
          scrolled ? "border-line/80 bg-white/85 shadow-[0_6px_24px_-12px_rgb(11_31_56/0.25)] backdrop-blur-lg" : "border-transparent bg-white",
        )}
      />
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="nav-link" aria-current={pathname === item.href ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          {siteConfig.contact.phone && (
            <a href={phoneHref} className="flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-teal-700">
              <Phone className="size-4 text-teal-600" aria-hidden="true" />
              {siteConfig.contact.phone}
            </a>
          )}
          <Link href={ctaLinks.register} className="btn-primary min-h-11 px-4 py-2.5">
            <UserPlus className="size-[18px]" aria-hidden="true" />
            Register With Us
          </Link>
        </div>

        <MobileNav pathname={pathname} />
      </div>
    </header>
  );
}

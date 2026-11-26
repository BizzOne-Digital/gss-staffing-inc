import Link from "next/link";
import { Mail, MapPin, Navigation, Phone } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { mainNav } from "@/config/navigation";
import { directionsUrl, emailHref, phoneHref, siteConfig } from "@/config/site";
import { services } from "@/data/services";

export function Footer() {
  const year = new Date().getFullYear();
  const heading = "mb-5 font-display text-sm font-bold uppercase tracking-[0.14em] text-white";
  const link = "text-[0.95rem] text-white/70 transition-colors hover:text-teal-400";

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-600 via-teal-400 to-teal-600" aria-hidden="true" />
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 -bottom-40 size-[28rem] rounded-full bg-teal-600/10 blur-3xl" aria-hidden="true" />

      <div className="container-site relative grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.2fr_1.2fr] lg:py-20">
        <div>
          <Logo variant="light" />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-white/70">
            A Brampton HR and recruitment agency that places people thoughtfully, so workers settle in well and employers gain people they can rely on.
          </p>
        </div>

        <nav aria-label="Quick links">
          <h2 className={heading}>Quick Links</h2>
          <ul className="space-y-3">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={link}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h2 className={heading}>Services</h2>
          <ul className="space-y-3">
            {services.map((s) => (
              <li key={s.id}>
                <Link href={`/#${s.id}`} className={link}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>Contact</h2>
          <address className="space-y-4 not-italic">
            <p className="flex items-start gap-3 text-[0.95rem] text-white/80">
              <MapPin className="mt-0.5 size-5 shrink-0 text-teal-400" aria-hidden="true" />
              <span>
                {siteConfig.address.street}
                <br />
                {siteConfig.address.city}, {siteConfig.address.region} {siteConfig.address.postalCode}
                <br />
                {siteConfig.address.country}
              </span>
            </p>
            {siteConfig.contact.phone && (
              <a href={phoneHref} className={`flex items-center gap-3 ${link}`}>
                <Phone className="size-5 text-teal-400" aria-hidden="true" /> {siteConfig.contact.phone}
              </a>
            )}
            {siteConfig.contact.email && (
              <a href={emailHref} className={`flex items-center gap-3 break-all ${link}`}>
                <Mail className="size-5 shrink-0 text-teal-400" aria-hidden="true" /> {siteConfig.contact.email}
              </a>
            )}
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-teal-400 hover:text-teal-400">
              <Navigation className="size-4" aria-hidden="true" /> Get Directions
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </address>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          <p>{siteConfig.tagline} · {siteConfig.address.city}, {siteConfig.address.regionName}</p>
        </div>
      </div>
    </footer>
  );
}

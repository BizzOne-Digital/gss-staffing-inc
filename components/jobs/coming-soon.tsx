import Image from "next/image";
import Link from "next/link";
import { BellRing, Phone, UserPlus } from "lucide-react";
import { images } from "@/config/images";
import { ctaLinks } from "@/config/navigation";
import { phoneHref, siteConfig } from "@/config/site";

function BriefcaseIllustration() {
  return (
    <svg viewBox="0 0 200 160" className="h-auto w-full" aria-hidden="true">
      <defs>
        <linearGradient id="case" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#13C9BE" />
          <stop offset="1" stopColor="#006B70" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="148" rx="70" ry="6" fill="#0B1F38" opacity=".12" />
      <path d="M74 38v-10a10 10 0 0 1 10-10h32a10 10 0 0 1 10 10v10" fill="none" stroke="#0B1F38" strokeWidth="8" strokeLinecap="round" />
      <rect x="24" y="38" width="152" height="102" rx="16" fill="url(#case)" />
      <path d="M24 78c40 16 112 16 152 0" fill="none" stroke="#0B1F38" strokeOpacity=".25" strokeWidth="3" />
      <rect x="88" y="70" width="24" height="20" rx="5" fill="#fff" />
      <circle cx="160" cy="34" r="20" fill="#0B1F38" />
      <path d="M160 24v11l7 5" fill="none" stroke="#13C9BE" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function ComingSoon() {
  return (
    <section className="section" aria-labelledby="coming-title">
      <div className="container-site grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div data-reveal>
          <div className="flex items-center gap-5">
            <div className="w-24 sm:w-28">
              <BriefcaseIllustration />
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-700 ring-1 ring-teal-600/20">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex size-2.5 rounded-full bg-teal-600" />
              </span>
              Listings being prepared
            </span>
          </div>
          <h2 id="coming-title" className="h-section mt-8">Jobs Coming Soon</h2>
          <div className="mt-6 space-y-4 text-[1.05rem] leading-[1.8] text-muted">
            <p>
              Our current openings will appear on this page soon. We are preparing the listings so that each role is described clearly and accurately before it is published.
            </p>
            <p>
              You do not need to wait for this page to get started. Register with GSS Staffing Inc now, and when a role comes in that matches your skills and availability, our team will contact you directly to talk it through.
            </p>
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={ctaLinks.register} className="btn-primary">
              <UserPlus className="size-[18px]" aria-hidden="true" /> Register With Us
            </Link>
            {siteConfig.contact.phone && (
              <a href={phoneHref} className="btn-outline">
                <Phone className="size-[18px]" aria-hidden="true" /> Call Us
              </a>
            )}
          </div>
        </div>

        <div data-reveal className="relative">
          <div className="absolute -inset-4 rounded-[2.5rem] rounded-tr-[6rem] border-2 border-teal-400/40" aria-hidden="true" />
          <div className="relative aspect-[6/5] overflow-hidden rounded-[2.25rem] rounded-tr-[5.5rem] shadow-lift">
            <Image src={images.jobsComingSoon.src} alt={images.jobsComingSoon.alt} fill sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-lift sm:-left-6">
            <span className="icon-tile size-11">
              <BellRing className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display font-bold text-navy-900">We contact you directly</p>
              <p className="text-sm text-muted">when a matching role comes in</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

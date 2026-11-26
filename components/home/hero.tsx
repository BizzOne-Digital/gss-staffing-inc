import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { BriefcaseBusiness, Search, ShieldCheck, UserPlus } from "lucide-react";
import { images } from "@/config/images";
import { ctaLinks } from "@/config/navigation";

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

/** Art-directed LCP image: portrait crop on phones, landscape from 640px. Loaded eagerly with high priority. */
function HeroPicture() {
  const common = { alt: images.heroRecruitment.alt, fill: true, fetchPriority: "high" as const, loading: "eager" as const };
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: images.heroRecruitment.src, sizes: "(min-width: 1320px) 640px, (min-width: 1024px) 48vw, 576px" });
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({ ...common, src: images.heroMobile.src, sizes: "92vw" });

  return (
    <picture>
      <source media="(min-width: 640px)" srcSet={desktop} sizes="(min-width: 1320px) 640px, (min-width: 1024px) 48vw, 576px" />
      <source media="(max-width: 639px)" srcSet={mobile} sizes="92vw" />
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img {...rest} className="object-cover" />
    </picture>
  );
}

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900" aria-labelledby="hero-title">
      {/* Decorative background */}
      <div className="bg-grid absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
      <div className="absolute -top-40 -left-40 -z-10 size-[34rem] rounded-full bg-teal-600/20 blur-3xl" aria-hidden="true" />
      <div className="absolute inset-y-0 right-0 -z-10 hidden w-[52%] bg-navy-800 lg:block" aria-hidden="true" />

      <div className="container-site grid items-center gap-12 pt-12 pb-24 sm:pt-16 sm:pb-28 lg:min-h-[clamp(560px,78vh,760px)] lg:grid-cols-[1.02fr_1fr] lg:gap-10 lg:pt-16 lg:pb-28">
        {/* Copy */}
        <div className="relative z-10 max-w-2xl">
          <p className="eyebrow animate-fade-up text-teal-400" style={delay(0)}>HR &amp; Recruitment Agency</p>
          <h1 id="hero-title" className="h-display mt-6 text-white">
            <span className="block animate-fade-up" style={delay(80)}>Work That Fits.</span>
            <span className="block animate-fade-up bg-gradient-to-r from-teal-400 to-[#5ee6dc] bg-clip-text text-transparent" style={delay(180)}>
              People Who Stay.
            </span>
          </h1>
          <p className="lead mt-7 max-w-xl animate-fade-up text-white/80" style={delay(280)}>
            At GSS Staffing Inc, we place people thoughtfully — not just quickly. We take time to understand your skills, your availability, and the kind of workplace where you will settle in well, and we help employers find people who are a steady, long-term fit for their team.
          </p>
          <div className="mt-9 flex animate-fade-up flex-col gap-3 sm:flex-row sm:flex-wrap" style={delay(380)}>
            <Link href={ctaLinks.jobs} className="btn-light">
              <Search className="size-[18px]" aria-hidden="true" /> View Jobs
            </Link>
            <Link href={ctaLinks.register} className="btn-primary bg-teal-400 text-navy-900 hover:bg-white">
              <UserPlus className="size-[18px]" aria-hidden="true" /> Register With Us
            </Link>
            <Link href={ctaLinks.services} className="btn-outline-light">
              <BriefcaseBusiness className="size-[18px]" aria-hidden="true" /> For Employers
            </Link>
          </div>
          <ul className="mt-10 flex animate-fade-up flex-wrap gap-x-6 gap-y-3 text-sm text-white/70" style={delay(480)}>
            {["No cost to job seekers", "Paid through payroll", "Part-time and full-time"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-teal-400" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Imagery */}
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/4.2]">
            {/* Curved teal frame */}
            <div className="absolute -inset-3 rounded-[2.75rem] rounded-tl-[7rem] border-2 border-teal-400/50 sm:-inset-4" aria-hidden="true" />
            <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] rounded-tl-[6.5rem] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)]">
              <HeroPicture />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/40 via-transparent to-transparent" aria-hidden="true" />
            </div>

            {/* Overlapping warehouse image */}
            <div className="absolute z-10 -bottom-8 -left-3 w-[46%] sm:-left-8 lg:-bottom-10 lg:-left-14">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] rounded-br-[3.5rem] border-[5px] border-navy-900 shadow-lift ring-2 ring-teal-400">
                <Image src={images.heroWarehouse.src} alt={images.heroWarehouse.alt} fill sizes="(min-width: 1024px) 280px, 45vw" className="object-cover" />
              </div>
            </div>

            {/* Floating badge */}
            <div className="animate-float absolute top-10 -left-2 hidden rounded-2xl bg-white/95 px-4 py-3 shadow-lift backdrop-blur sm:block lg:-left-8">
              <p className="font-display text-sm font-bold text-navy-900">Considered matching</p>
              <p className="text-xs text-muted">Fit over speed, every placement</p>
            </div>

            {/* Geometric accent */}
            <svg className="absolute -top-10 -right-10 -z-10 size-40 text-teal-400/40" viewBox="0 0 100 100" aria-hidden="true">
              <pattern id="hero-dots" width="10" height="10" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.6" fill="currentColor" />
              </pattern>
              <rect width="100" height="100" fill="url(#hero-dots)" />
            </svg>
          </div>
        </div>
      </div>

      {/* Curved separator */}
      <svg className="absolute inset-x-0 -bottom-px block h-10 w-full text-surface sm:h-14" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 60 C 360 10, 1080 10, 1440 60 Z" fill="currentColor" />
      </svg>
    </section>
  );
}

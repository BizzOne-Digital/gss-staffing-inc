import Image from "next/image";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import type { SiteImage } from "@/config/images";

type Props = {
  title: string;
  subtitle?: string;
  description?: string;
  image: SiteImage;
  breadcrumb: { label: string; href: string };
  children?: React.ReactNode;
};

/** Inner page banner: image with navy overlay, breadcrumbs, title. */
export function PageHero({ title, subtitle, description, image, breadcrumb, children }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-900/85 to-navy-900/50" aria-hidden="true" />
      <div className="bg-grid absolute inset-0 -z-10 opacity-50" aria-hidden="true" />
      <svg className="absolute -right-24 -bottom-24 -z-10 h-[26rem] w-[26rem] text-teal-400/25" viewBox="0 0 200 200" fill="none" aria-hidden="true">
        <circle cx="100" cy="100" r="98" stroke="currentColor" strokeWidth="1" />
        <circle cx="100" cy="100" r="70" stroke="currentColor" strokeWidth="1" />
        <circle cx="100" cy="100" r="42" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="container-site py-16 sm:py-20 lg:py-28">
        <div className="max-w-3xl animate-fade-up">
          <Breadcrumbs items={[breadcrumb]} />
          <h1 className="mt-6 text-white" style={{ fontSize: "clamp(2.2rem, 1.5rem + 3vw, 3.75rem)", lineHeight: 1.08, fontWeight: 800 }}>
            {title}
          </h1>
          {subtitle && <p className="mt-4 font-display text-xl font-semibold text-teal-400 sm:text-2xl">{subtitle}</p>}
          {description && <p className="lead mt-5 max-w-2xl text-white/80">{description}</p>}
          {children}
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-teal-600 via-teal-400 to-transparent" aria-hidden="true" />
    </section>
  );
}

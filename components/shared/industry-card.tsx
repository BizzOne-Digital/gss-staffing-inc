import Image from "next/image";
import type { Industry } from "@/data/industries";
import { cn } from "@/lib/utils";

export function IndustryCard({ industry, compact = false, delay = 0 }: { industry: Industry; compact?: boolean; delay?: number }) {
  return (
    <article
      data-reveal
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-navy-900 shadow-soft ring-1 ring-navy-900/5 transition-shadow duration-500 hover:shadow-lift"
    >
      <div className={cn("relative overflow-hidden", compact ? "aspect-[16/10]" : "aspect-[4/3]")}>
        <Image
          src={industry.image}
          alt={industry.alt}
          fill
          sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/10 to-transparent" aria-hidden="true" />
      </div>
      <div className="relative flex flex-1 flex-col px-5 pt-1 pb-6">
        <span className="mb-3 h-1 w-10 rounded-full bg-teal-400 transition-[width] duration-500 group-hover:w-16" aria-hidden="true" />
        <h3 className="h-card text-white">{industry.name}</h3>
        {!compact && <p className="mt-2 text-sm leading-relaxed text-white/75">{industry.description}</p>}
      </div>
    </article>
  );
}

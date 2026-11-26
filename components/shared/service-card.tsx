import { BriefcaseBusiness, Cog, Target, UsersRound, Wallet } from "lucide-react";
import type { Service, ServiceIcon } from "@/data/services";
import { cn } from "@/lib/utils";

const icons: Record<ServiceIcon, typeof Cog> = {
  briefcase: BriefcaseBusiness,
  users: UsersRound,
  target: Target,
  wallet: Wallet,
  settings: Cog,
};

export function ServiceCard({ service, index, featured = false }: { service: Service; index: number; featured?: boolean }) {
  const Icon = icons[service.icon];
  return (
    <article
      id={service.id}
      data-reveal
      style={{ "--reveal-delay": `${(index % 3) * 90}ms` } as React.CSSProperties}
      className={cn(
        "group relative flex h-full scroll-mt-28 flex-col overflow-hidden rounded-2xl border p-7 transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1 sm:p-8",
        featured
          ? "border-navy-800 bg-navy-900 text-white shadow-lift"
          : "border-line bg-white shadow-soft hover:border-teal-600/40 hover:shadow-lift",
      )}
    >
      <span
        className={cn(
          "absolute top-6 right-7 font-display text-5xl font-extrabold tracking-tighter",
          featured ? "text-white/[0.07]" : "text-navy-900/[0.05]",
        )}
        aria-hidden="true"
      >
        0{index + 1}
      </span>
      <div
        className={cn(
          "icon-tile size-14 group-hover:-rotate-6",
          featured ? "bg-teal-400/15 text-teal-400 ring-teal-400/20" : "group-hover:bg-teal-600 group-hover:text-white",
        )}
      >
        <Icon className="size-7" strokeWidth={1.75} aria-hidden="true" />
      </div>
      <h3 className={cn("h-card mt-6", featured && "text-white")}>{service.title}</h3>
      <p className={cn("mt-1.5 text-sm font-semibold", featured ? "text-teal-400" : "text-teal-700")}>{service.summary}</p>
      <p className={cn("mt-4 text-[0.95rem] leading-relaxed", featured ? "text-white/75" : "text-muted")}>{service.description}</p>
      <span
        className={cn(
          "absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-teal-600 to-teal-400 transition-[width] duration-500 group-hover:w-full",
        )}
        aria-hidden="true"
      />
    </article>
  );
}

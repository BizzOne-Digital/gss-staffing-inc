import Image from "next/image";
import Link from "next/link";
import { Mail, Search, UserPlus } from "lucide-react";
import { images } from "@/config/images";
import { ctaLinks } from "@/config/navigation";

type Action = "jobs" | "register" | "contact";

const actionMap: Record<Action, { label: string; href: string; icon: typeof Mail; style: string }> = {
  jobs: { label: "View Jobs", href: ctaLinks.jobs, icon: Search, style: "btn-light" },
  register: { label: "Register With Us", href: ctaLinks.register, icon: UserPlus, style: "btn-primary" },
  contact: { label: "Contact Us", href: ctaLinks.contact, icon: Mail, style: "btn-outline-light" },
};

export function CtaBanner({
  title,
  description,
  actions = ["jobs", "register", "contact"],
}: {
  title: string;
  description: string;
  actions?: Action[];
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900" aria-labelledby="cta-title">
      <Image src={images.ctaBackground.src} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-navy-950/95 via-navy-900/90 to-teal-700/80" aria-hidden="true" />
      <div className="bg-grid absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
      <div className="animate-float absolute -top-20 -left-16 -z-10 size-72 rounded-full border border-teal-400/20" aria-hidden="true" />
      <div className="animate-float absolute -right-10 -bottom-24 -z-10 size-96 rounded-full border border-teal-400/15 [animation-delay:-4s]" aria-hidden="true" />

      <div className="container-site py-20 text-center sm:py-24">
        <div data-reveal className="mx-auto max-w-3xl">
          <h2 id="cta-title" className="h-section text-white">{title}</h2>
          <p className="lead mx-auto mt-5 max-w-2xl text-white/80">{description}</p>
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            {actions.map((key) => {
              const a = actionMap[key];
              const Icon = a.icon;
              return (
                <Link key={key} href={a.href} className={`${a.style} sm:min-w-48`}>
                  <Icon className="size-[18px]" aria-hidden="true" /> {a.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

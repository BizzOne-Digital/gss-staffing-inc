import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import { images } from "@/config/images";
import { ctaLinks } from "@/config/navigation";
import { employerHighlights } from "@/data/recruitment-process";

export function EmployerProcess() {
  return (
    <section className="section relative overflow-hidden" aria-labelledby="employer-title">
      <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div data-reveal className="relative order-2 lg:order-1">
          <div className="absolute -top-5 -left-5 h-2/3 w-2/3 rounded-[2rem] bg-teal-50" aria-hidden="true" />
          <div className="relative aspect-[14/11] overflow-hidden rounded-[2rem] rounded-br-[5rem] shadow-lift">
            <Image
              src={images.employerConsultation.src}
              alt={images.employerConsultation.alt}
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -right-2 -bottom-6 flex items-center gap-3 rounded-2xl bg-navy-900 px-5 py-4 text-white shadow-lift sm:-right-6">
            <div className="grid size-11 place-items-center rounded-xl bg-teal-400/15 text-teal-400">
              <Users className="size-6" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display font-bold">Fewer introductions</p>
              <p className="text-sm text-white/70">Better-fitting people</p>
            </div>
          </div>
        </div>

        <div data-reveal className="order-1 lg:order-2">
          <p className="eyebrow">How it works for employers</p>
          <h2 id="employer-title" className="h-section mt-4">The Right People. The Right Fit.</h2>
          <p className="lead mt-6 text-muted">
            Share the role, the skills it requires, and the working environment with us in as much detail as you can. The clearer the picture, the more carefully we can select. We review candidates against that picture, introduce only those who fit it well, and can also look after payroll and wider HR support where that is helpful.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {employerHighlights.map((h) => {
              const Icon = h.icon;
              return (
                <li key={h.title} className="group flex items-center gap-3 rounded-xl border border-line bg-white p-4 shadow-soft transition-colors hover:border-teal-600/40">
                  <span className="icon-tile size-10 group-hover:bg-teal-600 group-hover:text-white">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="text-[0.95rem] font-semibold text-navy-900">{h.title}</span>
                </li>
              );
            })}
          </ul>
          <Link href={ctaLinks.employer} className="btn-primary group/btn mt-9">
            Find the Right People
            <ArrowRight className="size-[18px] transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

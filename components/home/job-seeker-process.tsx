import Link from "next/link";
import { UserPlus } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { ctaLinks } from "@/config/navigation";
import { jobSeekerSteps } from "@/data/recruitment-process";

export function JobSeekerProcess() {
  return (
    <section className="section bg-white" aria-labelledby="process-title">
      <div className="container-site">
        <SectionHeading
          id="process-title"
          eyebrow="How it works for job seekers"
          title="Your Next Opportunity Starts Here"
          description="Four straightforward steps, with our team beside you the whole way."
        />

        <div data-reveal className="relative mt-16">
          {/* Horizontal connector (desktop) */}
          <div className="absolute top-8 right-[12.5%] left-[12.5%] hidden h-0.5 bg-line lg:block" aria-hidden="true">
            <div className="timeline-line h-full w-full bg-gradient-to-r from-teal-600 to-teal-400" />
          </div>
          {/* Vertical connector (mobile/tablet) */}
          <div className="absolute top-8 bottom-8 left-8 w-0.5 bg-line lg:hidden" aria-hidden="true">
            <div className="timeline-line-v h-full w-full bg-gradient-to-b from-teal-600 to-teal-400" />
          </div>

          <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
            {jobSeekerSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <li
                  key={step.step}
                  className="group relative flex gap-6 lg:flex-col lg:items-center lg:text-center"
                  style={{ transitionDelay: `${i * 120}ms` }}
                >
                  <div className="relative z-10 grid size-16 shrink-0 place-items-center rounded-2xl bg-navy-900 text-teal-400 shadow-lift ring-8 ring-white transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-3">
                    <Icon className="size-7" strokeWidth={1.75} aria-hidden="true" />
                    <span className="absolute -top-2.5 -right-2.5 grid size-7 place-items-center rounded-full bg-teal-600 font-display text-xs font-bold text-white ring-4 ring-white">
                      {i + 1}
                    </span>
                  </div>
                  <div className="pt-1 lg:pt-6">
                    <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-teal-600">Step {step.step}</p>
                    <h3 className="h-card mt-2">{step.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{step.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div data-reveal className="mt-14 text-center">
          <Link href={ctaLinks.register} className="btn-primary">
            <UserPlus className="size-[18px]" aria-hidden="true" /> Register With Us
          </Link>
        </div>
      </div>
    </section>
  );
}

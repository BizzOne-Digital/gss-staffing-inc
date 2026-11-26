import { Building2, BriefcaseBusiness, UserRoundSearch } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { IndustryCard } from "@/components/shared/industry-card";
import { industries } from "@/data/industries";

const audiences = [
  {
    title: "Job Seekers",
    text: "People seeking part-time or full-time work, including those registering with an agency for the first time.",
    icon: UserRoundSearch,
    style: "bg-white border-line text-ink",
    iconStyle: "bg-teal-50 text-teal-600",
  },
  {
    title: "Employers",
    text: "Employers who need temporary, contract, or permanent staff they can depend on.",
    icon: BriefcaseBusiness,
    style: "bg-navy-900 border-navy-800 text-white",
    iconStyle: "bg-teal-400/15 text-teal-400",
  },
  {
    title: "Businesses",
    text: "Businesses that would value help with payroll, a senior or specialist search, or ongoing HR guidance.",
    icon: Building2,
    style: "bg-gradient-to-br from-teal-600 to-teal-700 border-teal-700 text-white",
    iconStyle: "bg-white/15 text-white",
  },
];

export function IndustriesWeWorkIn() {
  return (
    <section className="section bg-white" aria-labelledby="about-industries-title">
      <div className="container-site">
        <SectionHeading
          id="about-industries-title"
          eyebrow="Our experience"
          title="Industries We Work In"
          description="Our experience covers warehouse operations, automotive work, manufacturing, logistics and transportation, office and clerical support, sanitation, assembly, and food production and packaging. Across all of them, the principle is the same: understand the work properly first, then match people to it with care."
        />
        <div className="mt-14 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry, i) => (
            <IndustryCard key={industry.slug} industry={industry} compact delay={(i % 4) * 70} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhoWeWorkWith() {
  return (
    <section className="section" aria-labelledby="who-title">
      <div className="container-site">
        <SectionHeading id="who-title" eyebrow="Who we help" title="Who We Work With" />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {audiences.map((a, i) => {
            const Icon = a.icon;
            const light = a.title !== "Job Seekers";
            return (
              <article
                key={a.title}
                data-reveal
                style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties}
                className={`group relative overflow-hidden rounded-2xl border p-8 shadow-soft transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lift ${a.style}`}
              >
                <svg className="absolute -top-10 -right-10 size-40 opacity-10" viewBox="0 0 100 100" fill="none" aria-hidden="true">
                  <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="2" />
                  <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="2" />
                </svg>
                <div className={`grid size-14 place-items-center rounded-xl ${a.iconStyle}`}>
                  <Icon className="size-7" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className={`h-card mt-6 ${light ? "text-white" : ""}`}>{a.title}</h3>
                <p className={`mt-3 leading-relaxed ${light ? "text-white/80" : "text-muted"}`}>{a.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

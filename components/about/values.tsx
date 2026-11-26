import { SectionHeading } from "@/components/shared/section-heading";
import { values } from "@/data/values";

export function Values() {
  return (
    <section className="section relative overflow-hidden bg-navy-900" aria-labelledby="values-title">
      <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="absolute -top-32 -right-32 size-[30rem] rounded-full bg-teal-600/20 blur-3xl" aria-hidden="true" />
      <div className="container-site relative">
        <SectionHeading id="values-title" tone="light" eyebrow="What guides us" title="Our Values" description="The principles behind every conversation, registration and placement." />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <article
                key={v.title}
                data-reveal
                style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as React.CSSProperties}
                className="group rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-[transform,background-color,border-color] duration-500 hover:-translate-y-1 hover:border-teal-400/40 hover:bg-white/[0.07]"
              >
                <div className="flex items-center justify-between">
                  <div className="grid size-14 place-items-center rounded-xl bg-teal-400/15 text-teal-400 ring-1 ring-teal-400/20 transition-transform duration-500 group-hover:-rotate-6">
                    <Icon className="size-7" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <span className="font-display text-4xl font-extrabold text-white/[0.08]" aria-hidden="true">0{i + 1}</span>
                </div>
                <h3 className="h-card mt-6 text-white">{v.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-white/70">{v.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

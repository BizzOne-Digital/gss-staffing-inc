import { SectionHeading } from "@/components/shared/section-heading";
import { whyChoose } from "@/data/values";

export function WhyChooseUs() {
  return (
    <section className="section relative" aria-labelledby="why-title">
      <div className="bg-dots pointer-events-none absolute inset-x-0 top-0 h-64 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <div className="container-site relative">
        <SectionHeading
          id="why-title"
          eyebrow="Why GSS Staffing Inc"
          title="Why Choose GSS Staffing Inc"
          description="A recruitment partner that takes the time to get the match right, for job seekers and employers alike."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {whyChoose.map((item, i) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                data-reveal
                style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as React.CSSProperties}
                className="card group relative overflow-hidden p-7 transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1 hover:border-teal-600/30 hover:shadow-lift"
              >
                <div className="absolute -top-12 -right-12 size-32 rounded-full bg-teal-50 transition-transform duration-500 group-hover:scale-125" aria-hidden="true" />
                <div className="icon-tile relative size-14 group-hover:bg-teal-600 group-hover:text-white">
                  <Icon className="size-7" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="h-card relative mt-6">{item.title}</h3>
                <p className="relative mt-3 text-[0.95rem] leading-relaxed text-muted">{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

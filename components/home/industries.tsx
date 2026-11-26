import { IndustryCard } from "@/components/shared/industry-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { industries } from "@/data/industries";

export function Industries() {
  return (
    <section className="section bg-white" aria-labelledby="industries-title">
      <div className="container-site">
        <SectionHeading
          id="industries-title"
          eyebrow="Industries"
          title="Industries We Serve"
          description="Connecting dependable people with opportunities across a wide range of industries."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {industries.map((industry, i) => (
            <IndustryCard key={industry.slug} industry={industry} delay={(i % 4) * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}

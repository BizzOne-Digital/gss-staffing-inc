import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { ServiceCard } from "@/components/shared/service-card";
import { ctaLinks } from "@/config/navigation";
import { services } from "@/data/services";

export function Services() {
  return (
    <section id="services" className="section relative scroll-mt-20 overflow-hidden bg-teal-50/60" aria-labelledby="services-title">
      <div className="bg-dots pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" aria-hidden="true" />
      <div className="container-site relative">
        <SectionHeading
          id="services-title"
          eyebrow="Our Services"
          title="Professional Staffing & HR Solutions"
          description="Thoughtfully connecting businesses with dependable people and practical workforce solutions."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} featured={i === 0} />
          ))}
          <div
            data-reveal
            className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-teal-600 to-teal-700 p-8 text-white shadow-lift"
          >
            <svg className="absolute -right-16 -bottom-16 size-64 text-white/10" viewBox="0 0 200 200" fill="none" aria-hidden="true">
              <circle cx="100" cy="100" r="96" stroke="currentColor" strokeWidth="2" />
              <circle cx="100" cy="100" r="64" stroke="currentColor" strokeWidth="2" />
            </svg>
            <div className="relative">
              <h3 className="h-card text-white">Planning staffing for your business?</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-white/85">
                Tell us about the role, the skills it requires, and your working environment. We will talk you through what happens next.
              </p>
            </div>
            <Link href={ctaLinks.employer} className="btn-light group/btn relative mt-8 self-start">
              <Mail className="size-[18px]" aria-hidden="true" /> Contact Us
              <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { ComingSoon } from "@/components/jobs/coming-soon";
import { CtaBanner } from "@/components/shared/cta-banner";
import { images } from "@/config/images";
import { siteConfig } from "@/config/site";
import { industries } from "@/data/industries";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "View Jobs",
  description:
    "Job openings from GSS Staffing Inc in Brampton will be listed here soon. Register now and our team will contact you when a role matches your skills and availability.",
  alternates: siteConfig.hasProductionUrl ? { canonical: "/jobs" } : undefined,
  openGraph: { title: "View Jobs | GSS Staffing Inc", url: "/jobs" },
};

export default function JobsPage() {
  return (
    <>
      <PageHero
        title="View Jobs"
        subtitle="Clear, accurate roles. Published with care."
        image={images.jobsHero}
        breadcrumb={{ label: "View Jobs", href: "/jobs" }}
      />
      <ComingSoon />

      <section className="section bg-white" aria-labelledby="jobs-industries-title">
        <div className="container-site">
          <SectionHeading
            id="jobs-industries-title"
            eyebrow="Where we place people"
            title="Industries We Support"
            description="Roles we help fill span these areas. Register now and tell us which suits you."
          />
          <ul data-reveal className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3">
            {industries.map((i) => (
              <li key={i.slug} className="rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-teal-600 hover:bg-teal-50 hover:text-teal-700">
                {i.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner
        title="Ready to Take the Next Step?"
        description="Register with GSS Staffing Inc today and our team will be in touch when a suitable role comes in."
        actions={["register", "contact"]}
      />
    </>
  );
}

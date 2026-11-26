import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageCircleQuestion } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { FaqAccordion } from "@/components/faq/faq-accordion";
import { JsonLd } from "@/components/shared/json-ld";
import { images } from "@/config/images";
import { ctaLinks } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { faqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about registering with GSS Staffing Inc in Brampton: cost, pay, documents to bring, registration time, and part-time work.",
  alternates: siteConfig.hasProductionUrl ? { canonical: "/faq" } : undefined,
  openGraph: { title: "Frequently Asked Questions | GSS Staffing Inc", url: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        title="Frequently Asked Questions"
        description="Below are the questions we hear most often from people thinking of registering with GSS Staffing Inc."
        image={images.faqHero}
        breadcrumb={{ label: "FAQ", href: "/faq" }}
      />

      <section className="section" aria-label="Questions and answers">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.6fr] lg:gap-16">
          <aside data-reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Good to know</p>
            <h2 className="h-section mt-4">Answers before you register</h2>
            <p className="mt-5 leading-relaxed text-muted">
              Registration is free, pay always goes through payroll, and the decision to accept a role is always yours.
            </p>
            <div className="mt-8 rounded-2xl bg-navy-900 p-7 text-white shadow-lift">
              <MessageCircleQuestion className="size-9 text-teal-400" aria-hidden="true" />
              <h3 className="h-card mt-4 text-white">Still Have Questions?</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-white/75">
                Our team is here to help you understand the registration and recruitment process.
              </p>
              <Link href={ctaLinks.contact} className="btn-primary mt-6 w-full bg-teal-400 text-navy-900 hover:bg-white">
                <Mail className="size-[18px]" aria-hidden="true" /> Contact Us
              </Link>
            </div>
          </aside>
          <div data-reveal>
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </>
  );
}

import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { ContactInformation } from "@/components/contact/contact-information";
import { RegistrationForm } from "@/components/contact/registration-form";
import { DocumentChecklist } from "@/components/contact/document-checklist";
import { LocationMap } from "@/components/contact/location-map";
import { images } from "@/config/images";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact GSS Staffing Inc in Brampton, Ontario. Register for work or tell us about the staff your business needs. Office at 18 Avondale Blvd, Brampton, ON.",
  alternates: siteConfig.hasProductionUrl ? { canonical: "/contact" } : undefined,
  openGraph: { title: "Contact GSS Staffing Inc", url: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact GSS Staffing Inc"
        description="Whether you are registering for work, asking about a particular role, or planning staffing for your business, we are glad to hear from you. Contact us using the details below and we will walk you through what happens next."
        image={images.contactHero}
        breadcrumb={{ label: "Contact Us", href: "/contact" }}
      />

      <section className="section" aria-labelledby="registration-title">
        <div className="container-site grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div data-reveal>
            <p className="eyebrow">Get in touch</p>
            <h2 className="h-section mt-4">We will walk you through what happens next</h2>
            <div className="mt-8">
              <ContactInformation />
            </div>
          </div>
          <div id="registration" className="scroll-mt-28">
            <div className="card relative overflow-hidden p-6 sm:p-9">
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-teal-600 to-teal-400" aria-hidden="true" />
              <h2 id="registration-title" className="sr-only">Registration and contact form</h2>
              <RegistrationForm />
            </div>
          </div>
        </div>
      </section>

      <DocumentChecklist />
      <LocationMap />
    </>
  );
}

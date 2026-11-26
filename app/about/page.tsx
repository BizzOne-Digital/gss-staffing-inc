import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBanner } from "@/components/shared/cta-banner";
import { Introduction } from "@/components/about/introduction";
import { Values } from "@/components/about/values";
import { IndustriesWeWorkIn, WhoWeWorkWith } from "@/components/about/who-we-work-with";
import { images } from "@/config/images";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about GSS Staffing Inc, an HR and recruitment agency in Brampton, Ontario that focuses on considered matching and placements that last for job seekers and employers.",
  alternates: siteConfig.hasProductionUrl ? { canonical: "/about" } : undefined,
  openGraph: { title: "About GSS Staffing Inc", url: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        subtitle="Thoughtful recruitment. Meaningful connections."
        image={images.aboutHero}
        breadcrumb={{ label: "About Us", href: "/about" }}
      />
      <Introduction />
      <Values />
      <IndustriesWeWorkIn />
      <WhoWeWorkWith />
      <CtaBanner
        title="Let's Find the Right Fit Together"
        description="If you would like to register, or talk through a role in more detail, please visit our Contact Us page."
        actions={["register", "contact"]}
      />
    </>
  );
}

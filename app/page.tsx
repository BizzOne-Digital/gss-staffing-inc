import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { Industries } from "@/components/home/industries";
import { Services } from "@/components/home/services";
import { JobSeekerProcess } from "@/components/home/job-seeker-process";
import { EmployerProcess } from "@/components/home/employer-process";
import { CtaBanner } from "@/components/shared/cta-banner";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: "GSS Staffing Inc | Staffing & Recruitment Agency in Brampton, ON" },
  description:
    "GSS Staffing Inc is a staffing and recruitment agency in Brampton, Ontario. Temporary and permanent staffing for warehouse, manufacturing, logistics, office and more. Free for job seekers.",
  alternates: siteConfig.hasProductionUrl ? { canonical: "/" } : undefined,
  openGraph: {
    title: "GSS Staffing Inc | Work That Fits. People Who Stay.",
    description: "Thoughtful staffing and recruitment in Brampton, Ontario for job seekers and employers.",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <Industries />
      <Services />
      <JobSeekerProcess />
      <EmployerProcess />
      <CtaBanner
        title="Ready to Take the Next Step?"
        description="Looking for work that suits you, or for people who will stay and contribute? Speak with GSS Staffing Inc."
      />
    </>
  );
}

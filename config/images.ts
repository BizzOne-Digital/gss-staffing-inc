/** Replace any file in /public/images with a custom asset of the same name and ratio. */
export type SiteImage = { src: string; width: number; height: number; alt: string };

const img = (name: string, width: number, height: number, alt: string): SiteImage => ({
  src: `/images/${name}.webp`,
  width,
  height,
  alt,
});

export const images = {
  heroRecruitment: img("hero-recruitment", 1920, 1200, "A GSS Staffing Inc recruitment consultant meeting with a candidate"),
  heroWarehouse: img("hero-warehouse", 1200, 900, "Smiling warehouse worker in a high-visibility vest in a distribution centre"),
  heroMobile: img("hero-mobile", 1080, 1350, "A GSS Staffing Inc recruitment consultant meeting with a candidate"),
  employerConsultation: img("employer-consultation", 1400, 1100, "GSS Staffing Inc team discussing workforce planning with employers"),
  aboutHero: img("about-hero", 1920, 700, ""),
  aboutTeam: img("about-team", 1400, 1100, "GSS Staffing Inc consultants meeting with job seekers and employers"),
  aboutRecruitment: img("about-recruitment", 1200, 900, "A recruitment consultant taking notes during a conversation with a candidate"),
  contactHero: img("contact-hero", 1920, 700, ""),
  contactOffice: img("contact-office", 1200, 900, "Smiling receptionist at a modern office front desk"),
  faqHero: img("faq-hero", 1920, 700, ""),
  jobsHero: img("jobs-hero", 1920, 700, ""),
  jobsComingSoon: img("jobs-coming-soon", 1200, 1000, "Smiling warehouse worker in a hard hat and safety vest"),
  ctaBackground: img("cta-background", 1920, 650, ""),
  og: { src: "/images/og-image.jpg", width: 1200, height: 630, alt: "GSS Staffing Inc. Work That Fits. People Who Stay." },
};

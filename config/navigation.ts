export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "View Jobs", href: "/jobs" },
] as const;

export const ctaLinks = {
  register: "/contact#registration",
  employer: "/contact?type=employer#registration",
  services: "/#services",
  jobs: "/jobs",
  contact: "/contact",
} as const;

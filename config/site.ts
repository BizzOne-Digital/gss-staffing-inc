/**
 * Central business configuration.
 * Phone and email stay empty until the client provides them. Every component
 * hides these details automatically while they are blank.
 */
export const siteConfig = {
  name: "GSS Staffing Inc",
  shortName: "GSS",
  tagline: "HR and Recruitment Agency",
  description:
    "GSS Staffing Inc is an HR and recruitment agency in Brampton, Ontario, providing temporary and contract staffing, permanent recruitment, executive search, payroll services and HR consulting.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  hasProductionUrl: Boolean(process.env.NEXT_PUBLIC_SITE_URL),
  contact: {
    phone: "", // e.g. "+1 905 000 0000". Leave empty to hide.
    email: "", // e.g. "info@example.com". Leave empty to hide.
  },
  address: {
    street: "18 Avondale Blvd",
    city: "Brampton",
    region: "ON",
    regionName: "Ontario",
    postalCode: "L6T 1H3",
    country: "Canada",
    countryCode: "CA",
  },
  /** Add only real profile URLs. Icons are hidden while this is empty. */
  social: [] as { label: string; href: string }[],
};

export const fullAddress = `${siteConfig.address.street}, ${siteConfig.address.city}, ${siteConfig.address.region} ${siteConfig.address.postalCode}, ${siteConfig.address.country}`;

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`;
export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`;

export const phoneHref = siteConfig.contact.phone
  ? `tel:${siteConfig.contact.phone.replace(/[^\d+]/g, "")}`
  : "";
export const emailHref = siteConfig.contact.email ? `mailto:${siteConfig.contact.email}` : "";

import Image from "next/image";
import { Clock3, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { images } from "@/config/images";
import { directionsUrl, emailHref, phoneHref, siteConfig } from "@/config/site";

export function ContactInformation() {
  const items = [
    {
      icon: MapPin,
      title: "Office address",
      body: (
        <>
          {siteConfig.address.street}
          <br />
          {siteConfig.address.city}, {siteConfig.address.region} {siteConfig.address.postalCode}, {siteConfig.address.country}
        </>
      ),
    },
    ...(siteConfig.contact.phone
      ? [{ icon: Phone, title: "Phone", body: <a href={phoneHref} className="hover:text-teal-700">{siteConfig.contact.phone}</a> }]
      : []),
    ...(siteConfig.contact.email
      ? [{ icon: Mail, title: "Email", body: <a href={emailHref} className="break-all hover:text-teal-700">{siteConfig.contact.email}</a> }]
      : []),
    { icon: Clock3, title: "Registering in person", body: "Please allow about an hour to complete registration." },
  ];

  return (
    <div className="space-y-5">
      <div className="relative hidden aspect-[4/3] overflow-hidden rounded-2xl shadow-soft sm:block lg:aspect-[16/10]">
        <Image src={images.contactOffice.src} alt={images.contactOffice.alt} fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 to-transparent" aria-hidden="true" />
        <p className="absolute bottom-5 left-5 font-display text-lg font-bold text-white">We are glad to hear from you.</p>
      </div>
      <address className="space-y-4 not-italic">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="card flex items-start gap-4 p-5">
              <span className="icon-tile">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display font-bold text-navy-900">{item.title}</p>
                <p className="mt-1 leading-relaxed text-muted">{item.body}</p>
              </div>
            </div>
          );
        })}
      </address>
      <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline w-full">
        <Navigation className="size-[18px]" aria-hidden="true" /> Get Directions
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </div>
  );
}

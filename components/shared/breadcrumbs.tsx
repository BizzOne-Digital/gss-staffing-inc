import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { JsonLd } from "@/components/shared/json-ld";
import { siteConfig } from "@/config/site";

export function Breadcrumbs({ items }: { items: { label: string; href: string }[] }) {
  const trail = [{ label: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
          {trail.map((item, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={item.href} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="size-4 text-white/40" aria-hidden="true" />}
                {last ? (
                  <span aria-current="page" className="font-medium text-teal-400">{item.label}</span>
                ) : (
                  <Link href={item.href} className="flex items-center gap-1.5 transition-colors hover:text-white">
                    {i === 0 && <Home className="size-4" aria-hidden="true" />}
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.label,
            item: `${siteConfig.url}${item.href === "/" ? "" : item.href}`,
          })),
        }}
      />
    </>
  );
}

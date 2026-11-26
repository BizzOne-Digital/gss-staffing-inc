import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  tone?: "dark" | "light";
  id?: string;
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, align = "center", tone = "dark", id, className }: Props) {
  const light = tone === "light";
  return (
    <div data-reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className={cn("eyebrow mb-4", align === "center" && "justify-center", light && "text-teal-400")}>{eyebrow}</p>}
      <h2 id={id} className={cn("h-section", light && "text-white")}>
        {title}
      </h2>
      <div className={cn("mt-5 flex items-center gap-1.5", align === "center" && "justify-center")} aria-hidden="true">
        <span className="h-1 w-10 rounded-full bg-teal-600" />
        <span className="h-1 w-2 rounded-full bg-teal-400" />
      </div>
      {description && <p className={cn("lead mt-5", light ? "text-white/75" : "text-muted")}>{description}</p>}
    </div>
  );
}

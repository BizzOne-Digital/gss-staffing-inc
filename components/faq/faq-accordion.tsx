"use client";

import { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

type Item = { q: string; a: string };

/** Accessible accordion (WAI-ARIA pattern): buttons with aria-expanded controlling labelled regions. */
export function FaqAccordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="space-y-4">
      {items.map((item, i) => {
        const isOpen = open === i;
        const buttonId = `${baseId}-btn-${i}`;
        const panelId = `${baseId}-panel-${i}`;
        return (
          <div
            key={item.q}
            className={cn(
              "overflow-hidden rounded-2xl border bg-white transition-[border-color,box-shadow] duration-300",
              isOpen ? "border-teal-600/40 shadow-lift" : "border-line shadow-soft hover:border-teal-600/30",
            )}
          >
            <h3 className="font-sans">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-7 sm:py-6"
              >
                <span
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-lg font-display text-sm font-bold transition-colors duration-300",
                    isOpen ? "bg-teal-600 text-white" : "bg-teal-50 text-teal-700",
                  )}
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 font-display text-base font-bold text-navy-900 sm:text-lg">{item.q}</span>
                <span
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-300",
                    isOpen ? "rotate-180 border-navy-900 bg-navy-900 text-white" : "border-line text-navy-900",
                  )}
                  aria-hidden="true"
                >
                  {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} className="accordion-panel" data-open={isOpen} inert={!isOpen}>
              <div>
                <p className="px-5 pb-6 pl-[4.25rem] leading-relaxed text-muted sm:px-7 sm:pl-[5rem]">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

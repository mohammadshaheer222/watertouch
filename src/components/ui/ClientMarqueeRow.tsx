import React from "react";
import { ArrowUpRight } from "lucide-react";
import type { ClientMarqueeLine } from "@/types/clients";

interface ClientMarqueeRowProps {
  line: ClientMarqueeLine;
}

const ROW_ACCENT_CLASSES: Record<string, string> = {
  "global-clients": "text-slate-900 dark:text-white",
  "regional-clients": "text-[#0E8397] dark:text-[#19F2FF]",
  "awards-and-milestones": "text-slate-500 dark:text-[#9CA3AF]",
};

/**
 * Reusable single continuous horizontal scrolling marquee row
 * supporting both clean Light Mode and Obsidian Dark Mode.
 */
export function ClientMarqueeRow({ line }: ClientMarqueeRowProps) {
  const trackClass =
    line.direction === "right" ? "marquee-track-right" : "marquee-track-left";

  const accentClass =
    ROW_ACCENT_CLASSES[line.id] ?? "text-slate-900 dark:text-white";

  const repeatedItems = [...line.items, ...line.items];

  return (
    <div className="marquee-row relative overflow-hidden py-0.5 select-none">
      <div className={`${trackClass} items-center gap-3 sm:gap-4`}>
        {repeatedItems.map((item, idx) => (
          <div key={`${item.id}-${idx}`} className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <span
              className={`font-rive-hero font-bold text-sm sm:text-base md:text-lg uppercase tracking-wide transition-transform duration-200 hover:scale-[1.03] ${accentClass}`}
            >
              {item.name}
            </span>

            {idx % 2 === 0 ? (
              <span
                className={`inline-flex items-center justify-center transition-transform duration-200 hover:rotate-12 ${accentClass}`}
                aria-hidden="true"
              >
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </span>
            ) : (
              <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full p-0.5 flex items-center justify-center bg-white shadow-sm dark:bg-white/10 dark:shadow-none">
                <span className="w-full h-full rounded-full bg-white flex items-center justify-center p-1 overflow-hidden">
                  <img
                    src={item.logoSrc}
                    alt={item.logoAlt}
                    decoding="async"
                    className="max-h-full max-w-full object-contain"
                  />
                </span>
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

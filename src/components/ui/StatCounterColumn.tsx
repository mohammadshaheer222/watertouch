import React from "react";
import type { HappyStatItem } from "@/types/stats";

interface StatCounterColumnProps {
  stat: HappyStatItem;
}

/**
 * Reusable metric column styled in rive.app's high-contrast white-on-obsidian palette.
 */
export function StatCounterColumn({ stat }: StatCounterColumnProps) {
  return (
    <div className="px-6 sm:px-10 py-6 flex flex-col items-center justify-center text-center">
      <span className="font-rive-hero text-4xl sm:text-5xl font-black bg-gradient-to-b from-[#0B1320] via-[#0E8397] to-[#1B9EB0] dark:from-white dark:via-white dark:to-[#49DCF8] bg-clip-text text-transparent leading-none">
        {stat.value}
      </span>
      <span className="mt-4 text-xs sm:text-sm font-medium uppercase tracking-[0.08em] text-slate-600 dark:text-white/65">
        {stat.label}
      </span>
    </div>
  );
}

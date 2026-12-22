import React from "react";
import type { WaterTouchProductCardItem } from "@/types/products";

interface MinimalProductCardProps {
  product: WaterTouchProductCardItem;
}

/**
 * Reusable product card supporting bright Light Mode and dark Obsidian cards
 * with a soft full-card radial glow and WaterTouch #1B9EB0 / #49DCF8 accents.
 */
export function MinimalProductCard({ product }: MinimalProductCardProps) {
  return (
    <article className="relative overflow-hidden bg-white shadow-[0_12px_30px_rgba(15,23,42,0.06)] hover:shadow-[0_16px_36px_-10px_rgba(27,158,176,0.22)] dark:bg-gradient-to-b dark:from-[#151518] dark:via-[#0E0E11] dark:to-[#0A0A0C] dark:shadow-[0_14px_34px_rgba(0,0,0,0.5)] dark:hover:shadow-[0_16px_38px_-10px_rgba(27,158,176,0.28)] px-6 py-7 flex flex-col items-center justify-between rounded-xl transition-all duration-300 hover:-translate-y-1">
      {/* Full-card radial studio shade so no top/bottom edge line appears */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_34%,rgba(27,158,176,0.12)_0%,rgba(27,158,176,0.04)_45%,transparent_75%)] dark:bg-[radial-gradient(ellipse_at_50%_34%,rgba(255,255,255,0.14)_0%,rgba(255,255,255,0.04)_45%,transparent_75%)]"
      />

      {/* Centered WaterTouch Product Image */}
      <a
        href={product.href}
        target="_blank"
        rel="noopener noreferrer"
        className="relative z-10 mb-6 flex flex-col items-center justify-center w-full focus:outline-none"
      >
        <div className="relative h-44 sm:h-48 w-full flex items-center justify-center p-2">
          <img
            src={product.imageSrc}
            alt={product.imageAlt}
            decoding="async"
            className="max-h-full max-w-[160px] object-contain"
          />
        </div>
      </a>

      {/* Two-Line Muted Uppercase Title */}
      <h3 className="relative z-10 text-center text-xs sm:text-[13px] font-medium uppercase tracking-[0.08em] text-slate-700 dark:text-white/75 leading-snug">
        <span className="block">{product.titleTop}</span>
        <span className="block">{product.titleBottom}</span>
      </h3>

      {/* Primary Accent Pill Badge */}
      <a
        href={product.href}
        target="_blank"
        rel="noopener noreferrer"
        className="relative z-10 mt-4 inline-flex items-center justify-center px-5 py-1.5 rounded-[4px] bg-[#1B9EB0]/10 hover:bg-[#1B9EB0] text-[#0E8397] hover:text-white dark:bg-[#1B9EB0]/15 dark:text-[#49DCF8] dark:hover:bg-[#1B9EB0] dark:hover:text-white text-xs font-semibold uppercase tracking-[0.08em] transition-colors"
      >
        {product.pillLabel}
      </a>
    </article>
  );
}

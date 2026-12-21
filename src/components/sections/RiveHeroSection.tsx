"use client";

import React, { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { HERO_SCENES, RIVE_HERO_CONTENT } from "@/data/hero";

/**
 * WaterTouch hero section modeled on https://rive.app/:
 * Supports both Dark Obsidian and Light Clean themes seamlessly.
 */
export function RiveHeroSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full bg-[#F8FBFD] text-[#0B1320] dark:bg-black dark:text-white overflow-hidden transition-colors duration-300"
    >
      {/* Top Full-Bleed WaterTouch Hero Media + Theme Scrim Overlay */}
      <div className="relative sm:absolute sm:top-0 sm:inset-x-0 h-[320px] sm:h-[82vh] sm:min-h-[580px] sm:max-h-[920px] z-0 overflow-hidden bg-slate-100 dark:bg-black">
        {HERO_SCENES.map((scene, idx) => (
          <img
            key={scene.id}
            src={scene.imageSrc}
            alt={scene.imageAlt}
            decoding="async"
            aria-hidden={idx !== activeIdx}
            className={`absolute inset-0 w-full h-full object-cover ${scene.positionClass} transition-opacity duration-700 ${
              idx === activeIdx ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
          />
        ))}

        {/* Light Mode Scrim melting smoothly into #F8FBFD */}
        <div
          aria-hidden="true"
          className="dark:hidden absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(248,251,253,0.14) 0%, rgba(248,251,253,0.03) 34%, rgba(248,251,253,0.78) 78%, #F8FBFD 100%)",
          }}
        />

        {/* Dark Mode Scrim melting smoothly into #000000 */}
        <div
          aria-hidden="true"
          className="hidden dark:block absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.04) 24%, rgba(0,0,0,0.08) 54%, rgba(0,0,0,0.78) 82%, #000000 100%)",
          }}
        />
      </div>

      {/* Desktop Spacer revealing top showcase photo above the rule & headline */}
      <div className="hidden sm:block sm:h-[52vh] sm:min-h-[440px] max-h-[600px] pointer-events-none" />

      {/* Foreground Hero Content aligned to shared max-w-6xl */}
      <Container className="relative z-10 pt-4 sm:pt-0 pb-14 sm:pb-20">
        <div className="max-w-xl">
          <div className="w-full h-[2px] bg-gradient-to-r from-[#1B9EB0] via-[#49DCF8] to-slate-300 dark:to-white/25" />

          <div className="pt-6 sm:pt-7 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0E8397] dark:text-[#49DCF8]">
              {RIVE_HERO_CONTENT.eyebrow}
            </p>

            <h1 className="font-rive-hero text-3xl sm:text-4xl md:text-[46px] font-black uppercase tracking-[-0.03em] leading-[1.06] text-[#0B1320] dark:text-white">
              {RIVE_HERO_CONTENT.title}
            </h1>

            <p className="text-sm sm:text-base text-slate-700 dark:text-white/80 leading-relaxed">
              {RIVE_HERO_CONTENT.description}
            </p>

            <div className="pt-2 flex flex-col items-start gap-4">
              <a
                href={RIVE_HERO_CONTENT.primaryCtaHref}
                className="inline-flex items-center justify-center rounded-[4px] bg-[#1B9EB0] text-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] hover:bg-[#49DCF8] hover:text-black shadow-[0_0_24px_-6px_rgba(27,158,176,0.55)] transition-colors"
              >
                {RIVE_HERO_CONTENT.primaryCtaLabel}
              </a>

              <p className="text-sm text-slate-600 dark:text-white/70">
                {RIVE_HERO_CONTENT.secondaryPrompt}{" "}
                <a
                  href={RIVE_HERO_CONTENT.secondaryCtaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0E8397] dark:text-[#49DCF8] underline underline-offset-4 decoration-[#1B9EB0]/60 hover:text-[#0B1320] dark:hover:text-white hover:decoration-current transition-colors"
                >
                  {RIVE_HERO_CONTENT.secondaryCtaLabel}
                </a>
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

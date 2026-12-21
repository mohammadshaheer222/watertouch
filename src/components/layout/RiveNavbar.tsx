"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ThemeToggleButton } from "@/components/ui/ThemeToggleButton";
import { WATERTOUCH_FOOTER } from "@/data/footer";
import { HERO_NAV_LINKS, RIVE_HERO_CONTENT } from "@/data/hero";

function BrandLogo({ className }: { className: string }) {
  return (
    <>
      <img
        src={RIVE_HERO_CONTENT.logoSrc}
        alt="WaterTouch"
        className={`dark:hidden ${className}`}
      />
      <img
        src={RIVE_HERO_CONTENT.darkLogoSrc}
        alt="WaterTouch"
        className={`hidden dark:block ${className}`}
      />
    </>
  );
}

/**
 * Top minimal navigation bar modeled on rive.app:
 * Supports both Dark Obsidian and Bright WaterTouch Light themes,
 * with a full-screen centered mobile navigation overlay.
 */
export function RiveNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
          scrolled
            ? "bg-white/95 dark:bg-black/90"
            : "bg-white/85 dark:bg-transparent dark:bg-gradient-to-b dark:from-black/80 dark:to-transparent"
        }`}
      >
        <Container innerClassName="h-16 flex items-center justify-between gap-4 sm:gap-6">
          <div className="flex items-center gap-8">
            <a
              href="#hero"
              className="inline-flex items-center bg-transparent shrink-0"
            >
              <BrandLogo className="h-8 sm:h-9 w-auto object-contain" />
            </a>

            <nav aria-label="Main" className="hidden md:flex items-center gap-7">
              {HERO_NAV_LINKS.map((link) => {
                const isExternal = link.href.startsWith("http");
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="text-xs font-medium uppercase tracking-[0.08em] text-slate-700 hover:text-[#1B9EB0] dark:text-white/80 dark:hover:text-[#49DCF8] transition-colors whitespace-nowrap"
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <ThemeToggleButton />

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-[4px] bg-slate-100/90 text-slate-800 hover:text-[#1B9EB0] dark:bg-white/10 dark:text-white dark:hover:text-[#49DCF8] transition-colors"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </Container>
      </header>

      {/* Full-Screen Centered Mobile Navigation Overlay */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 md:hidden flex flex-col bg-white/95 text-slate-900 dark:bg-black/95 dark:text-white backdrop-blur-xl transition-all duration-300 ease-out ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="h-16 px-5 sm:px-8 flex items-center justify-between shrink-0">
          <a
            href="#hero"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center bg-transparent shrink-0"
          >
            <BrandLogo className="h-8 w-auto object-contain" />
          </a>

          <div className="flex items-center gap-2.5">
            <ThemeToggleButton />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-9 h-9 rounded-[4px] bg-slate-100/90 text-slate-800 hover:text-[#1B9EB0] dark:bg-white/10 dark:text-white dark:hover:text-[#49DCF8] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <nav
          aria-label="Mobile navigation links"
          className={`flex-1 flex flex-col items-center justify-center text-center px-6 gap-5 transition-transform duration-300 ease-out ${
            mobileOpen ? "translate-y-0" : "translate-y-4"
          }`}
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0E8397] dark:text-[#49DCF8]">
            WaterTouch UAE
          </span>

          <div className="flex flex-col items-center gap-4">
            {HERO_NAV_LINKS.map((link) => {
              const isExternal = link.href.startsWith("http");
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className="font-rive-hero text-2xl font-bold uppercase tracking-[0.04em] text-slate-900 hover:text-[#1B9EB0] dark:text-white dark:hover:text-[#49DCF8] transition-colors py-1"
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </nav>

        <div className="pb-8 pt-4 px-6 text-center space-y-1 text-xs text-slate-600 dark:text-white/60 shrink-0">
          <p>
            <a
              href={WATERTOUCH_FOOTER.phoneHref}
              className="hover:text-[#1B9EB0] dark:hover:text-[#49DCF8] transition-colors"
            >
              {WATERTOUCH_FOOTER.phoneDisplay}
            </a>
          </p>
          <p>
            <a
              href={`mailto:${WATERTOUCH_FOOTER.email}`}
              className="hover:text-[#1B9EB0] dark:hover:text-[#49DCF8] transition-colors"
            >
              {WATERTOUCH_FOOTER.email}
            </a>
          </p>
        </div>
      </div>
    </>
  );
}

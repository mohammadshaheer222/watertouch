import React from "react";
import { Container } from "@/components/ui/Container";
import { WATERTOUCH_FOOTER } from "@/data/footer";

/**
 * Dual-theme footer (#E8F1F6 in Light Mode, #0B0B0C Obsidian in Dark Mode)
 * with WaterTouch's exact 3-column details and full-width WATERTOUCH wordmark.
 */
export function FooterSection() {
  return (
    <footer
      id="footer"
      className="bg-[#E8F1F6] text-slate-900 dark:bg-[#0B0B0C] dark:text-white pt-14 pb-6 overflow-hidden transition-colors duration-300"
    >
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 sm:pb-20 text-xs sm:text-[13px]">
          {/* Column 1: Contact Us & Copyright */}
          <div className="md:col-span-5 space-y-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0E8397] dark:text-[#49DCF8]/85">
              {WATERTOUCH_FOOTER.contactHeading}
            </p>

            <p className="text-slate-700 dark:text-white/85 leading-relaxed max-w-sm">
              {WATERTOUCH_FOOTER.address}
            </p>

            <div className="space-y-1 text-slate-700 dark:text-white/85">
              <p>
                <a
                  href={`mailto:${WATERTOUCH_FOOTER.email}`}
                  className="underline underline-offset-4 decoration-slate-400 hover:text-[#1B9EB0] hover:decoration-[#1B9EB0] dark:decoration-white/35 dark:hover:text-[#49DCF8] dark:hover:decoration-[#49DCF8] transition-colors"
                >
                  {WATERTOUCH_FOOTER.email}
                </a>
              </p>
              <p>
                <a
                  href={WATERTOUCH_FOOTER.phoneHref}
                  className="underline underline-offset-4 decoration-slate-400 hover:text-[#1B9EB0] hover:decoration-[#1B9EB0] dark:decoration-white/35 dark:hover:text-[#49DCF8] dark:hover:decoration-[#49DCF8] transition-colors"
                >
                  {WATERTOUCH_FOOTER.phoneDisplay}
                </a>
              </p>
            </div>

            <p className="pt-2 text-[11px] text-slate-500 dark:text-white/50">
              {WATERTOUCH_FOOTER.copyright}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0E8397] dark:text-[#49DCF8]/85">
              {WATERTOUCH_FOOTER.quickLinksHeading}
            </p>

            <ul className="space-y-1.5">
              {WATERTOUCH_FOOTER.quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="underline underline-offset-4 decoration-slate-400 hover:decoration-[#1B9EB0] text-slate-700 hover:text-[#1B9EB0] dark:decoration-white/35 dark:hover:decoration-[#49DCF8] dark:text-white/85 dark:hover:text-[#49DCF8] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Social Links */}
          <div className="md:col-span-3 md:justify-self-end space-y-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0E8397] dark:text-[#49DCF8]/85">
              {WATERTOUCH_FOOTER.socialHeading}
            </p>

            <ul className="space-y-1.5">
              {WATERTOUCH_FOOTER.socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="underline underline-offset-4 decoration-slate-400 hover:decoration-[#1B9EB0] text-slate-700 hover:text-[#1B9EB0] dark:decoration-white/35 dark:hover:decoration-[#49DCF8] dark:text-white/85 dark:hover:text-[#49DCF8] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Massive Edge-to-Edge Wordmark */}
        <div className="pt-2 select-none text-[#0B1320] dark:text-white" aria-hidden="true">
          <svg
            viewBox="0 0 1200 185"
            className="w-full h-auto block"
            preserveAspectRatio="xMidYMid meet"
          >
            <text
              x="600"
              y="162"
              textAnchor="middle"
              textLength="1185"
              lengthAdjust="spacingAndGlyphs"
              fill="currentColor"
              opacity="0.92"
              style={{
                fontFamily: "var(--font-orbitron), sans-serif",
                fontSize: "160px",
                fontWeight: 900,
                letterSpacing: "-0.03em",
              }}
            >
              WATERTOUCH
            </text>
          </svg>
        </div>
      </Container>
    </footer>
  );
}

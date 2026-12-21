import React from "react";
import { CLIENT_MARQUEE_LINES } from "@/data/clients";
import { ClientMarqueeRow } from "@/components/ui/ClientMarqueeRow";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";

/**
 * WaterTouch "OUR CLIENTS" 3-line automatic horizontal scrolling marquee section
 * aligned to the shared Container max-w-6xl width and consistent mb-10 title spacing.
 */
export function OurClientsMarqueeSection() {
  return (
    <section id="our-clients" className="relative">
      <Container>
        <div className="mb-10">
          <SectionTitle
            lines={["TRUSTED BY", "OUR CLIENTS"]}
            as="h2"
            size="lg"
            showDoodles
          />
        </div>

        {/* 3 Horizontal Automatic Scrolling Marquee Lines */}
        <div className="space-y-1 sm:space-y-1.5 overflow-hidden">
          {CLIENT_MARQUEE_LINES.map((line) => (
            <ClientMarqueeRow key={line.id} line={line} />
          ))}
        </div>
      </Container>
    </section>
  );
}

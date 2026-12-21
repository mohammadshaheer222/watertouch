import React from "react";
import { HAPPY_CUSTOMER_EYEBROW, WATERTOUCH_HAPPY_STATS } from "@/data/stats";
import { Container } from "@/components/ui/Container";
import { StatCounterColumn } from "@/components/ui/StatCounterColumn";

/**
 * 3-column WaterTouch Happy Customers stats strip aligned to the shared max-w-6xl Container.
 */
export function HappyCustomersSection() {
  return (
    <section id="happy-customers" aria-label={HAPPY_CUSTOMER_EYEBROW}>
      <Container>
        <div className="overflow-hidden grid grid-cols-1 md:grid-cols-3 bg-white shadow-[0_12px_30px_rgba(15,23,42,0.06)] dark:bg-[#0A0A0C] dark:bg-gradient-to-b dark:from-[#151518] dark:to-[#0A0A0C] dark:shadow-none rounded-xl py-4 transition-colors duration-300">
          {WATERTOUCH_HAPPY_STATS.map((stat) => (
            <StatCounterColumn key={stat.id} stat={stat} />
          ))}
        </div>
      </Container>
    </section>
  );
}

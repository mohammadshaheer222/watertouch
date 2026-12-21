"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { StickyShowcaseCard } from "@/components/ui/StickyShowcaseCard";
import {
  STICKY_SHOWCASE_HEADER,
  STICKY_SHOWCASE_ITEMS,
} from "@/data/stickyShowcase";

function StickyIntroDetails({ compact = false }: { compact?: boolean }) {
  return (
    <>
      <p
        className={`leading-relaxed text-slate-600 dark:text-[#a8a9aa] ${
          compact ? "text-sm" : "text-sm sm:text-base max-w-md"
        }`}
      >
        {STICKY_SHOWCASE_HEADER.description}
      </p>

      <ul
        className={
          compact
            ? "grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm text-slate-700 dark:text-neutral-300"
            : "space-y-1.5 text-sm text-slate-700 dark:text-neutral-300"
        }
      >
        {STICKY_SHOWCASE_HEADER.specs.map((spec) => (
          <li key={spec} className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1B9EB0] dark:bg-cyan-400 shrink-0" />
            <span>{spec}</span>
          </li>
        ))}
      </ul>

      <div className="pt-1 flex flex-wrap items-center gap-3">
        <Link
          href="#products"
          className="inline-flex items-center justify-center rounded-md bg-[#1B9EB0] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#49DCF8] hover:text-black"
        >
          Our Products
        </Link>
        <Link
          href="#footer"
          className="inline-flex items-center justify-center rounded-md bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-800 transition-colors hover:text-[#1B9EB0] dark:bg-[#151518] dark:text-white dark:hover:bg-[#1e1e24]"
        >
          Contact Us
        </Link>
      </div>
    </>
  );
}

interface StepPillsProps {
  activeIndex: number;
  onSelect: (index: number) => void;
}

function StepPills({ activeIndex, onSelect }: StepPillsProps) {
  return (
    <div
      className="flex items-center gap-1.5"
      role="tablist"
      aria-label="Feature steps"
    >
      {STICKY_SHOWCASE_ITEMS.map((item, idx) => {
        const active = idx === activeIndex;
        return (
          <button
            key={item.number}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(idx)}
            className={`font-rive-hero h-6 rounded-full text-[10px] font-bold tracking-wider transition-all duration-200 ease-out flex items-center justify-center ${
              active
                ? "w-10 bg-[#1B9EB0] text-white dark:bg-cyan-400 dark:text-black"
                : "w-7 bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-white/10 dark:text-white/70 dark:hover:bg-white/20"
            }`}
          >
            {item.number}
          </button>
        );
      })}
    </div>
  );
}

export function WaterTouchStickySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const deckRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const elements = cardRefs.current.filter(
      (el): el is HTMLDivElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const idx = Number(visible[0].target.getAttribute("data-step-index"));
          if (!Number.isNaN(idx)) {
            setActiveIndex(idx);
          }
        }
      },
      {
        rootMargin: "-18% 0px -55% 0px",
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSelectStep = (idx: number) => {
    setActiveIndex(idx);
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
    let targetTop = 0;
    const deck = deckRef.current;

    if (deck && window.innerWidth < 1024) {
      const deckTop = deck.getBoundingClientRect().top + window.scrollY;
      const stepOffset =
        (deck.scrollHeight / STICKY_SHOWCASE_ITEMS.length) * idx;
      targetTop = Math.min(Math.max(deckTop + stepOffset - 76, 0), maxScroll);
    } else {
      const target = cardRefs.current[idx];
      if (!target) return;
      targetTop = Math.min(
        Math.max(target.getBoundingClientRect().top + window.scrollY - 96, 0),
        maxScroll
      );
    }

    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const currentItem =
    STICKY_SHOWCASE_ITEMS[activeIndex] ?? STICKY_SHOWCASE_ITEMS[0];

  return (
    <section
      id="technology"
      aria-labelledby="watertouch-sticky-heading"
      className="w-full"
    >
      <Container>
        {/* Mobile Intro Header & Details: scrolls naturally before stacked card deck */}
        <div className="lg:hidden mb-8 flex flex-col gap-4">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0E8397] dark:text-[#49DCF8]">
            {STICKY_SHOWCASE_HEADER.eyebrow}
          </span>
          <SectionTitle
            lines={STICKY_SHOWCASE_HEADER.titleLines}
            as="h2"
            align="left"
            size="md"
          />
          <StickyIntroDetails compact />
        </div>

        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-16">
          {/* Desktop Sticky Left Column */}
          <div className="hidden lg:flex w-full lg:w-[42%] lg:sticky lg:top-24 flex-col gap-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0E8397] dark:text-cyan-400">
              {STICKY_SHOWCASE_HEADER.eyebrow}
            </span>

            <div id="watertouch-sticky-heading">
              <SectionTitle
                lines={STICKY_SHOWCASE_HEADER.titleLines}
                as="h2"
                align="left"
                size="md"
              />
            </div>

            <StickyIntroDetails />

            <div className="pt-2 flex items-center justify-between gap-4">
              <StepPills
                activeIndex={activeIndex}
                onSelect={handleSelectStep}
              />
              <span className="text-xs text-slate-500 dark:text-neutral-400 truncate">
                {currentItem.title}
              </span>
            </div>
          </div>

          {/* Card Stack (Compact Sticky Deck on Mobile, Scrolling Cards on Desktop) */}
          <div
            ref={deckRef}
            className="w-full lg:w-[58%] flex flex-col gap-6 sm:gap-10 lg:gap-20 pb-6 lg:pb-0"
          >
            {STICKY_SHOWCASE_ITEMS.map((item, idx) => (
              <div
                key={item.number}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                data-step-index={idx}
                style={{
                  ["--mobile-card-top" as string]: `${76 + idx * 10}px`,
                  zIndex: 11 + idx,
                }}
                className="sticky [top:var(--mobile-card-top)] lg:static lg:top-auto lg:z-auto scroll-mt-20"
              >
                <StickyShowcaseCard
                  item={item}
                  isActive={idx === activeIndex}
                  isPast={idx < activeIndex}
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

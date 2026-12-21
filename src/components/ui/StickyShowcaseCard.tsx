import Image from "next/image";
import Link from "next/link";
import type { StickyShowcaseItem } from "@/types/stickyShowcase";

interface StickyShowcaseCardProps {
  item: StickyShowcaseItem;
  isActive?: boolean;
  isPast?: boolean;
}

export function StickyShowcaseCard({
  item,
  isActive = true,
  isPast = false,
}: StickyShowcaseCardProps) {
  return (
    <article
      className={`overflow-hidden rounded-2xl p-4 sm:p-6 flex flex-col gap-3 sm:gap-5 origin-top bg-white shadow-lg dark:bg-[#0C0D12] dark:shadow-[0_-8px_20px_rgba(0,0,0,0.65)] transition-[transform,opacity] duration-200 ease-out lg:overflow-visible lg:rounded-none lg:bg-transparent lg:dark:bg-transparent lg:p-0 lg:shadow-none lg:dark:shadow-none ${
        isActive
          ? "scale-100 opacity-100"
          : isPast
            ? "scale-[0.97] opacity-85 lg:scale-100 lg:opacity-80"
            : "scale-100 opacity-100 lg:opacity-85"
      }`}
    >
      <div className="flex flex-col gap-1.5 sm:gap-2">
        <div className="flex items-center gap-3">
          <span className="font-rive-hero text-xs font-bold tracking-[0.2em] text-[#0E8397] dark:text-cyan-400 uppercase">
            {item.number}
          </span>
          <span
            aria-hidden="true"
            className={`h-0.5 rounded-full transition-all duration-200 ease-out ${
              isActive
                ? "w-12 bg-[#1B9EB0] dark:bg-cyan-400"
                : "w-5 bg-slate-300 dark:bg-white/25"
            }`}
          />
        </div>
        <h3 className="font-rive-hero text-base sm:text-2xl font-bold uppercase tracking-tight text-[#0B1320] dark:text-white">
          {item.title}
        </h3>
        <p className="text-xs sm:text-base leading-relaxed text-slate-600 dark:text-[#a8a9aa] max-w-2xl">
          {item.description}
        </p>
      </div>

      <div className="relative w-full h-40 sm:h-auto sm:aspect-video overflow-hidden rounded-xl bg-slate-100 dark:bg-[#060709]">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          className="object-cover object-center"
          sizes="(max-width: 1024px) 100vw, 58vw"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"
        />
        <div className="pointer-events-none absolute bottom-2 left-2 flex items-center gap-1.5 rounded-full bg-black/75 px-2.5 py-0.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#49DCF8]" />
          <span className="font-rive-hero text-[10px] font-bold tracking-[0.16em] text-white uppercase">
            {item.number}
          </span>
        </div>
      </div>

      <ul className="flex flex-wrap gap-1.5 sm:gap-2">
        {item.highlights.map((tag) => (
          <li
            key={tag}
            className={`rounded-full px-2.5 sm:px-3 py-0.5 sm:py-1 text-[11px] sm:text-xs font-medium ${
              isActive
                ? "bg-[#1B9EB0]/10 text-[#0B1320] dark:bg-[#12161E] dark:text-neutral-200"
                : "bg-slate-100 text-slate-700 dark:bg-[#0F0F12] dark:text-neutral-200"
            }`}
          >
            {tag}
          </li>
        ))}
      </ul>

      {item.link && (
        <div>
          <Link
            href={item.link.href}
            target={item.link.external ? "_blank" : undefined}
            rel={item.link.external ? "noopener noreferrer" : undefined}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0E8397] hover:text-[#1B9EB0] dark:text-white/90 dark:hover:text-cyan-400 transition-colors"
          >
            <span>{item.link.label}</span>
            <span aria-hidden="true">-&gt;</span>
          </Link>
        </div>
      )}
    </article>
  );
}

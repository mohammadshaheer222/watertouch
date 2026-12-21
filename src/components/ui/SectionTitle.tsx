import React from "react";

type HeadingTag = "h1" | "h2" | "h3";
type TitleAlign = "left" | "center" | "right";
type TitleSize = "md" | "lg" | "xl";

interface SectionTitleProps {
  lines: string[];
  as?: HeadingTag;
  align?: TitleAlign;
  size?: TitleSize;
  textColor?: string;
  showDoodles?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<TitleSize, string> = {
  md: "text-2xl sm:text-3xl md:text-4xl",
  lg: "text-3xl sm:text-4xl md:text-[42px]",
  xl: "text-4xl sm:text-5xl md:text-6xl",
};

const ALIGN_CLASSES: Record<TitleAlign, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

/**
 * Reusable Orbitron uppercase section title supporting both Light and Dark themes.
 */
export function SectionTitle({
  lines,
  as: Tag = "h2",
  align = "left",
  size = "lg",
  textColor,
  showDoodles = false,
  className = "",
}: SectionTitleProps) {
  return (
    <div className={`relative ${ALIGN_CLASSES[align]} ${className}`}>
      {showDoodles ? (
        <div
          className="w-16 h-[2px] bg-[#1B9EB0] dark:bg-white/40 mb-5"
          aria-hidden="true"
        />
      ) : null}

      <Tag
        className={`font-rive-hero font-black uppercase tracking-[-0.03em] leading-[1.06] text-[#0B1320] dark:text-white ${SIZE_CLASSES[size]}`}
        style={textColor ? { color: textColor } : undefined}
      >
        {lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </Tag>
    </div>
  );
}

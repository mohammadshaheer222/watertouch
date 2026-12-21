import type { HeroNavLink, HeroSceneItem } from "@/types/hero";

export const HERO_NAV_LINKS: HeroNavLink[] = [
  { label: "Products", href: "#products" },
  { label: "Technology", href: "#technology" },
  { label: "Stats", href: "#happy-customers" },
  { label: "Clients", href: "#our-clients" },
  { label: "About Us", href: "https://watertouch.ae/about-us/" },
  { label: "Contact", href: "https://watertouch.ae/contact-us/" },
];

export const RIVE_HERO_CONTENT = {
  logoSrc: "/images/logo.png",
  darkLogoSrc: "/images/logo-dark.png",
  eyebrow: "The Only Tap You’ll Ever Need",
  title: "All Your Water Moods. One Tap.",
  description:
    "BCS-Tap Classic brings it — instantly. No kettle. No fridge jug. No soda stream. Just one tap. All the flavors of life. Purely delivered.",
  primaryCtaLabel: "Explore Products",
  primaryCtaHref: "#products",
  secondaryPrompt: "Instant boiling water for Tea/Coffee/Cooking —",
  secondaryCtaLabel: "Contact WaterTouch UAE",
  secondaryCtaHref: "https://watertouch.ae/contact-us/",
};

export const HERO_SCENES: HeroSceneItem[] = [
  {
    id: "medical-grade-steel",
    tag: "01 / MEDICAL GRADE STAINLESS STEEL",
    headline:
      "Using the world's first brand — Swiss made Neoperl. Instant boiling, chilled & sparkling water.",
    imageSrc: "/images/hero-slide-2.png",
    imageAlt: "WaterTouch medical grade stainless steel tap with tea and sparkling water",
    ctaHref: "https://watertouch.ae/bc-tap-classic/",
    positionClass: "object-[18%_42%] sm:object-[center_45%]",
  },
  {
    id: "pure-drinking-water",
    tag: "02 / PURE DRINKING WATER",
    headline:
      "Pure drinking water for residential, commercial, and industrial use — purely delivered.",
    imageSrc: "/images/hero-slide-4.png",
    imageAlt: "WaterTouch tap with pure water splash replacing plastic bottles",
    ctaHref: "https://watertouch.ae/bc-tap-crown/",
    positionClass: "object-[72%_42%] sm:object-[center_45%]",
  },
  {
    id: "touch-sensitive-ip67",
    tag: "03 / TOUCH SENSITIVE FAUCET FEATURES",
    headline:
      "IP67 waterproof, dust proof protection with patented light-sensing technology for energy efficiency.",
    imageSrc: "/images/hero-tap-3.png",
    imageAlt: "WaterTouch IP67 touch sensitive chrome faucet",
    ctaHref: "https://watertouch.ae/mega-tap-touch/",
    positionClass: "object-[18%_42%] sm:object-[center_45%]",
  },
  {
    id: "instant-boiling-kitchen",
    tag: "04 / THE ONLY TAP YOU’LL EVER NEED",
    headline:
      "BCS-Tap Classic brings it — instantly. Instant boiling water for Tea, Coffee, and Cooking.",
    imageSrc: "/images/hero-main.png",
    imageAlt: "WaterTouch smart tap in modern kitchen",
    ctaHref: "https://watertouch.ae/bc-tap-classic/",
    positionClass: "object-[26%_45%] sm:object-[center_45%]",
  },
];

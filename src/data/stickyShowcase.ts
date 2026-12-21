import type { StickyShowcaseItem } from "@/types/stickyShowcase";

export const STICKY_SHOWCASE_HEADER = {
  eyebrow: "A Revolution In Water",
  titleLines: ["The Smartest Way", "to Drink, Cook", "& Live Better."],
  description:
    "Touch or hands-free. No more kettles or bottles – just luxury hydration, on demand. Experience the most reliable advanced water technology, now designed for both Residential and Commercial users.",
  specs: [
    "Aluminum Alloy Faucet",
    "Scratch-resistant Touch Panel",
    "Swiss Neoperl Aerator",
    "304 Stainless Steel",
    "180-degree Rotation Faucet",
  ],
};

export const STICKY_SHOWCASE_ITEMS: StickyShowcaseItem[] = [
  {
    number: "01",
    title: "It’s a lifestyle upgrade.",
    description:
      "From sleek, under-sink design to instant access to boiling, chilled, and sparkling water, every feature is built to save you time, reduce clutter, and provide healthier, cleaner hydration at home or work.",
    image: "/images/lifestyle-touch.jpeg",
    imageAlt: "WaterTouch digital faucet lifestyle installation",
    highlights: [
      "Aluminum Alloy Faucet",
      "Scratch-resistant Touch Panel",
      "Swiss Neoperl Aerator",
      "304 Stainless Steel",
      "180-degree Rotation Faucet",
    ],
  },
  {
    number: "02",
    title: "Advanced Water Technology (01–08)",
    description:
      "180 degree rotation faucet with swiss neoperl aerator, 16-level hot water adjustment with customizable temperature settings, medical grade aluminum alloy faucet, LCD Touch & Dual Control, automatic water dispensing, and suspended light-sensing technology (patent m638746).",
    image: "/images/hero-tap-1.png",
    imageAlt: "WaterTouch BC Series faucet precision hardware",
    highlights: [
      "16-level hot water adjustment",
      "LCD Touch & Dual Control",
      "A grade energy efficient",
      "IP67 Water proof & Scratch resistant",
    ],
  },
  {
    number: "03",
    title: "Helping to reduce the single use plastic bottles",
    description:
      "Plastic water bottles may look clean and convenient, but they often contain microscopic plastic particles that can’t be seen with the naked eye. New research shows that individuals who drink bottled water daily consume up to 90,000 more microplastic particles annually compared to people who avoid plastic bottles.",
    image: "/images/plastic-free.png",
    imageAlt: "Helping reduce single-use plastic water bottles",
    highlights: [
      "Instant filtered water on demand",
      "Up to 90,000 fewer microplastic particles/year",
    ],
  },
  {
    number: "04",
    title: "Public places installations in Hong Kong International Airport",
    description:
      "Our flagship project, the 250 BC Tap, has been providing clean, refreshing hydration to passengers and staff at Hong Kong International Airport since 2020.",
    image: "/images/hkia-1.jpeg",
    imageAlt: "WaterTouch 250 BC Tap installation at Hong Kong International Airport",
    highlights: [
      "250 BC Tap Flagship Project",
      "Serving Hong Kong International Airport since 2020",
    ],
    link: {
      label: "Read HKIA News Coverage",
      href: "https://news.rthk.hk/rthk/en/component/k2/1849625-20260401.htm",
      external: true,
    },
  },
];

import type { ClientMarqueeLine } from "@/types/clients";

export const CLIENT_MARQUEE_LINES: ClientMarqueeLine[] = [
  {
    id: "global-clients",
    accentColor: "#FFFFFF",
    direction: "left",
    items: [
      { id: "google", name: "GOOGLE", logoSrc: "/images/clients/global_01.png", logoAlt: "Google logo" },
      { id: "apple", name: "APPLE", logoSrc: "/images/clients/global_02.png", logoAlt: "Apple logo" },
      { id: "hsbc", name: "HSBC", logoSrc: "/images/clients/global_03.png", logoAlt: "HSBC logo" },
      { id: "jll", name: "JLL", logoSrc: "/images/clients/global_04.png", logoAlt: "JLL logo" },
      { id: "cbre", name: "CBRE", logoSrc: "/images/clients/global_05.png", logoAlt: "CBRE logo" },
      { id: "jpmorgan", name: "J.P.MORGAN", logoSrc: "/images/clients/global_06.png", logoAlt: "J.P.Morgan logo" },
      { id: "morgan-stanley", name: "MORGAN STANLEY", logoSrc: "/images/clients/global_07.png", logoAlt: "Morgan Stanley logo" },
      { id: "palm-jumeirah", name: "PALM JUMEIRAH", logoSrc: "/images/clients/global_08.png", logoAlt: "Palm Jumeirah logo" },
      { id: "changi", name: "CHANGI AIRPORT", logoSrc: "/images/clients/global_09.png", logoAlt: "Changi Airport logo" },
      { id: "hkia", name: "HONG KONG AIRPORT", logoSrc: "/images/clients/global_10.png", logoAlt: "Hong Kong International Airport logo" },
      { id: "shangri-la", name: "SHANGRI-LA", logoSrc: "/images/clients/global_11.png", logoAlt: "Shangri-La Hotels and Resorts logo" },
    ],
  },
  {
    id: "regional-clients",
    accentColor: "#19F2FF",
    direction: "right",
    items: [
      { id: "rolls-royce", name: "ROLLS-ROYCE", logoSrc: "/images/clients/regional_03.png", logoAlt: "Rolls-Royce logo" },
      { id: "al-tayer", name: "AL TAYER STOCKS", logoSrc: "/images/clients/regional_04.png", logoAlt: "Al Tayer Stocks L.L.C. logo" },
      { id: "modon", name: "MODON", logoSrc: "/images/clients/regional_05.png", logoAlt: "MODON logo" },
      { id: "qiddiya", name: "QIDDIYA", logoSrc: "/images/clients/regional_07.png", logoAlt: "Qiddiya logo" },
      { id: "bw-interiors", name: "BW INTERIORS", logoSrc: "/images/clients/regional_08.png", logoAlt: "BW Interiors logo" },
      { id: "elenoo", name: "ELENOO EMIRATES", logoSrc: "/images/clients/regional_02.png", logoAlt: "Elenoo Emirates Group logo" },
      { id: "fubc", name: "FUBC", logoSrc: "/images/clients/regional_10.png", logoAlt: "First United Building Construction Co. logo" },
      { id: "quality-kitchen", name: "QUALITY KITCHEN", logoSrc: "/images/clients/regional_11.png", logoAlt: "Quality Kitchen logo" },
      { id: "koj-interiors", name: "KOJ INTERIORS", logoSrc: "/images/clients/regional_12.png", logoAlt: "KOJ Interiors logo" },
      { id: "spacewell", name: "SPACEWELL", logoSrc: "/images/clients/regional_13.png", logoAlt: "Spacewell logo" },
      { id: "mofa", name: "MINISTRY OF FOREIGN AFFAIRS", logoSrc: "/images/clients/regional_06.png", logoAlt: "Ministry of Foreign Affairs logo" },
    ],
  },
  {
    id: "awards-and-milestones",
    accentColor: "#9CA3AF",
    direction: "left",
    items: [
      { id: "ny-awards", name: "NY PRODUCT DESIGN AWARDS", logoSrc: "/images/clients/award_01.png", logoAlt: "NY Product Design Awards Silver Winner" },
      { id: "ida-awards", name: "IDA DESIGN GOLD WINNER 2024", logoSrc: "/images/clients/award_02.png", logoAlt: "IDA Design Awards Gold Winner 2024" },
      { id: "hkia-250", name: "250 BC TAPS AT HKIA", logoSrc: "/images/clients/global_10.png", logoAlt: "Hong Kong International Airport 250 BC Taps" },
      { id: "emirates-authority", name: "TRUSTED BRANDS", logoSrc: "/images/clients/regional_01.png", logoAlt: "WaterTouch UAE trusted authority client logo" },
      { id: "monarch", name: "COMMERCIAL & RESIDENTIAL", logoSrc: "/images/clients/regional_09.png", logoAlt: "WaterTouch commercial client logo" },
    ],
  },
];

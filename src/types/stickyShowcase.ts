export interface StickyShowcaseItem {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  link?: {
    label: string;
    href: string;
    external?: boolean;
  };
}

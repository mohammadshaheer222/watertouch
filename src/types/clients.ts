export interface ClientMarqueeItem {
  id: string;
  name: string;
  logoSrc: string;
  logoAlt: string;
}

export interface ClientMarqueeLine {
  id: string;
  accentColor: string;
  direction: "left" | "right";
  items: ClientMarqueeItem[];
}

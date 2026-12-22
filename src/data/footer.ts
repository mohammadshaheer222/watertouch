export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export const WATERTOUCH_FOOTER = {
  contactHeading: "CONTACT US",
  address: "Office 101, Mashreq bank building, Al suq al kabeer, Dubai - UAE",
  email: "sales@watertouch.ae",
  phoneDisplay: "+971 56 220 2102",
  phoneHref: "tel:+971562202102",
  whatsappHref: "https://wa.me/971562202102",
  copyright: "Copyright © 2025 Water Touch. All rights reserved.",
  quickLinksHeading: "QUICK LINKS",
  quickLinks: [
    { label: "About Us", href: "https://watertouch.ae/about-us/", external: true },
    { label: "HO RE CA", href: "https://watertouch.ae/horeca/", external: true },
    { label: "Filters & ROs", href: "https://watertouch.ae/food-services-2/", external: true },
    { label: "Contact Us", href: "https://watertouch.ae/contact-us/", external: true },
  ] satisfies FooterLink[],
  socialHeading: "FOLLOW US",
  socialLinks: [
    { label: "Facebook", href: "https://www.facebook.com/", external: true },
    { label: "Instagram", href: "https://www.instagram.com/", external: true },
    { label: "Linkedin", href: "https://linkedin.com/", external: true },
  ] satisfies FooterLink[],
};

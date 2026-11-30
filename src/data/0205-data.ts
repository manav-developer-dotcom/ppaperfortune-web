import { BrandConfig0205 } from "@/types/cafe";

/**
 * 0205 Café Brand Configuration
 * Dark-luxury architectural café aesthetic.
 *
 * NOTE: Actual menu items, prices, opening hours, physical address,
 * and WhatsApp number are intentionally uninvented per Phase 1 specs.
 */
export const BRAND_0205: BrandConfig0205 = {
  name: "0205",
  descriptor: "Café & Architectural Roastery",
  tagline: "A dark-luxury sanctuary of restrained design, tactile craft, and contemplative pace.",
  logo: {
    src: "/images/0205/logo.svg",
    alt: "0205 Café Logo",
  },
  palette: {
    background: "#0F1110",
    terracotta: "#C87D55",
    sage: "#8A9A86",
    ivory: "#FAF9F6",
  },
  typography: {
    display: "Cormorant Garamond",
    body: "Inter",
  },
  contact: {
    addressPlaceholder: "Address to be announced",
    hoursPlaceholder: "Opening hours to be announced",
    whatsappPlaceholder: "WhatsApp contact to be configured",
    phonePlaceholder: "Phone line to be configured",
    emailPlaceholder: "Inquiries contact to be configured",
  },
  navigation: [
    { label: "Concept", href: "#concept" },
    { label: "Offerings", href: "#menu" },
    { label: "Story", href: "#story" },
    { label: "Space", href: "#space" },
    { label: "Visit", href: "#visit" },
  ],
  manifesto: [
    "Conceived as an architectural retreat from daily noise, 0205 pairs material honesty with meticulous culinary craft.",
    "Raw terracotta warmth, muted sage tranquility, and deep blackened iron form the backdrop for an unhurried café experience.",
  ],
  pillars: [
    {
      number: "01",
      title: "Material Restraint",
      subtitle: "Terracotta, Sage & Raw Iron",
      description:
        "Every surface honours tactile permanence. Hand-cast earthenware, muted mineral tones, and natural shadows create an atmosphere of meditative calm.",
    },
    {
      number: "02",
      title: "Botanical & Roast Purity",
      subtitle: "Uncompromising Origin Craft",
      description:
        "Curated micro-harvests roasted with scientific discipline to showcase terroir, acidity balance, and aromatic clarity.",
    },
    {
      number: "03",
      title: "The Unrushed Hour",
      subtitle: "Hospitality Without Velocity",
      description:
        "Time is treated as the ultimate luxury. A deliberate sanctuary designed for focused work, quiet reading, and intimate conversation.",
    },
  ],
};


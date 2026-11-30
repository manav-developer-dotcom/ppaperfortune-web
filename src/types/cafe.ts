export type MenuCategoryId = "coffee" | "viennoiserie" | "culinary" | "elixirs";

export interface MenuItem {
  id: string;
  name: string;
  subtitle?: string;
  category: MenuCategoryId;
  description: string;
  tastingNotes?: string[];
  price: string;
  tag?: string;
  imageUrl?: string;
  isSignature?: boolean;
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  tagline: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: string;
  imageUrl: string;
  span: "wide" | "tall" | "standard";
}

export interface SalonPillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface LocationDetail {
  name: string;
  flagship: boolean;
  address: {
    line1: string;
    line2: string;
    city: string;
    country: string;
  };
  phone: string;
  email: string;
  metroTransit: string;
  hours: {
    weekdays: string;
    weekends: string;
    privateTastings: string;
  };
  coordinates: {
    lat: number;
    lng: number;
    label: string;
  };
}

export interface BrandThemeColors {
  background: string;
  terracotta: string;
  sage: string;
  ivory: string;
}

export interface BrandTypography {
  display: string;
  body: string;
}

export interface BrandConfig0205 {
  name: string;
  tagline: string;
  descriptor: string;
  logo: {
    src: string;
    alt: string;
  };
  palette: BrandThemeColors;
  typography: BrandTypography;
  contact: {
    addressPlaceholder: string;
    hoursPlaceholder: string;
    whatsappPlaceholder: string;
    phonePlaceholder: string;
    emailPlaceholder: string;
  };
  navigation: {
    label: string;
    href: string;
  }[];
  manifesto: string[];
  pillars: SalonPillar[];
}


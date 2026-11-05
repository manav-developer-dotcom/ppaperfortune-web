import { MenuItem, MenuCategory, GalleryPhoto, SalonPillar, LocationDetail } from "@/types/cafe";

export const BRAND = {
  name: "ATELIER",
  descriptor: "Café, Roastery & Culinary Salon",
  est: "EST. 2021",
  cities: ["Paris", "Kyoto", "New York"],
  flagshipCity: "Paris, Le Marais",
  tagline: "Where architectural restraint meets the rare poetry of single-origin coffee.",
  manifesto:
    "We believe a café should be a sanctuary from modern velocity. A space where coffee is treated with the reverence of haute couture, pastries honour days of slow fermentation, and conversations find timeless quietude.",
  founderQuote:
    "We do not rush the bean, nor the guest. In a world defined by haste, true luxury is the quiet discipline of time.",
  founderTitle: "Julien Mercer & Saki Takahashi — Founders & Master Roasters",
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "coffee",
    label: "Couture Coffee",
    tagline: "Rare micro-lots, precision pour-overs, and bespoke botanical extractions.",
  },
  {
    id: "viennoiserie",
    label: "Artisanal Bakes",
    tagline: "72-hour cold-fermented laminated doughs and seasonal micro-patisserie.",
  },
  {
    id: "culinary",
    label: "Culinary Plates",
    tagline: "Quietly refined savory compositions celebrating seasonal European terroir.",
  },
  {
    id: "elixirs",
    label: "Elixirs & Infusions",
    tagline: "Wild mountain botanicals, ceremonial matcha, and sparkling cascara infusions.",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // COFFEE
  {
    id: "c1",
    name: "Panama Geisha Natural — Finca Deborah",
    subtitle: "Boquete, Chiriquí · 1,950m · Carbonic Maceration",
    category: "coffee",
    description:
      "Hand-picked at peak ripeness. Brewed via bespoke silver Kalita Wave at 91.5°C to preserve evanescent florals.",
    tastingNotes: ["Jasmine Blossom", "White Peach", "Meyer Lemon", "Champagne Finish"],
    price: "€18",
    tag: "Rare Reserve",
    imageUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85",
    isSignature: true,
  },
  {
    id: "c2",
    name: "Kyoto 18-Hour Oji Cold Extraction",
    subtitle: "Ethiopian Yirgacheffe Heirloom · Slow Gravity Drip",
    category: "coffee",
    description:
      "Extracted drop by drop over eighteen hours through blown borosilicate glass towers, served over a hand-carved ice sphere.",
    tastingNotes: ["Bergamot", "Cacao Nib", "Damson Plum", "Wild Honey"],
    price: "€14",
    tag: "Limited Daily",
    imageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=85",
    isSignature: true,
  },
  {
    id: "c3",
    name: "Smoked Sea Salt & Madagascar Flat White",
    subtitle: "House Noir Espresso · Guernsey Farm Whole Milk",
    category: "coffee",
    description:
      "Double ristretto folded into textured micro-foam, finished with Guérande hand-harvested salt and cold-infused vanilla bean.",
    tastingNotes: ["Toasted Brioche", "Salted Caramel", "Pecan", "Dark Silk"],
    price: "€8.50",
    tag: "House Classic",
    imageUrl: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "c4",
    name: "Cardamom & Raw Chestnut Cortado",
    subtitle: "Colombian Huila Pink Bourbon · Single Estate Milk",
    category: "coffee",
    description:
      "Warm green cardamom ground into freshly tamped espresso, served in hand-thrown Shigaraki stoneware.",
    tastingNotes: ["Sweet Spice", "Roasted Chestnut", "Warm Amber", "Velvet"],
    price: "€7.50",
  },

  // VIENNOISERIE
  {
    id: "v1",
    name: "72-Hour Bronte Pistachio & Orange Blossom Escargot",
    subtitle: "Tourage Beurre d’Isigny AOP · Sicilian Pistachio Praliné",
    category: "viennoiserie",
    description:
      "Triple-laminated sourdough pastry coiled with stone-ground green pistachios and delicately scented with Lebanese neroli water.",
    tastingNotes: ["Caramelized Flake", "Roasted Nut", "Orange Blossom Perfume"],
    price: "€9.50",
    tag: "Baker’s Pride",
    imageUrl: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=85",
    isSignature: true,
  },
  {
    id: "v2",
    name: "Valrhona Guanaja 70% Dark Chocolate Pain Feuilleté",
    subtitle: "Double Baton Cru Grand Cru · Maldon Sea Salt Flakes",
    category: "viennoiserie",
    description:
      "Deeply caramelized, gossamer layers enclosing two generous molten batons of single-origin Ecuadorian dark chocolate.",
    tastingNotes: ["Deep Bittersweet", "Buttery Shatter", "Mineral Salt"],
    price: "€8",
    imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "v3",
    name: "Burnt Honey & Crème Fraîche Morning Canelé",
    subtitle: "Dark Rum · Tahitian Vanilla Orchid · Beeswax Mold",
    category: "viennoiserie",
    description:
      "Baked in copper fluted molds brushed with local beeswax. A glass-like mahogany shell yielding to a custard center.",
    tastingNotes: ["Caramelized Crust", "Warm Custard", "Smoked Wild Honey"],
    price: "€6.50",
  },

  // CULINARY
  {
    id: "cl1",
    name: "Cultured Butter Tartine with Black Truffle & Wild Morels",
    subtitle: "36-Hour Levain Toast · Raw Guernsey Butter · Chervil",
    category: "culinary",
    description:
      "Thick-sliced heirloom pain au levain toasted over binchotan embers, topped with hand-churned salted butter and sautéed forest morels.",
    tastingNotes: ["Earthy Umami", "Wood Smoke", "Cultured Acidity"],
    price: "€21",
    tag: "Chef’s Selection",
    imageUrl: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=85",
    isSignature: true,
  },
  {
    id: "cl2",
    name: "Smoked Arctic Char, Dill Crème & Soft Quail Eggs",
    subtitle: "Rye Brioche Crisp · Pickled Mustard Seed · Baby Sorrel",
    category: "culinary",
    description:
      "Slow cold-smoked alpine char served over whipped normandy crème, preserved meyer lemon oil, and crisp sea herbs.",
    tastingNotes: ["Gentle Smoke", "Citrus Brightness", "Herbaceous Crisp"],
    price: "€19.50",
  },
  {
    id: "cl3",
    name: "Velouté of Autumn White Asparagus & Hazelnut",
    subtitle: "Roasted Piedmont Hazelnuts · Cold-Pressed Olive Oil",
    category: "culinary",
    description:
      "Silken seasonal broth poured tableside from ceramic carafes, accented with shaved green apple and cracked Tellicherry pepper.",
    tastingNotes: ["Velvety Sweetness", "Toasted Hazelnut", "Clean Pepper"],
    price: "€16",
  },

  // ELIXIRS
  {
    id: "e1",
    name: "Ceremonial Uji Matcha Latte & White Sesame Foam",
    subtitle: "First-Harvest Tencha · Single-Field Kyoto Terroir",
    category: "elixirs",
    description:
      "Stone-milled spring harvest matcha whisked in a raku bowl, poured over steamed oat milk and topped with toasted sesame cream.",
    tastingNotes: ["Sweet Vegetal", "Creamy Umami", "Nutty Sesame"],
    price: "€11",
    tag: "Exclusive",
    imageUrl: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "e2",
    name: "Wild Sparkling Cascara & Bergamot Soda",
    subtitle: "Upcycled Geisha Coffee Cherry · Fresh Mountain Mint",
    category: "elixirs",
    description:
      "Sun-dried organic cascara decoction with cold-pressed Calabrian bergamot zest and naturally effervescent mineral water.",
    tastingNotes: ["Hibiscus", "Dried Rosehip", "Citrus Sparkle", "Honeyed Fig"],
    price: "€9",
  },
];

export const BRAND_PILLARS: SalonPillar[] = [
  {
    number: "01",
    title: "Terroir First",
    subtitle: "Direct micro-lot provenance",
    description:
      "We partner directly with seven biodynamic estates across Central America, Ethiopia, and Sumatra. Every harvest is roasted in single-batch 12kg Probat drums to honor regional climate and soil identity.",
  },
  {
    number: "02",
    title: "Tactile Architecture",
    subtitle: "Raw travertine & Japanese joinery",
    description:
      "Our spaces are sculpted with honest materials: fluted Roman travertine, charred Yakisugi cedar, unlacquered brass, and acoustic felt. A physical manifesto of calm, proportion, and natural illumination.",
  },
  {
    number: "03",
    title: "Unrushed Hospitality",
    subtitle: "A modern homage to salon culture",
    description:
      "Here, time slows down. We feature no digital screens, no blaring grinders, and no hurried counters. Only warm porcelain, tailored acoustics, vinyl jazz on turntable, and attentive, discreet service.",
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "g1",
    title: "The Monolithic Travertine Counter",
    caption: "Carved from a continuous 4-tonne Italian block, honed by hand in Tuscany.",
    category: "Architecture",
    imageUrl: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1600&q=85",
    span: "wide",
  },
  {
    id: "g2",
    title: "Slow Pour-Over Calibration",
    caption: "Water chemistry engineered daily to 75 ppm mineral balance.",
    category: "Craft",
    imageUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85",
    span: "tall",
  },
  {
    id: "g3",
    title: "72-Hour Lamination Fold",
    caption: "Organic butter from Isigny-sur-Mer rolled between eighteen honeycomb layers.",
    category: "Viennoiserie",
    imageUrl: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=85",
    span: "standard",
  },
  {
    id: "g4",
    title: "Shigaraki Stoneware & Morning Light",
    caption: "Bespoke ceramic vessels created exclusively for ATELIER by ceramicist Kenji Mori.",
    category: "Objects",
    imageUrl: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=1200&q=85",
    span: "standard",
  },
  {
    id: "g5",
    title: "The Courtyard Garden at Noon",
    caption: "A sheltered courtyard framed by Japanese maples and hand-chiseled limestone paving.",
    category: "Spaces",
    imageUrl: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&w=1600&q=85",
    span: "wide",
  },
  {
    id: "g6",
    title: "Twilight in the Salon Library",
    caption: "Analog vinyl corner playing Blue Note originals on bespoke McIntosh tube amplifiers.",
    category: "Ambiance",
    imageUrl: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1400&q=85",
    span: "tall",
  },
];

export const FLAGSHIP_LOCATION: LocationDetail = {
  name: "ATELIER Le Marais",
  flagship: true,
  address: {
    line1: "28 Rue des Blancs-Manteaux",
    line2: "75004 Paris",
    city: "Paris",
    country: "France",
  },
  phone: "+33 (0)1 42 68 90 20",
  email: "marais@atelier-cafe.com",
  metroTransit: "Métro Saint-Paul (Ligne 1) · Rambuteau (Ligne 11) · Hôtel de Ville",
  hours: {
    weekdays: "Monday – Friday · 07:30 to 19:30",
    weekends: "Saturday & Sunday · 08:30 to 20:00",
    privateTastings: "Thursday Evenings · 18:30 to 21:00 (Reservation Required)",
  },
  coordinates: {
    lat: 48.8589,
    lng: 2.3564,
    label: "48.8589° N, 2.3564° E",
  },
};

export const SATELLITE_SALONS = [
  {
    city: "Kyoto",
    district: "Higashiyama-ku",
    address: "342 Kiyomizu 4-chome, Kyoto 605-0862",
    hours: "Daily 08:00 – 18:00",
  },
  {
    city: "New York",
    district: "West Village",
    address: "182 Perry Street, New York, NY 10014",
    hours: "Daily 07:00 – 19:00",
  },
];


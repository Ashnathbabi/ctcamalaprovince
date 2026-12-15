export const PAGE_SLUGS = {
  home: "home",
  about: "about-us",
  congregation: "about-congregation",
  institutions: "institutions",
  communities: "communities",
  contact: "contact-us",
  gallery: "gallery",
};

export const PUBLIC_PATHS = {
  home: "/",
  "about-us": "/about-us",
  "about-congregation": "/about-us/about-congregation",
  institutions: "/Institutions",
  communities: "/communities",
  "contact-us": "/contact-us",
  gallery: "/gallery",
};

export const SECTION_LAYOUTS = [
  { id: "hero-slider", label: "Hero banner and slider", repeats: true, itemKind: "slide" },
  { id: "text", label: "Text only", repeats: false },
  { id: "image", label: "Image only", repeats: false },
  { id: "image-text", label: "Image with text", repeats: false },
  { id: "image-text-left", label: "Image with text (left)", repeats: false },
  { id: "image-text-right", label: "Image with text (right)", repeats: false },
  { id: "images", label: "Multiple images", repeats: true, itemKind: "image" },
  { id: "gallery", label: "Image gallery", repeats: true, itemKind: "image" },
  { id: "cards", label: "Cards and grids", repeats: true, itemKind: "card" },
  { id: "icon-cards", label: "Highlight cards", repeats: true, itemKind: "card" },
  { id: "heading", label: "Heading and description", repeats: false },
  { id: "stats", label: "Statistics and highlights", repeats: true, itemKind: "stat" },
  { id: "buttons", label: "Buttons and links", repeats: true, itemKind: "button" },
  { id: "team", label: "People cards", repeats: true, itemKind: "member" },
  { id: "news-cards", label: "News and gallery preview", repeats: true, itemKind: "card" },
  { id: "custom", label: "Custom content", repeats: false },
];

export const LAYOUT_IDS = new Set(SECTION_LAYOUTS.map((layout) => layout.id));

export const MAX_SECTIONS = 40;
export const MAX_ITEMS = 40;
export const PAGE_SIZE = 8;

export function layoutById(id) {
  return SECTION_LAYOUTS.find((layout) => layout.id === id) || SECTION_LAYOUTS[1];
}

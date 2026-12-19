import type { Theme, ThemeId } from "./types";

export const THEMES: Theme[] = [
  {
    id: "classic-elegant",
    name: "Classic Elegant",
    description: "Ivory hangat, serif klasik, ornamen garis emas tipis.",
    premium: false,
    colors: { bg: "#faf6ef", surface: "#ffffff", accent: "#b08d57", text: "#2b2118", muted: "#7a6a58" },
    heroClass: "bg-[radial-gradient(ellipse_at_top,#f3e2d8,transparent_60%)]",
    headingClass: "font-serif",
  },
  {
    id: "minimal-modern",
    name: "Minimal Modern",
    description: "Putih bersih, tipografi tegas, ruang napas luas.",
    premium: false,
    colors: { bg: "#ffffff", surface: "#f7f7f5", accent: "#1c1c1c", text: "#161616", muted: "#6b6b6b" },
    heroClass: "bg-[linear-gradient(180deg,#f7f7f5,transparent)]",
    headingClass: "font-sans font-light tracking-tight",
  },
  {
    id: "romantic-floral",
    name: "Romantic Floral",
    description: "Blush lembut, aksen bunga, nuansa taman sore hari.",
    premium: true,
    colors: { bg: "#fdf3f0", surface: "#ffffff", accent: "#c47f8e", text: "#43302f", muted: "#97787a" },
    heroClass: "bg-[radial-gradient(ellipse_at_top,#f8dcd4,transparent_65%)]",
    headingClass: "font-serif italic",
  },
  {
    id: "luxury-gold",
    name: "Luxury Gold",
    description: "Gelap mewah dengan kilau emas, terasa seperti gala malam.",
    premium: true,
    colors: { bg: "#171310", surface: "#221c16", accent: "#d4af6a", text: "#f3ead9", muted: "#b8a888" },
    heroClass: "bg-[radial-gradient(ellipse_at_top,rgba(212,175,106,0.25),transparent_60%)]",
    headingClass: "font-serif",
  },
];

export function getTheme(id: ThemeId): Theme {
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
}

export const THEMES = {
  "classic-minimal": {
    id: "classic-minimal",
    name: "Classic Minimal",
    preview: "/menu-themes/classic-minimal.png",
    fontFamilyHeader: "'Playfair Display', Georgia, serif",
    fontFamilyBody: "'Inter', sans-serif",
    fontFamilyPrice: "'Inter', sans-serif",
    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@400;500;600;700&display=swap",
    colors: {
      background: "#FAF8F5",
      heading: "#1A1A1A",
      text: "#383838",
      price: "#1A1A1A",
      border: "#2C2C2C",
      subtext: "#666666",
      lineDivider: "#D8D3CB",
      accent: "#2C2C2C",
    },
    logo: {
      mode: "watermark",
      opacity: 0.06,
      size: 220,
    },
    layout: {
      columns: 2,
    },
    styleVariant: "classic-minimal",
  },

  "lavender-elegance": {
    id: "lavender-elegance",
    name: "Lavender Elegance",
    preview: "/menu-themes/lavender-elegance.png",
    fontFamilyHeader: "'Cormorant Garamond', Georgia, serif",
    fontFamilyBody: "'Montserrat', sans-serif",
    fontFamilyPrice: "'Montserrat', sans-serif",
    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Montserrat:wght@400;500;600;700&display=swap",
    colors: {
      background: "#FAF6FA",
      heading: "#4A2E4B",
      text: "#3D343E",
      price: "#B88E44",
      border: "#C4A7D0",
      subtext: "#7A687C",
      lineDivider: "#E6DCE8",
      accent: "#B88E44",
    },
    logo: {
      mode: "watermark",
      opacity: 0.06,
      size: 220,
    },
    layout: {
      columns: 2,
    },
    styleVariant: "lavender-elegance",
  },

  "botanical-teal": {
    id: "botanical-teal",
    name: "Botanical Teal",
    preview: "/menu-themes/botanical-teal.png",
    fontFamilyHeader: "'DM Serif Display', Georgia, serif",
    fontFamilyBody: "'Inter', sans-serif",
    fontFamilyPrice: "'Inter', sans-serif",
    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Inter:wght@400;500;600;700&display=swap",
    colors: {
      background: "#F3F7F5",
      heading: "#0F3832",
      text: "#263B37",
      price: "#165B54",
      border: "#165B54",
      subtext: "#53736D",
      lineDivider: "#CBE0DC",
      accent: "#165B54",
    },
    logo: {
      mode: "watermark",
      opacity: 0.06,
      size: 220,
    },
    layout: {
      columns: 2,
    },
    styleVariant: "botanical-teal",
  },

  "obsidian-gold": {
    id: "obsidian-gold",
    name: "Obsidian Gold",
    preview: "/menu-themes/obsidian-gold.png",
    fontFamilyHeader: "'Cinzel', Georgia, serif",
    fontFamilyBody: "'Poppins', sans-serif",
    fontFamilyPrice: "'Poppins', sans-serif",
    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Poppins:wght@400;500;600;700&display=swap",
    colors: {
      background: "#121212",
      heading: "#D4AF37",
      text: "#E6E6E6",
      price: "#D4AF37",
      border: "#D4AF37",
      subtext: "#A0A0A0",
      lineDivider: "#3A3528",
      accent: "#D4AF37",
    },
    logo: {
      mode: "watermark",
      opacity: 0.04,
      size: 220,
    },
    layout: {
      columns: 2,
    },
    styleVariant: "obsidian-gold",
  },
};

const LEGACY_MAP = {
  classic: "classic-minimal",
  minimal: "classic-minimal",
  restaurant: "classic-minimal",
  elegant: "lavender-elegance",
  modern: "botanical-teal",
  cafe: "botanical-teal",
  "dark-luxury": "obsidian-gold",
  premium: "obsidian-gold",
};

export function getNormalizedThemeId(id) {
  if (!id) return "classic-minimal";
  if (THEMES[id]) return id;
  return LEGACY_MAP[id] || "classic-minimal";
}

export function getThemeConfig(id) {
  const normId = getNormalizedThemeId(id);
  return THEMES[normId] || THEMES["classic-minimal"];
}

import ModernTheme from "../themes/ModernTheme";
import MinimalTheme from "../themes/MinimalTheme";
import BoldTheme from "../themes/BoldTheme";
import LuxuryTheme from "../themes/LuxuryTheme";
import FashionTheme from "../themes/FashionTheme";

export default function WebsitePreview({
  theme,
  headerData,
  heroData,
  aboutData,
  services,
  products,
  instagramData,
  photosData,
  videosData,
  reviewsData,
  footerData,
  business,
}) {
  const props = {
    headerData,
    heroData,
    aboutData,
    services,
    products,
    instagramData,
    photosData,
    videosData,
    reviewsData,
    footerData,
    business,
  };

  if (theme === "minimal") return <MinimalTheme {...props} />;
  if (theme === "bold") return <BoldTheme {...props} />;
  if (theme === "luxury") return <LuxuryTheme {...props} />;
  if (theme === "fashion") return <FashionTheme {...props} />;
  return <ModernTheme {...props} />;
}

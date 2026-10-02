import ModernTheme from "../themes/ModernTheme";
import MinimalTheme from "../themes/MinimalTheme";
import BoldTheme from "../themes/BoldTheme";
import LuxuryTheme from "../themes/LuxuryTheme";
import FashionTheme from "../themes/FashionTheme";
import AuroraTheme from "../themes/AuroraTheme";
import EditorialTheme from "../themes/EditorialTheme";
import NovaTheme from "../themes/NovaTheme";
import HeritageTheme from "../themes/HeritageTheme";
import ZenTheme from "../themes/ZenTheme";
import CraftTheme from "../themes/CraftTheme";
import UrbanTheme from "../themes/UrbanTheme";
import PrestigeTheme from "../themes/PrestigeTheme";

export default function WebsitePreview({
  theme,
  showLogo = true,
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
    showLogo,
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

  switch (theme) {
    case "minimal":
      return <MinimalTheme {...props} />;
    case "bold":
      return <BoldTheme {...props} />;
    case "luxury":
      return <LuxuryTheme {...props} />;
    case "fashion":
      return <FashionTheme {...props} />;
    case "aurora":
      return <AuroraTheme {...props} />;
    case "editorial":
      return <EditorialTheme {...props} />;
    case "nova":
      return <NovaTheme {...props} />;
    case "heritage":
      return <HeritageTheme {...props} />;
    case "zen":
      return <ZenTheme {...props} />;
    case "craft":
      return <CraftTheme {...props} />;
    case "urban":
      return <UrbanTheme {...props} />;
    case "prestige":
      return <PrestigeTheme {...props} />;
    case "modern":
    default:
      return <ModernTheme {...props} />;
  }
}

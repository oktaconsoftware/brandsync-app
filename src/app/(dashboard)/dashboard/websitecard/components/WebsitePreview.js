import { THEME_RENDER_MAP } from "../themes/themeRegistry";
import LuxuryHospitalityTheme from "../themes/LuxuryHospitalityTheme";
import RestaurantCafeTheme from "../themes/RestaurantCafeTheme";
import FashionBoutiqueTheme from "../themes/FashionBoutiqueTheme";
import ModernRetailTheme from "../themes/ModernRetailTheme";
import SalonSpaTheme from "../themes/SalonSpaTheme";
import RealEstateTheme from "../themes/RealEstateTheme";
import ConstructionArchitectureTheme from "../themes/ConstructionArchitectureTheme";
import FitnessGymTheme from "../themes/FitnessGymTheme";
import EducationInstituteTheme from "../themes/EducationInstituteTheme";
import MedicalHealthcareTheme from "../themes/MedicalHealthcareTheme";
import ProfessionalServicesTheme from "../themes/ProfessionalServicesTheme";
import CreativeAgencyTheme from "../themes/CreativeAgencyTheme";
import PortfolioCreatorTheme from "../themes/PortfolioCreatorTheme";
import WeddingEventsTheme from "../themes/WeddingEventsTheme";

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

  const cleanTheme = String(theme || "").toLowerCase().trim();
  const resolvedTheme = THEME_RENDER_MAP[cleanTheme] || cleanTheme || "hospitality-luxury";

  switch (resolvedTheme) {
    case "hospitality-luxury":
      return <LuxuryHospitalityTheme {...props} />;
    case "restaurant-cafe":
      return <RestaurantCafeTheme {...props} />;
    case "fashion-boutique":
      return <FashionBoutiqueTheme {...props} />;
    case "modern-retail":
      return <ModernRetailTheme {...props} />;
    case "salon-spa":
      return <SalonSpaTheme {...props} />;
    case "real-estate":
      return <RealEstateTheme {...props} />;
    case "construction-architecture":
      return <ConstructionArchitectureTheme {...props} />;
    case "fitness-gym":
      return <FitnessGymTheme {...props} />;
    case "education-institute":
      return <EducationInstituteTheme {...props} />;
    case "medical-healthcare":
      return <MedicalHealthcareTheme {...props} />;
    case "professional-services":
      return <ProfessionalServicesTheme {...props} />;
    case "creative-agency":
      return <CreativeAgencyTheme {...props} />;
    case "portfolio-creator":
      return <PortfolioCreatorTheme {...props} />;
    case "wedding-events":
      return <WeddingEventsTheme {...props} />;
    default:
      return <LuxuryHospitalityTheme {...props} />;
  }
}

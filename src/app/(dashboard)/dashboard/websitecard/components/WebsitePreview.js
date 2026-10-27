
"use client";

import React, { memo, useMemo } from "react";

import { THEME_RENDER_MAP } from "../themes/themeRegistry";
import { InlineEditProvider } from "./InlineEditContext";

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

/**
 * Maps normalized theme IDs to their actual React components.
 */
const THEME_COMPONENTS = {
  "hospitality-luxury": LuxuryHospitalityTheme,
  "restaurant-cafe": RestaurantCafeTheme,
  "fashion-boutique": FashionBoutiqueTheme,
  "modern-retail": ModernRetailTheme,
  "salon-spa": SalonSpaTheme,
  "real-estate": RealEstateTheme,
  "construction-architecture": ConstructionArchitectureTheme,
  "fitness-gym": FitnessGymTheme,
  "education-institute": EducationInstituteTheme,
  "medical-healthcare": MedicalHealthcareTheme,
  "professional-services": ProfessionalServicesTheme,
  "creative-agency": CreativeAgencyTheme,
  "portfolio-creator": PortfolioCreatorTheme,
  "wedding-events": WeddingEventsTheme,
};

const DEFAULT_THEME = "hospitality-luxury";

function normalizeThemeKey(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-");
}

function resolveThemeComponent(theme) {
  const normalizedTheme = normalizeThemeKey(theme);

  // Resolve aliases using the project's existing theme registry.
  const mappedTheme =
    THEME_RENDER_MAP?.[normalizedTheme] ||
    THEME_RENDER_MAP?.[String(theme || "").trim().toLowerCase()] ||
    normalizedTheme;

  const resolvedKey = normalizeThemeKey(mappedTheme);

  return {
    themeId: THEME_COMPONENTS[resolvedKey]
      ? resolvedKey
      : DEFAULT_THEME,
    Component:
      THEME_COMPONENTS[resolvedKey] ||
      THEME_COMPONENTS[DEFAULT_THEME],
  };
}

function WebsitePreview({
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
  isEditor = false,
  onUpdateField,
}) {
  const { themeId, Component } = useMemo(
    () => resolveThemeComponent(theme),
    [theme]
  );

  // Keep the data contract consistent across all themes.
  const themeProps = useMemo(
    () => ({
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
      isEditor,
    }),
    [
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
      isEditor,
    ]
  );

  return (
    <InlineEditProvider isEditor={isEditor} onUpdateField={onUpdateField}>
      <div
        className="
          website-preview-root
          relative
          mx-auto
          w-full
          min-w-0
          max-w-full
          bg-white
          text-slate-900
        "
        data-theme={themeId}
        aria-label="Website preview"
      >
        <div
          className="
            website-preview-content
            w-full
            min-w-0
            max-w-full
            bg-white
            [&_*]:box-border
          "
        >
          <Component {...themeProps} />
        </div>
      </div>
    </InlineEditProvider>
  );
}

export default memo(WebsitePreview);

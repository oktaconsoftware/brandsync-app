"use client";

import { useMemo } from "react";
import WebsitePreview from "@/app/(dashboard)/dashboard/websitecard/components/WebsitePreview";

export default function PublicWebsiteClient({ business, websiteCard, items = [] }) {
  const theme = websiteCard?.theme || "modern";
  const headerData = websiteCard?.headerData || {};
  const heroData = websiteCard?.heroData || {};
  const aboutData = websiteCard?.aboutData || {};
  const instagramData = websiteCard?.instagramData || {};
  const photosData = Array.isArray(websiteCard?.photosData) ? websiteCard.photosData : [];
  const videosData = Array.isArray(websiteCard?.videosData) ? websiteCard.videosData : [];
  const reviewsData = websiteCard?.reviewsData || {};
  const footerData = websiteCard?.footerData || {};

  const services = useMemo(() => (items || []).filter((i) => i.type === "service"), [items]);
  const products = useMemo(() => (items || []).filter((i) => i.type === "product"), [items]);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <WebsitePreview
        theme={theme}
        headerData={headerData}
        heroData={heroData}
        aboutData={aboutData}
        services={services}
        products={products}
        instagramData={instagramData}
        photosData={photosData}
        videosData={videosData}
        reviewsData={reviewsData}
        footerData={footerData}
        business={business}
      />
    </div>
  );
}

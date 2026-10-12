"use client";

import { useMemo } from "react";
import WebsitePreview from "@/app/(dashboard)/dashboard/websitecard/components/WebsitePreview";
import { CartProvider } from "@/components/cart/CartContext";
import AddToCartModal from "@/components/cart/AddToCartModal";
import CartDrawer from "@/components/cart/CartDrawer";
import FloatingCartButton from "@/components/cart/FloatingCartButton";
import OrderSuccessModal from "@/components/cart/OrderSuccessModal";

export default function PublicWebsiteClient({ business, websiteCard, items = [] }) {
  const theme = websiteCard?.theme || "modern";
  const showLogo = websiteCard?.showLogo !== undefined && websiteCard?.showLogo !== null ? Boolean(websiteCard.showLogo) : true;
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
    <CartProvider business={business} items={items} theme={theme}>
      <div className="min-h-screen bg-slate-100 text-slate-900 relative">
        <WebsitePreview
          theme={theme}
          showLogo={showLogo}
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

        {/* E-Commerce Cart & WhatsApp Order Modals */}
        <FloatingCartButton />
        <AddToCartModal />
        <CartDrawer />
        <OrderSuccessModal />
      </div>
    </CartProvider>
  );
}

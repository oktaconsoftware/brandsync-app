export function getYouTubeVideoId(url) {
  if (!url) return null;
  const regExp = /^.*(?:youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = String(url).match(regExp);
  return match && match[1] && match[1].length === 11 ? match[1] : null;
}

export function formatPrice(val) {
  if (!val) return "";
  if (String(val).includes("₹") || String(val).includes("$")) return String(val);
  const num = Number(val);
  return isNaN(num) ? String(val) : `₹${num.toLocaleString("en-IN")}`;
}

export const DEFAULT_MENU_ITEMS = {
  home: true,
  about: true,
  products: true,
  services: true,
  instagram: true,
  photos: true,
  youtube: true,
  reviews: true,
  contact: true,
};

export function getNavigationItems({
  headerData = {},
  activeServices,
  services,
  activeProducts,
  products,
  instagramData = {},
  activePhotos,
  photosData,
  activeVideos,
  videosData,
  reviewsData = {},
  business = {},
} = {}) {
  const menuItems = headerData?.menuItems || DEFAULT_MENU_ITEMS;
  const sList = activeServices || services || [];
  const pList = activeProducts || products || [];
  const phList = activePhotos || photosData || [];
  const vList = activeVideos || videosData || [];

  const hasReviewConfig =
    Boolean(
      reviewsData?.reviewUrl ||
      reviewsData?.reviewToken ||
      reviewsData?.googleReviewUrl ||
      reviewsData?.googleMapsUrl ||
      business?.reviewToken ||
      business?.reviewUrl ||
      business?.googleReviewUrl ||
      business?.googleMapsUrl ||
      business?.isReviewConfigured
    );

  const customLabels = headerData?.navLabels || {};
  const allItems = [
    { key: "home", label: customLabels.home || "Home", href: "#home", isAvailable: true },
    { key: "about", label: customLabels.about || "About Us", href: "#about", isAvailable: true },
    { key: "services", label: customLabels.services || "Services", href: "#services", isAvailable: sList.length > 0 },
    { key: "products", label: customLabels.products || "Products", href: "#products", isAvailable: pList.length > 0 },
    { key: "instagram", label: customLabels.instagram || "Instagram", href: "#instagram", isAvailable: instagramData?.enabled !== false && Boolean(instagramData?.username) },
    { key: "photos", label: customLabels.photos || "Photos", href: "#photos", isAvailable: phList.length > 0 },
    { key: "youtube", label: customLabels.youtube || "YouTube", href: "#youtube", isAvailable: vList.length > 0 },
    { key: "reviews", label: customLabels.reviews || "Reviews", href: "#reviews", isAvailable: reviewsData?.enabled !== false && hasReviewConfig },
    { key: "contact", label: customLabels.contact || "Contact", href: "#contact", isAvailable: true },
  ];

  return allItems.filter((item) => {
    const isEnabled = menuItems[item.key] ?? true;
    return isEnabled && item.isAvailable;
  });
}


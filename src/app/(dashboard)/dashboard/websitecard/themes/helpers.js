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
  activeServices = [],
  activeProducts = [],
  instagramData = {},
  activePhotos = [],
  activeVideos = [],
  reviewsData = {},
}) {
  const menuItems = headerData.menuItems || DEFAULT_MENU_ITEMS;

  const allItems = [
    { key: "home", label: "Home", href: "#home", isAvailable: true },
    { key: "about", label: "About Us", href: "#about", isAvailable: true },
    { key: "services", label: "Services", href: "#services", isAvailable: activeServices.length > 0 },
    { key: "products", label: "Products", href: "#products", isAvailable: activeProducts.length > 0 },
    { key: "instagram", label: "Instagram", href: "#instagram", isAvailable: instagramData.enabled !== false && Boolean(instagramData.username) },
    { key: "photos", label: "Photos", href: "#photos", isAvailable: activePhotos.length > 0 },
    { key: "youtube", label: "YouTube", href: "#youtube", isAvailable: activeVideos.length > 0 },
    { key: "reviews", label: "Reviews", href: "#reviews", isAvailable: reviewsData.enabled !== false && Boolean(reviewsData.googleReviewUrl || reviewsData.googleMapsUrl) },
    { key: "contact", label: "Contact", href: "#contact", isAvailable: true },
  ];

  return allItems.filter((item) => {
    const isEnabled = menuItems[item.key] ?? true;
    return isEnabled && item.isAvailable;
  });
}


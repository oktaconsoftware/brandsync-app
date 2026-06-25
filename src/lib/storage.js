export function saveBusiness(data) {
  if (typeof window === "undefined") return;
  localStorage.setItem("brandsync_business", JSON.stringify(data));
}

export function getBusiness() {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("brandsync_business");
  return raw ? JSON.parse(raw) : null;
}

export function clearBusiness() {
  if (typeof window === "undefined") return;
  localStorage.removeItem("brandsync_business");
}

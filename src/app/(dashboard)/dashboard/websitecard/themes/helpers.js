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

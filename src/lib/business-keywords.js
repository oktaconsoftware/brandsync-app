export function parseBusinessKeywords(value) {
  if (Array.isArray(value)) return sanitize(value);
  if (typeof value !== "string" || !value.trim()) return [];

  const input = value.trim();
  try {
    const parsed = JSON.parse(input);
    if (Array.isArray(parsed)) return sanitize(parsed);
  } catch {
    // Plain comma/newline-separated text is supported below.
  }

  return sanitize(input.split(/[,\n]+/));
}

function sanitize(values) {
  const seen = new Set();
  return values
    .map((value) => String(value || "").replace(/^['"]|['"]$/g, "").replace(/\s+/g, " ").trim())
    .filter((value) => value.length >= 3 && value.length <= 100)
    .filter((value) => {
      const key = value.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 12);
}

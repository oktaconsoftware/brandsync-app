/* =========================================================
   AUTOMATIC IMAGE COMPRESSION HELPER (~75 KB WebP)
   Maintains aspect ratio, converts to WebP, targets ~75 KB
========================================================= */

export async function compressWebsiteImage(file, maxDimension = 1920, targetKb = 75) {
  if (!file || !file.type.startsWith("image/")) {
    throw new Error("Invalid image file provided");
  }

  const imageBitmap = await new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Failed to load image for compression"));
    img.src = URL.createObjectURL(file);
  });

  let width = imageBitmap.width;
  let height = imageBitmap.height;

  // Calculate aspect-ratio-preserved dimensions
  if (width > maxDimension || height > maxDimension) {
    if (width > height) {
      height = Math.round((height * maxDimension) / width);
      width = maxDimension;
    } else {
      width = Math.round((width * maxDimension) / height);
      height = maxDimension;
    }
  }

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(imageBitmap, 0, 0, width, height);

  URL.revokeObjectURL(imageBitmap.src);

  const targetBytes = targetKb * 1024; // ~75 KB

  // Step 1: Quality reduction iteration
  let quality = 0.85;
  let blob = await new Promise((resolve) =>
    canvas.toBlob(resolve, "image/webp", quality)
  );

  while (blob && blob.size > targetBytes && quality > 0.35) {
    quality -= 0.10;
    blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/webp", quality)
    );
  }

  // Step 2: Dimension scaling iteration if still above 75 KB
  while (blob && blob.size > targetBytes && width > 350 && height > 350) {
    width = Math.round(width * 0.85);
    height = Math.round(height * 0.85);
    canvas.width = width;
    canvas.height = height;
    ctx.drawImage(imageBitmap, 0, 0, width, height);

    blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/webp", quality)
    );
  }

  if (!blob) {
    return file;
  }

  const cleanName = (file.name || "image").replace(/\.[^/.]+$/, "");
  return new File([blob], `${cleanName}.webp`, {
    type: "image/webp",
    lastModified: Date.now(),
  });
}

export async function uploadWebsiteImage(file, folder = "general") {
  const maxDim = folder === "logo" ? 800 : 1920;

  // Automatically compress file to ~75 KB WebP before upload
  const compressedFile = await compressWebsiteImage(file, maxDim, 75);

  const formData = new FormData();
  formData.append("file", compressedFile);
  formData.append("folder", folder);

  const res = await fetch("/api/websitecard/upload", {
    method: "POST",
    body: formData,
  });
  const result = await res.json();
  if (!res.ok || !result.success) {
    throw new Error(result.error || "Image upload failed");
  }

  // Capture dimensions and aspect ratio
  const dims = await new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const w = img.naturalWidth || img.width || 0;
      const h = img.naturalHeight || img.height || 0;
      const ar = (w > 0 && h > 0) ? (w / h) : 1;
      resolve({ width: w, height: h, aspectRatio: ar });
    };
    img.onerror = () => resolve({ width: null, height: null, aspectRatio: 1 });
    img.src = URL.createObjectURL(compressedFile);
  });

  return {
    url: result.url,
    key: result.key,
    width: dims.width,
    height: dims.height,
    aspectRatio: dims.aspectRatio,
  };
}

export async function deleteWebsiteImage(keyOrUrl) {
  if (!keyOrUrl) return { success: true };

  const str = String(keyOrUrl);
  const isWebsiteOwned = str.includes("website/") || str.includes("website%2F");

  // If image is original business logo from businesses table or non-website image, skip R2 delete
  if (!isWebsiteOwned) {
    return { success: true, skipped: true, message: "Original business image preserved in R2" };
  }

  const res = await fetch(`/api/websitecard/upload?key=${encodeURIComponent(keyOrUrl)}`, {
    method: "DELETE",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) {
    throw new Error(data.error || "Failed to delete image from Cloudflare R2");
  }
  return data;
}

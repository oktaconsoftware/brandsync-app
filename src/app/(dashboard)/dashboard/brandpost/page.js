"use client";

import { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  RefreshCw,
  Upload,
  Image as ImageIcon,
  Loader2,
  Wand2,
  Save,
  Download,
  Share2,
  CheckCircle2,
  MessageCircle,
  Instagram,
  Facebook,
  MapPin,
  Phone,
  Mail,
  Globe,
  Palette,
  LayoutTemplate,
  Copy,
  SlidersHorizontal
} from "lucide-react";
import { toPng, toBlob } from "html-to-image";
import BrandPostFrame from "../../../(dashboard)/components/brandpost/BrandPostFrame";

const FOOTER_STYLES = [
  { id: "classic", name: "Classic" },
  { id: "modern", name: "Modern" },
  { id: "compact", name: "Compact" },
  { id: "premium", name: "Premium" },
  { id: "dark", name: "Dark" },
];

const MODERN_THEMES = [
  { name: "Brand Default", value: "" },
  { name: "Ocean", value: "#0ea5e9" },
  { name: "Amethyst", value: "#8b5cf6" },
  { name: "Rose", value: "#f43f5e" },
  { name: "Emerald", value: "#10b981" },
  { name: "Amber", value: "#f59e0b" },
  { name: "Charcoal", value: "#334155" },
];

export default function BrandPostPage() {
  const posterRef = useRef(null);
  const previewContainerRef = useRef(null);

  const [business, setBusiness] = useState(null);
  const [posts, setPosts] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [footerStyle, setFooterStyle] = useState("classic");
  const [backgroundUrl, setBackgroundUrl] = useState("");
  const [customBackgroundKey, setCustomBackgroundKey] = useState("");
  const [localBackgroundUrl, setLocalBackgroundUrl] = useState("");
  
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [backgroundLoading, setBackgroundLoading] = useState(false);
  
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [previewWidth, setPreviewWidth] = useState(320);

  const currentPost = posts[selectedIndex] || null;

  const [headline, setHeadline] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [cta, setCta] = useState("");
  
  // New Design Controls
  const [themeColor, setThemeColor] = useState("");
  const [overlayOpacity, setOverlayOpacity] = useState(45);
  
  const [design, setDesign] = useState({
    headlineColor: "#FFFFFF",
    subtitleColor: "#F8FAFC",
    accentColor: "#FFFFFF",
    textAlign: "center",
  });

  // Sync current post to state
  useEffect(() => {
    if (!currentPost) return;

    setHeadline(currentPost.headline || currentPost.title || "");
    setSubtitle(currentPost.subtitle || currentPost.description || currentPost.content || "");
    setCta(currentPost.cta || "Learn More");

    setDesign({
      headlineColor: currentPost.design?.headlineColor || "#FFFFFF",
      subtitleColor: currentPost.design?.subtitleColor || "#F8FAFC",
      textAlign: currentPost.design?.textAlign || "center",
    });

    setThemeColor(currentPost.design?.accentColor || "");
    setOverlayOpacity(Number(currentPost.design?.overlayOpacity) || 45);
    setFooterStyle(currentPost.footerStyle || "modern");
    setBackgroundUrl(currentPost.backgroundR2Key || "");
  }, [currentPost]);

  // Handle Resize for Live Preview scaling
  useEffect(() => {
    const element = previewContainerRef.current;
    if (!element) return;

    const updatePreview = () => {
      // Subtract padding so it doesn't overflow the container exactly
      const width = element.parentElement.clientWidth - 32; 
      if (width > 0) {
        setPreviewWidth(Math.min(width, 500)); // Max width for desktop
      }
    };

    updatePreview();
    const observer = new ResizeObserver(updatePreview);
    if (element.parentElement) observer.observe(element.parentElement);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    initialize();
    return () => {
      if (localBackgroundUrl) URL.revokeObjectURL(localBackgroundUrl);
    };
  }, []);

  useEffect(() => {
    if (!currentPost) {
      setBackgroundLoading(false);
      return;
    }
    const savedFooter = currentPost.footerStyle || currentPost.designConfig?.footerStyle || "classic";
    setFooterStyle(savedFooter);

    if (!localBackgroundUrl) {
      loadBackground(currentPost);
    }
  }, [currentPost, localBackgroundUrl]);

  async function copyCaption() {
    try {
      const text = [
        currentPost?.caption || "",
        Array.isArray(currentPost?.hashtags) ? currentPost.hashtags.join(" ") : "",
      ]
        .filter(Boolean)
        .join("\n\n");
      
      await navigator.clipboard.writeText(text);
      setMessage("Caption copied!");
    } catch {
      setError("Unable to copy caption.");
    }
  }

  async function initialize() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/dashboard/metrics", {
        credentials: "same-origin",
        cache: "no-store",
      });
      const data = await response.json();

      if (!response.ok || !data?.business?.id) {
        throw new Error(data?.error || "Business not found.");
      }

      setBusiness(data.business);
      const existing = await fetchPosts(data.business.id);

      if (existing.length) {
        setPosts(existing);
        setSelectedIndex(existing.length - 1);
      } else {
        setPosts([]);
      }
    } catch (err) {
      console.error("BRANDPOST INIT ERROR:", err);
      setError(err?.message || "Unable to load BrandPost.");
    } finally {
      setLoading(false);
    }
  }

  async function fetchPosts(businessId) {
    const response = await fetch(`/api/brandpost/today?businessId=${businessId}`, {
      credentials: "same-origin",
      cache: "no-store",
    });
    const data = await response.json();
    if (!response.ok || !data?.success) throw new Error(data?.error || "Unable to load posts.");
    return (Array.isArray(data.posts) ? data.posts : []).sort(
      (a, b) => Number(a.postNumber || 1) - Number(b.postNumber || 1)
    );
  }

  async function refreshPosts() {
    if (!business?.id) return;
    try {
      setMessage("");
      setError("");
      const refreshed = await fetchPosts(business.id);
      setPosts(refreshed);
      if (refreshed.length) setSelectedIndex(refreshed.length - 1);
      setMessage("Posts refreshed.");
    } catch (err) {
      setError(err?.message || "Unable to refresh posts.");
    }
  }

  function buildBackgroundUrl(key) {
    if (!key) return "";
    if (/^https?:\/\//i.test(key)) {
      try {
        const url = new URL(key);
        const pathname = url.pathname.replace(/^\/+brandsync-posts\/?/, "");
        return `/api/brandpost/background?key=${encodeURIComponent(pathname)}`;
      } catch {
        return key;
      }
    }
    let cleanKey = String(key).trim().replace(/^\/+/, "");
    if (cleanKey.startsWith("brandsync-posts/")) {
      cleanKey = cleanKey.replace(/^brandsync-posts\//, "");
    }
    return `/api/brandpost/background?key=${encodeURIComponent(cleanKey)}`;
  }

  function loadBackground(post) {
    if (!post?.backgroundR2Key) {
      setBackgroundUrl("");
      setBackgroundLoading(false);
      return;
    }
    const url = buildBackgroundUrl(post.backgroundR2Key);
    setBackgroundLoading(true);
    setBackgroundUrl(url);
    setTimeout(() => setBackgroundLoading(false), 3000); // Failsafe
  }

async function generateNewPost() {
    if (!business?.id) return;
    try {
      setGenerating(true);
      setError("");
      setMessage("");
      
      const response = await fetch("/api/brandpost/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          businessId: business.id,
          postCount: 1,
          regenerate: false,
          regeneratePostNumber: null,
          settings: { footerStyle, overlayOpacity, accentColor: themeColor },
        }),
      });
      
      const data = await response.json();
      if (!response.ok || !data?.success) throw new Error(data?.error || "Post generation failed.");

      // THE FIX IS HERE 👇
      // Instead of fetching from the empty database, push the Mock Post directly into the UI
      setPosts((previousPosts) => {
        const updatedPosts = [...previousPosts, data.post];
        setSelectedIndex(updatedPosts.length - 1); // Auto-select the new post
        return updatedPosts;
      });

      setLocalBackgroundUrl("");
      setCustomBackgroundKey("");
      setMessage(`Post generated successfully.`);
      
    } catch (err) {
      console.error("GENERATE NEW POST ERROR:", err);
      setError(err?.message || "Unable to generate post.");
    } finally {
      setGenerating(false);
    }
  }

  async function regenerateCurrent() {
    if (!business?.id || !currentPost) return;
    try {
      setGenerating(true);
      const response = await fetch("/api/brandpost/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          businessId: business.id,
          postCount: 1,
          regenerate: true,
          regeneratePostNumber: currentPost.postNumber,
          settings: { footerStyle, overlayOpacity, accentColor: themeColor },
        }),
      });
      
      const data = await response.json();
      if (!response.ok || !data?.success) throw new Error(data?.error || "Regeneration failed.");

      // THE FIX IS HERE 👇
      setPosts((previousPosts) => {
        const updatedPosts = [...previousPosts];
        updatedPosts[selectedIndex] = data.post; // Replace the current post with the new mock post
        return updatedPosts;
      });

      setMessage("Post regenerated successfully.");
    } catch (err) {
      setError(err?.message || "Unable to regenerate post.");
    } finally {
      setGenerating(false);
    }
  }

  function applySettings() {
    if (!currentPost) return;
    setMessage("Design settings applied to preview.");
  }

  async function uploadBackground(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const localUrl = URL.createObjectURL(file);
    if (localBackgroundUrl) URL.revokeObjectURL(localBackgroundUrl);
    setLocalBackgroundUrl(localUrl);
    setBackgroundUrl(localUrl);
    setBackgroundLoading(false);

    try {
      setUploading(true);
      setError("");
      setMessage("");

      if (!file.type.startsWith("image/")) throw new Error("Please select an image.");
      if (file.size > 10 * 1024 * 1024) throw new Error("Maximum image size is 10MB.");

      const formData = new FormData();
      formData.append("file", file);
      formData.append("businessId", String(business.id));

      const response = await fetch("/api/brandpost/backgrounds/upload", {
        method: "POST",
        body: formData,
        credentials: "same-origin",
      });
      const data = await response.json();
      if (!response.ok || !data?.success) throw new Error(data?.error || "Background upload failed.");

      const key = data.key || data.r2ObjectKey || "";
      setCustomBackgroundKey(key);

      if (!currentPost) throw new Error("Generate a post before selecting a custom background.");

      setPosts((previous) =>
        previous.map((post, index) =>
          index === selectedIndex ? { ...post, backgroundR2Key: key } : post
        )
      );
      setMessage("Background uploaded and preview updated.");
    } catch (err) {
      setMessage("Your image is visible in the preview, but the server upload failed.");
      setError(err?.message || "Background upload failed.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  async function savePng() {
    if (!posterRef.current || !currentPost?.id) {
      setError("Generate a post first.");
      return;
    }
    try {
      setExporting(true);
      const blob = await toBlob(posterRef.current, {
        cacheBust: true, width: 1080, height: 1080, pixelRatio: 1, backgroundColor: "#ffffff",
      });
      if (!blob) throw new Error("Unable to create PNG.");

      const formData = new FormData();
      formData.append("postId", String(currentPost.id));
      formData.append("file", new File([blob], "brandpost.png", { type: "image/png" }));

      const response = await fetch("/api/brandpost/image/save", {
        method: "POST", body: formData, credentials: "same-origin",
      });
      const data = await response.json();
      if (!response.ok || !data?.success) throw new Error(data?.error || "Unable to save poster.");

      setPosts((previous) =>
        previous.map((post) => post.id === currentPost.id ? { ...post, r2ObjectKey: data.key } : post)
      );
      setMessage("Poster saved successfully.");
    } catch (err) {
      setError(err?.message || "Unable to save poster.");
    } finally {
      setExporting(false);
    }
  }

  async function downloadPng() {
    if (!posterRef.current) return;
    try {
      setExporting(true);
      await document.fonts?.ready;
      const dataUrl = await toPng(posterRef.current, {
        cacheBust: true, width: 1080, height: 1080, pixelRatio: 1, backgroundColor: "#ffffff",
      });
      const link = document.createElement("a");
      link.download = `brandsync-${currentPost?.postDate || "post"}-${currentPost?.postNumber || "new"}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setMessage("PNG downloaded.");
    } catch (err) {
      setError("PNG export failed.");
    } finally {
      setExporting(false);
    }
  }

  async function sharePost() {
    if (!posterRef.current) return;
    try {
      const blob = await toBlob(posterRef.current, {
        cacheBust: true, width: 1080, height: 1080, pixelRatio: 1, backgroundColor: "#ffffff",
      });
      if (!blob) throw new Error("Unable to create PNG.");

      const file = new File([blob], "brandsync-post.png", { type: "image/png" });
      const text = [currentPost?.caption || "", Array.isArray(currentPost?.hashtags) ? currentPost.hashtags.join(" ") : ""].filter(Boolean).join("\n\n");

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: "BrandSync Post", text });
        return;
      }
      await navigator.clipboard.writeText(text);
      setMessage("Caption copied. Download the PNG to share.");
    } catch (err) {
      if (err?.name !== "AbortError") setError(err?.message || "Share failed.");
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 size={34} className="animate-spin text-[#3182ce]" />
      </main>
    );
  }

  return (
    <main className="w-full min-h-screen bg-[#f3f4f6] font-sans flex flex-col overflow-x-hidden">
      
      {/* ================= HEADER ================= */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between shadow-sm gap-4">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-md shrink-0">
            <Sparkles size={16} />
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-semibold text-slate-800 leading-tight">BrandPost Studio</h1>
            <p className="text-[10px] sm:text-[11px] text-slate-500 font-medium">1080 × 1350 px • Auto-scaling</p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0 scrollbar-hide">
          <button onClick={refreshPosts} className="p-2 shrink-0 rounded-md hover:bg-slate-100 text-slate-600">
            <RefreshCw size={18} />
          </button>
          <div className="w-px h-6 bg-slate-200 mx-1 shrink-0 hidden sm:block" />
          <button onClick={sharePost} disabled={!posterRef.current} className="px-3 sm:px-4 py-2 shrink-0 rounded-md hover:bg-slate-100 text-slate-700 text-xs sm:text-sm font-medium flex items-center gap-2">
            <Share2 size={16} /> Share
          </button>
          <button onClick={savePng} disabled={exporting || !currentPost || !posterRef.current} className="px-3 sm:px-4 py-2 shrink-0 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-medium flex items-center gap-2">
            <Save size={16} /> Save
          </button>
          <button onClick={downloadPng} disabled={exporting || !posterRef.current} className="px-4 sm:px-5 py-2 shrink-0 rounded-md bg-[#8b3dff] hover:bg-[#792ee5] text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-sm">
            <Download size={16} /> Download
          </button>
        </div>
      </header>

      

      {/* ================= WORKSPACE ================= */}
      <div className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        
        {/* CENTER ARTBOARD (Canvas Area) - Ordered First on Mobile */}
        <section className="order-1 xl:order-2 flex-1 bg-[#f3f4f6] relative flex flex-col min-h-[450px] xl:overflow-y-auto border-b xl:border-b-0 border-slate-200">
          <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-8 overflow-y-auto">
            <div className="w-full flex justify-center">
              <div 
                ref={previewContainerRef}
                className="relative bg-white shadow-2xl ring-1 ring-black/5"
                style={{ 
                  width: `${previewWidth}px`, 
                  height: `${previewWidth * 1.25}px`,
                  transition: 'width 0.2s, height 0.2s'
                }}
              >
                <div
                  className="absolute left-0 top-0 origin-top-left bg-white"
                  style={{
                    width: "1080px",
                    height: "1350px",
                    transform: `scale(${previewWidth / 1080})`,
                  }}
                >
                  <BrandPostFrame
                    ref={posterRef}
                    backgroundUrl={backgroundUrl}
                    business={business}
                    headline={headline}
                    subtitle={subtitle}
                    cta={cta}
                    design={{ ...design, overlayOpacity }}
                    brandColor={themeColor || business?.brandColor || "#3182ce"}
                    footerStyle={footerStyle}
                    onBackgroundLoad={() => setBackgroundLoading(false)}
                    onBackgroundError={() => {
                      setBackgroundLoading(false);
                      setError("Unable to load background.");
                    }}
                  />
                </div>
              </div>
            </div>

            {backgroundLoading && (
              <div className="absolute inset-0 bg-white/50 backdrop-blur-sm z-10 flex items-center justify-center">
                <div className="bg-white px-4 py-2 rounded-full shadow-lg border border-slate-100 flex items-center gap-2 text-sm font-medium text-slate-700">
                  <Loader2 size={16} className="animate-spin text-blue-600" /> Rendering Canvas...
                </div>
              </div>
            )}
          </div>
        </section>

        {/* LEFT TOOLBAR - Ordered Second on Mobile */}
        <aside className="order-2 xl:order-1 w-full xl:w-[320px] bg-white border-b xl:border-b-0 xl:border-r border-slate-200 xl:overflow-y-auto shrink-0">
          <div className="p-5 sm:p-6 space-y-8">
            
            {/* Generate Tool */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Wand2 size={16} className="text-slate-700" />
                <h3 className="text-sm font-semibold text-slate-800">Generation</h3>
              </div>
              <p className="text-xs text-slate-500 mb-4">Use AI to generate a brand new layout and unique copy tailored for your business.</p>
              <button
                onClick={generateNewPost}
                disabled={generating}
                className="w-full py-2.5 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
              >
                {generating ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
                Generate AI Post
              </button>
            </div>

            <hr className="border-slate-100" />

            {/* Background Tool */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <ImageIcon size={16} className="text-slate-700" />
                <h3 className="text-sm font-semibold text-slate-800">Background</h3>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={regenerateCurrent}
                  disabled={generating || !currentPost}
                  className="py-2.5 rounded-md border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-medium disabled:opacity-50"
                >
                  Shuffle AI Image
                </button>
                <label className="py-2.5 rounded-md bg-blue-50 border border-blue-100 hover:bg-blue-100 text-blue-700 text-xs font-medium flex items-center justify-center gap-2 cursor-pointer">
                  <Upload size={14} /> {uploading ? "Uploading..." : "Upload File"}
                  <input type="file" hidden accept="image/png,image/jpeg,image/webp" onChange={uploadBackground} />
                </label>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Theme & Design Controls */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Palette size={16} className="text-slate-700" />
                <h3 className="text-sm font-semibold text-slate-800">Theme Colors</h3>
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                {MODERN_THEMES.map((theme) => (
                  <button
                    key={theme.name}
                    onClick={() => setThemeColor(theme.value)}
                    className={`w-8 h-8 rounded-full border-2 transition-transform ${themeColor === theme.value ? 'scale-110 border-slate-800' : 'border-transparent shadow-sm'}`}
                    style={{ backgroundColor: theme.value || business?.brandColor || '#e2e8f0' }}
                    title={theme.name}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2 mb-3">
                <SlidersHorizontal size={16} className="text-slate-700" />
                <h3 className="text-sm font-semibold text-slate-800">Overlay Opacity</h3>
              </div>
              <input 
                type="range" 
                min="0" max="100" 
                value={overlayOpacity} 
                onChange={(e) => setOverlayOpacity(Number(e.target.value))}
                className="w-full accent-slate-900 mb-6"
              />

              <div className="flex items-center gap-2 mb-3">
                <LayoutTemplate size={16} className="text-slate-700" />
                <h3 className="text-sm font-semibold text-slate-800">Footer Style</h3>
              </div>
              <div className="space-y-2">
                {FOOTER_STYLES.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setFooterStyle(style.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-md text-xs font-medium flex justify-between items-center ${footerStyle === style.id ? "bg-slate-900 text-white" : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"}`}
                  >
                    {style.name}
                    {footerStyle === style.id && <CheckCircle2 size={14} className="text-white" />}
                  </button>
                ))}
              </div>
              <button onClick={applySettings} className="w-full mt-3 py-2 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium">
                Apply Settings
              </button>
            </div>

          </div>
        </aside>

        {/* RIGHT SIDEBAR (Properties) - Ordered Third on Mobile */}
        <aside className="order-3 w-full xl:w-[320px] bg-white border-l border-slate-200 xl:overflow-y-auto shrink-0 pb-10 xl:pb-0">
          <div className="p-5 sm:p-6 space-y-8">
            
            {/* AI Caption */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-slate-800">AI Copywriter</h3>
                <button onClick={copyCaption} className="text-slate-400 hover:text-slate-700" title="Copy Caption">
                  <Copy size={16} />
                </button>
              </div>
              <div className="p-4 rounded-md bg-slate-50 border border-slate-100 text-xs leading-relaxed text-slate-600 whitespace-pre-wrap max-h-[300px] overflow-y-auto">
                {currentPost?.caption || "Generate a post to see the AI caption here."}
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Business Properties */}
            <div>
              <h3 className="text-sm font-semibold text-slate-800 mb-4">Brand Variables</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Business Name</p>
                  <p className="text-sm font-medium text-slate-800 truncate">{business?.businessName || business?.name || "Your Business"}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">City</p>
                    <p className="text-sm font-medium text-slate-800 truncate">{business?.city || "Location"}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Phone</p>
                    <p className="text-sm font-medium text-slate-800 truncate">{business?.businessPhone || business?.whatsappNumber || "Phone"}</p>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Website</p>
                  <p className="text-sm font-medium text-blue-600 truncate">{business?.websiteUrl || "No website attached"}</p>
                </div>
              </div>
            </div>

          </div>
        </aside>

      </div>
    </main>
  );
}
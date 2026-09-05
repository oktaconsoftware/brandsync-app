"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";
import { Eye, Loader2 } from "lucide-react";

import PublishSection from "./components/PublishSection";
import WebsiteEditor, { ItemModal } from "./components/WebsiteEditor";
import WebsitePreview from "./components/WebsitePreview";
import { deleteWebsiteImage, uploadWebsiteImage } from "./utils/imageCompressor";
import { getYouTubeVideoId } from "./themes/helpers";

export default function WebsiteCardDashboardPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [business, setBusiness] = useState(null);

  // INITIAL LOAD PROTECTION FLAG FOR AUTO-SAVE
  const [isInitialLoaded, setIsInitialLoaded] = useState(false);
  const [autoSaveStatus, setAutoSaveStatus] = useState("idle"); // "idle" | "saving" | "saved" | "error"

  // SECTION STATES FOR REAL TIME PREVIEW
  const [theme, setTheme] = useState("modern");
  const [status, setStatus] = useState("draft");

  const [headerData, setHeaderData] = useState({
    logo: "",
    businessName: "",
    showNavigation: true,
    ctaText: "Contact Us",
    ctaLink: "",
  });

  const [heroData, setHeroData] = useState({
    title: "",
    subtitle: "",
    description: "",
    image: "",
    buttonText: "Explore Services",
    buttonLink: "",
  });

  const [aboutData, setAboutData] = useState({
    title: "",
    description: "",
    imageUrl: "",
  });

  const [instagramData, setInstagramData] = useState({
    enabled: true,
    username: "",
    profileUrl: "",
  });

  const [photosData, setPhotosData] = useState([]);
  const [videosData, setVideosData] = useState([]);

  const [reviewsData, setReviewsData] = useState({
    enabled: true,
    googleReviewUrl: "",
    googleMapsUrl: "",
  });

  const [footerData, setFooterData] = useState({
    description: "",
    phone: "",
    email: "",
    address: "",
    instagram: "",
    facebook: "",
    linkedin: "",
    youtube: "",
  });

  const [items, setItems] = useState([]);

  // ACTIVE TAB IN EDITOR FORM
  const [activeSection, setActiveSection] = useState("theme");

  // MODALS & INPUTS
  const [itemModal, setItemModal] = useState(null); // { type: "service"|"product", item: object|null }
  const [newVideoUrl, setNewVideoUrl] = useState("");
  const [newVideoTitle, setNewVideoTitle] = useState("");

  const isSavingRef = useRef(false);

  // DYNAMIC PUBLIC WEBSITE URL RESOLUTION
  const publicSlug = business?.slug || business?.id || "";
  const publicUrl = useMemo(() => {
    if (typeof window === "undefined" || !publicSlug) return "";
    return `${window.location.origin}/website/${publicSlug}`;
  }, [publicSlug]);

  // LOAD DATA FROM API (STRICTLY READ-ONLY)
  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/websitecard", { cache: "no-store" });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to load website card");
      }

      setBusiness(data.business || null);
      setItems(data.items || []);

      if (data.websiteCard) {
        const c = data.websiteCard;
        setTheme(c.theme || "modern");
        setStatus(c.status || "draft");
        setHeaderData({
          logo: c.headerData?.logo || data.business?.logoUrl || "",
          businessName: c.headerData?.businessName || data.business?.businessName || "",
          showNavigation: c.headerData?.showNavigation !== false,
          ctaText: c.headerData?.ctaText || "Contact Us",
          ctaLink: c.headerData?.ctaLink || "",
        });
        setHeroData({
          title: c.heroData?.title || data.business?.businessName || "Welcome to Our Business",
          subtitle: c.heroData?.subtitle || "Quality Products & Services",
          description: c.heroData?.description || data.business?.description || "",
          image: c.heroData?.image || "",
          buttonText: c.heroData?.buttonText || "Get in Touch",
          buttonLink: c.heroData?.buttonLink || "",
        });
        setAboutData({
          title: c.aboutData?.title || `About ${data.business?.businessName || "Us"}`,
          description: c.aboutData?.description || data.business?.description || "",
          imageUrl: c.aboutData?.imageUrl || c.aboutData?.image || "",
        });
        setInstagramData({
          enabled: c.instagramData?.enabled !== false,
          username: c.instagramData?.username || "",
          profileUrl: c.instagramData?.profileUrl || "",
        });
        setPhotosData(Array.isArray(c.photosData) ? c.photosData : []);
        setVideosData(Array.isArray(c.videosData) ? c.videosData : []);
        setReviewsData({
          enabled: c.reviewsData?.enabled !== false,
          googleReviewUrl: c.reviewsData?.googleReviewUrl || "",
          googleMapsUrl: c.reviewsData?.googleMapsUrl || "",
        });
        setFooterData({
          description: c.footerData?.description || data.business?.description || "",
          phone: c.footerData?.phone || "",
          email: c.footerData?.email || "",
          address: c.footerData?.address || "",
          instagram: c.footerData?.instagram || "",
          facebook: c.footerData?.facebook || "",
          linkedin: c.footerData?.linkedin || "",
          youtube: c.footerData?.youtube || "",
        });
      } else {
        setHeaderData((h) => ({
          ...h,
          businessName: data.business?.businessName || "",
          logo: data.business?.logoUrl || "",
        }));
        setHeroData((hr) => ({
          ...hr,
          title: data.business?.businessName || "Welcome",
          description: data.business?.description || "",
        }));
        setAboutData({
          title: `About ${data.business?.businessName || "Us"}`,
          description: data.business?.description || "",
          imageUrl: "",
        });
        setFooterData((f) => ({
          ...f,
          description: data.business?.description || "",
        }));
      }
    } catch (err) {
      toast.error(err.message || "Could not fetch website data");
    } finally {
      setLoading(false);
      // ENABLE AUTO-SAVE PROTECTION AFTER INITIAL HYDRATION
      setTimeout(() => setIsInitialLoaded(true), 300);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // DEBOUNCED AUTO-SAVE EFFECT (800ms DEBOUNCE WITH OVERLAP PREVENTION)
  useEffect(() => {
    if (!isInitialLoaded) return;

    setAutoSaveStatus("saving");

    const timer = setTimeout(async () => {
      if (isSavingRef.current) return;
      isSavingRef.current = true;

      try {
        const payload = {
          theme,
          headerData,
          heroData,
          aboutData,
          instagramData,
          photosData,
          videosData,
          reviewsData,
          footerData,
          status,
        };

        const res = await fetch("/api/websitecard", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.error || "Auto-save failed");
        }

        setAutoSaveStatus("saved");
      } catch (err) {
        console.error("[AUTO SAVE ERROR]", err);
        setAutoSaveStatus("error");
      } finally {
        isSavingRef.current = false;
      }
    }, 800);

    return () => clearTimeout(timer);
  }, [
    isInitialLoaded,
    theme,
    headerData,
    heroData,
    aboutData,
    instagramData,
    photosData,
    videosData,
    reviewsData,
    footerData,
    status,
  ]);

  // MANUAL SAVE DRAFT BUTTON HANDLER
  const handleSave = async (explicitStatus = status) => {
    setSaving(true);
    setAutoSaveStatus("saving");
    try {
      const payload = {
        theme,
        headerData,
        heroData,
        aboutData,
        instagramData,
        photosData,
        videosData,
        reviewsData,
        footerData,
        status: explicitStatus,
      };

      const res = await fetch("/api/websitecard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save website card");

      setStatus(data.websiteCard.status);
      setAutoSaveStatus("saved");
      toast.success("Website configuration saved! ✨");
    } catch (err) {
      setAutoSaveStatus("error");
      toast.error(err.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  // PUBLISH / UNPUBLISH TOGGLE HANDLER (SAVING LATEST PENDING CHANGES FIRST)
  const handlePublishToggle = async () => {
    const nextStatus = status === "published" ? "draft" : "published";
    setPublishing(true);
    setAutoSaveStatus("saving");
    try {
      const payload = {
        theme,
        headerData,
        heroData,
        aboutData,
        instagramData,
        photosData,
        videosData,
        reviewsData,
        footerData,
        status: nextStatus,
      };

      const res = await fetch("/api/websitecard/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update publish status");

      setStatus(data.status);
      setAutoSaveStatus("saved");
      if (nextStatus === "published") {
        toast.success("Website Published Successfully! 🚀");
      } else {
        toast.success("Website unpublished back to draft.");
      }
    } catch (err) {
      setAutoSaveStatus("error");
      toast.error(err.message || "Action failed");
    } finally {
      setPublishing(false);
    }
  };

  // COPY PUBLIC URL HANDLER
  const handleCopyUrl = () => {
    if (!publicUrl) return;
    navigator.clipboard.writeText(publicUrl);
    toast.success("Website URL copied successfully! 📋");
  };

  // ITEM CRUD HANDLERS (AUTOMATICALLY PERSISTS SERVICES & PRODUCTS)
  const handleSaveItem = async (itemForm) => {
    const method = itemForm.id ? "PUT" : "POST";
    const res = await fetch("/api/websitecard/items", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(itemForm),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to save item");

    toast.success(`${itemForm.type === "product" ? "Product" : "Service"} saved!`);
    await loadData();
  };

  const handleDeleteItem = async (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    try {
      const res = await fetch(`/api/websitecard/items?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete item");

      toast.success("Item deleted");
      await loadData();
    } catch (err) {
      toast.error(err.message || "Delete failed");
    }
  };

  // GALLERY MULTI UPLOAD WITH INDEPENDENT COMPRESSION & AUTO-SAVE
  const handleGalleryUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const toastId = toast.loading(`Processing & compressing ${files.length} photo(s)...`);
    let successCount = 0;
    const uploadedPhotos = [];

    for (const file of files) {
      try {
        const { url, key } = await uploadWebsiteImage(file, "gallery");
        uploadedPhotos.push({
          id: String(Date.now() + Math.random()),
          url,
          key,
          alt: file.name,
          sortOrder: photosData.length + uploadedPhotos.length + 1,
        });
        successCount++;
      } catch (err) {
        toast.error(`Failed to upload ${file.name}: ${err.message}`);
      }
    }

    if (uploadedPhotos.length > 0) {
      setPhotosData((prev) => [...prev, ...uploadedPhotos]);
      toast.success(`${successCount} photo(s) compressed (~50 KB WebP) and uploaded! ✨`, { id: toastId });
    } else {
      toast.dismiss(toastId);
    }
  };

  const handleRemovePhoto = async (photo) => {
    setPhotosData((prev) => prev.filter((p) => p.id !== photo.id));
    if (photo.key) {
      await deleteWebsiteImage(photo.key);
    }
  };

  // YOUTUBE VIDEO ADD/REMOVE
  const handleAddVideo = () => {
    if (!newVideoUrl.trim()) {
      toast.error("Please enter a YouTube video URL");
      return;
    }
    const videoId = getYouTubeVideoId(newVideoUrl);
    if (!videoId) {
      toast.error("Invalid YouTube URL. Please enter a valid YouTube link.");
      return;
    }
    const newVid = {
      id: String(Date.now()),
      youtubeUrl: newVideoUrl.trim(),
      videoId,
      title: newVideoTitle.trim() || "YouTube Video",
      sortOrder: videosData.length + 1,
    };
    setVideosData((prev) => [...prev, newVid]);
    setNewVideoUrl("");
    setNewVideoTitle("");
    toast.success("YouTube video added!");
  };

  const handleRemoveVideo = (id) => {
    setVideosData((prev) => prev.filter((v) => v.id !== id));
  };

  const servicesList = useMemo(() => items.filter((i) => i.type === "service"), [items]);
  const productsList = useMemo(() => items.filter((i) => i.type === "product"), [items]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-[50vh]">
        <Loader2 size={36} className="animate-spin text-[#3956BC] mb-4" />
        <p className="text-xs font-black uppercase tracking-wider text-slate-500">
          Loading Website Builder...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 space-y-6">
      {/* MODAL FOR ITEM CREATION/EDITING */}
      {itemModal && (
        <ItemModal
          item={itemModal.item}
          type={itemModal.type}
          onSave={handleSaveItem}
          onClose={() => setItemModal(null)}
        />
      )}

      {/* TOP DASHBOARD BANNER & PUBLISH CONTROL */}
      <PublishSection
        business={business}
        status={status}
        publicUrl={publicUrl}
        saving={saving}
        publishing={publishing}
        autoSaveStatus={autoSaveStatus}
        onSave={handleSave}
        onPublishToggle={handlePublishToggle}
        onCopyUrl={handleCopyUrl}
      />

      {/* MAIN TWO COLUMN LAYOUT: EDITOR (LEFT) + LIVE PREVIEW (RIGHT) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: CONSOLIDATED SINGLE WEBSITE EDITOR */}
        <div className="lg:col-span-6">
          <WebsiteEditor
            activeSection={activeSection}
            setActiveSection={setActiveSection}
            theme={theme}
            setTheme={setTheme}
            headerData={headerData}
            setHeaderData={setHeaderData}
            heroData={heroData}
            setHeroData={setHeroData}
            aboutData={aboutData}
            setAboutData={setAboutData}
            servicesList={servicesList}
            productsList={productsList}
            setItemModal={setItemModal}
            handleDeleteItem={handleDeleteItem}
            instagramData={instagramData}
            setInstagramData={setInstagramData}
            photosData={photosData}
            handleGalleryUpload={handleGalleryUpload}
            handleRemovePhoto={handleRemovePhoto}
            videosData={videosData}
            newVideoUrl={newVideoUrl}
            setNewVideoUrl={setNewVideoUrl}
            newVideoTitle={newVideoTitle}
            setNewVideoTitle={setNewVideoTitle}
            handleAddVideo={handleAddVideo}
            handleRemoveVideo={handleRemoveVideo}
            reviewsData={reviewsData}
            setReviewsData={setReviewsData}
            footerData={footerData}
            setFooterData={setFooterData}
          />
        </div>

        {/* RIGHT COLUMN: LIVE PREVIEW */}
        <div className="lg:col-span-6 sticky top-6">
          <div className="bg-slate-900 rounded-2xl p-3 mb-3 flex items-center justify-between text-white text-xs font-bold">
            <div className="flex items-center gap-2">
              <Eye size={15} className="text-emerald-400" />
              <span>Live Website Preview</span>
            </div>
            <span className="uppercase tracking-widest text-[10px] text-amber-400 font-black">
              Theme: {theme}
            </span>
          </div>

          <div className="max-h-[82vh] overflow-y-auto rounded-2xl shadow-xl border border-slate-200">
            <WebsitePreview
              theme={theme}
              headerData={headerData}
              heroData={heroData}
              aboutData={aboutData}
              services={servicesList}
              products={productsList}
              instagramData={instagramData}
              photosData={photosData}
              videosData={videosData}
              reviewsData={reviewsData}
              footerData={footerData}
              business={business}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
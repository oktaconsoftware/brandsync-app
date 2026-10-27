"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";
import { ArrowRight, Eye, Globe, Loader2, Save, Trash2 } from "lucide-react";

import PublishSection from "./components/PublishSection";
import WebsiteEditor, { ItemModal } from "./components/WebsiteEditor";
import WebsitePreview from "./components/WebsitePreview";
import DeleteWebsiteModal from "./components/DeleteWebsiteModal";
import { deleteWebsiteImage, uploadWebsiteImage } from "./utils/imageCompressor";
import { DEFAULT_MENU_ITEMS, getYouTubeVideoId } from "./themes/helpers";
import { isValidTheme, getThemeById, THEME_RENDER_MAP } from "./themes/themeRegistry";

export default function WebsiteCardDashboardPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [business, setBusiness] = useState(null);
  const [businessType, setBusinessType] = useState("Service Based");
  const [limits, setLimits] = useState({ products: 0, services: 20 });

  // INITIAL LOAD PROTECTION FLAG FOR AUTO-SAVE
  const [isInitialLoaded, setIsInitialLoaded] = useState(false);
  const [autoSaveStatus, setAutoSaveStatus] = useState("idle"); // "idle" | "saving" | "saved" | "error"
  const isDeletingRef = useRef(false);

  // SECTION STATES FOR REAL TIME PREVIEW & FRESH SETUP FLOW
  const [theme, setTheme] = useState("");
  const [status, setStatus] = useState("draft");
  const [showLogo, setShowLogo] = useState(true);
  const [isSetupMode, setIsSetupMode] = useState(false);
  const [hasCompletedThemeSetup, setHasCompletedThemeSetup] = useState(false);

  const [headerData, setHeaderData] = useState({
    style: "style1",
    logo: "",
    logoDisplayMode: "auto",
    logoAspectRatio: null,
    logoWidth: null,
    logoHeight: null,
    businessName: "",
    showNavigation: true,
    ctaText: "Contact Us",
    ctaLink: "",
    menuItems: DEFAULT_MENU_ITEMS,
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
    heading: "Rate Us on Google",
    subheading: "Your feedback helps us grow and serve our community better.",
    buttonText: "Rate Us on Google",
    reviewUrl: "",
    reviewToken: "",
    googleReviewUrl: "",
    googleMapsUrl: "",
    googlePlaceId: "",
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
  const [previousSection, setPreviousSection] = useState("header");

  // MODALS & INPUTS
  const [itemModal, setItemModal] = useState(null); // { type: "service"|"product", item: object|null }
  const [newVideoUrl, setNewVideoUrl] = useState("");
  const [newVideoTitle, setNewVideoTitle] = useState("");

  const isSavingRef = useRef(false);
  const pendingSaveRef = useRef(false);
  const latestPayloadRef = useRef(null);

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
      setBusinessType(data.businessType || data.business?.businessType || "Service Based");
      setLimits(data.limits || { products: 0, services: 20 });

      const b = data.business || {};
      const defaultAddress = [b.shippingAddress, b.city, b.state, b.shippingPincode].filter(Boolean).join(", ");

      if (data.websiteCard) {
        const c = data.websiteCard;
        const isPublished = c.status === "published";
        const setupDone = Boolean(
          isPublished ||
          c.headerData?.themeSetupCompleted ||
          (b.id && typeof window !== "undefined" && localStorage.getItem(`brandsync_theme_setup_${b.id}`) === "true")
        );

        setTheme(c.theme || (setupDone ? "modern" : ""));
        setStatus(c.status || "draft");
        setIsSetupMode(!setupDone);
        setHasCompletedThemeSetup(setupDone);
        if (!setupDone) {
          setActiveSection("theme");
        } else {
          setActiveSection("header");
        }
        setShowLogo(c.showLogo !== undefined && c.showLogo !== null ? Boolean(c.showLogo) : true);
        setHeaderData({
          style: c.headerData?.style || "style1",
          logo: c.headerData?.logo !== undefined ? (c.headerData?.logo || c.headerData?.logoUrl || "") : (b.logoUrl || ""),
          logoDisplayMode: c.headerData?.logoDisplayMode || "auto",
          logoAspectRatio: c.headerData?.logoAspectRatio || null,
          logoWidth: c.headerData?.logoWidth || null,
          logoHeight: c.headerData?.logoHeight || null,
          businessName: c.headerData?.businessName || b.businessName || "",
          showNavigation: c.headerData?.showNavigation !== false,
          ctaText: c.headerData?.ctaText || "Contact Us",
          ctaLink: c.headerData?.ctaLink || "",
          menuItems: c.headerData?.menuItems ? { ...DEFAULT_MENU_ITEMS, ...c.headerData.menuItems } : DEFAULT_MENU_ITEMS,
        });
        setHeroData({
          style: c.heroData?.style || "style1",
          title: c.heroData?.title || b.businessName || "Welcome to Our Business",
          subtitle: c.heroData?.subtitle || "Quality Products & Services",
          description: c.heroData?.description || b.description || "",
          image: c.heroData?.image !== undefined ? (c.heroData?.image || c.heroData?.imageUrl || "") : (b.logoUrl || ""),
          buttonText: c.heroData?.buttonText || "Get in Touch",
          buttonLink: c.heroData?.buttonLink || "",
        });
        setAboutData({
          style: c.aboutData?.style || "style1",
          title: c.aboutData?.title || (b.businessName ? `About ${b.businessName}` : "About Us"),
          description: c.aboutData?.description || b.description || "",
          imageUrl: c.aboutData?.imageUrl !== undefined ? (c.aboutData?.imageUrl || c.aboutData?.image || "") : (b.logoUrl || ""),
        });
        setInstagramData({
          enabled: c.instagramData?.enabled !== false,
          username: c.instagramData?.username || "",
          profileUrl: c.instagramData?.profileUrl || b.instagramUrl || "",
        });
        
        const initialPhotos = Array.isArray(c.photosData) ? c.photosData : [];
        setPhotosData(initialPhotos);
        setVideosData(Array.isArray(c.videosData) ? c.videosData : []);
        
        setReviewsData({
          enabled: c.reviewsData?.enabled !== false,
          heading: c.reviewsData?.heading || "Rate Us on Google",
          subheading: c.reviewsData?.subheading || "Your feedback helps us grow and serve our community better.",
          buttonText: c.reviewsData?.buttonText || "Rate Us on Google",
          reviewUrl: c.reviewsData?.reviewUrl || data.reviewUrl || (b.reviewToken ? `/review/${b.reviewToken}` : ""),
          reviewToken: c.reviewsData?.reviewToken || data.reviewToken || b.reviewToken || "",
          googleReviewUrl: c.reviewsData?.googleReviewUrl || b.googleReviewUrl || "",
          googleMapsUrl: c.reviewsData?.googleMapsUrl || b.googleMapsUrl || "",
          googlePlaceId: b.googlePlaceId || "",
          isReviewConfigured: Boolean(b.googleReviewUrl || b.googlePlaceId),
        });
        setFooterData({
          description: c.footerData?.description || b.description || "",
          phone: c.footerData?.phone || b.businessPhone || "",
          email: c.footerData?.email || b.emailAddress || "",
          address: c.footerData?.address || defaultAddress || "",
          instagram: c.footerData?.instagram || b.instagramUrl || "",
          facebook: c.footerData?.facebook || b.facebookUrl || "",
          linkedin: c.footerData?.linkedin || "",
          youtube: c.footerData?.youtube || "",
        });
      } else {
        // Initial Website Builder Creation with Business Table Defaults (no DB record yet)
        setTheme("");
        setStatus("draft");
        setIsSetupMode(true);
        setHasCompletedThemeSetup(false);
        setActiveSection("theme");
        setShowLogo(true);
        setHeaderData({
          style: "style1",
          logo: b.logoUrl || "",
          logoDisplayMode: "auto",
          logoAspectRatio: null,
          logoWidth: null,
          logoHeight: null,
          businessName: b.businessName || "",
          showNavigation: true,
          ctaText: "Contact Us",
          ctaLink: "",
          menuItems: DEFAULT_MENU_ITEMS,
        });
        setHeroData({
          style: "style1",
          title: b.businessName || "Welcome to Our Business",
          subtitle: "Quality Products & Services",
          description: b.description || "",
          image: b.logoUrl || "",
          buttonText: "Get in Touch",
          buttonLink: "",
        });
        setAboutData({
          style: "style1",
          title: b.businessName ? `About ${b.businessName}` : "About Us",
          description: b.description || "",
          imageUrl: b.logoUrl || "",
        });
        setInstagramData({
          enabled: true,
          username: "",
          profileUrl: b.instagramUrl || "",
        });
        setPhotosData(b.logoUrl ? [{ id: "default-logo-1", url: b.logoUrl, alt: b.businessName || "Business Logo", sortOrder: 1 }] : []);
        setVideosData([]);
        setReviewsData({
          enabled: true,
          heading: "Rate Us on Google",
          subheading: "Your feedback helps us grow and serve our community better.",
          buttonText: "Rate Us on Google",
          reviewUrl: data.reviewUrl || (b.reviewToken ? `/review/${b.reviewToken}` : ""),
          reviewToken: data.reviewToken || b.reviewToken || "",
          googleReviewUrl: b.googleReviewUrl || "",
          googleMapsUrl: b.googleMapsUrl || "",
          googlePlaceId: b.googlePlaceId || "",
          isReviewConfigured: Boolean(b.googleReviewUrl || b.googlePlaceId),
        });
        setFooterData({
          description: b.description || "",
          phone: b.businessPhone || "",
          email: b.emailAddress || "",
          address: defaultAddress || "",
          instagram: b.instagramUrl || "",
          facebook: b.facebookUrl || "",
          linkedin: "",
          youtube: "",
        });
      }
    } catch (err) {
      toast.error(err.message || "Could not fetch website data");
    } finally {
      setLoading(false);
      // ENABLE AUTO-SAVE PROTECTION AFTER INITIAL HYDRATION
      setTimeout(() => setIsInitialLoaded(true), 300);
    }
  }, []);

  // SYNCHRONIZE WITH QR PANEL REVIEW LINK DIRECTLY
  useEffect(() => {
    let cancelled = false;
    fetch("/api/review-link", { cache: "no-store" })
      .then((res) => res.json())
      .then((json) => {
        if (!cancelled && json?.token) {
          setReviewsData((prev) => ({
            ...prev,
            reviewToken: json.token,
            reviewUrl: `/review/${json.token}`,
          }));
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // RESET WEBSITE STATE TO PRISTINE BUSINESS DEFAULTS
  const resetWebsiteState = useCallback((bizData = business) => {
    const b = bizData || {};
    const defaultAddress = [b.shippingAddress, b.city, b.state, b.shippingPincode].filter(Boolean).join(", ");

    setStatus("draft");
    setTheme("");
    setIsSetupMode(true);
    setHasCompletedThemeSetup(false);
    setActiveSection("theme");
    setShowLogo(true);
    setHeaderData({
      style: "style1",
      logo: b.logoUrl || "",
      logoDisplayMode: "auto",
      logoAspectRatio: null,
      logoWidth: null,
      logoHeight: null,
      businessName: b.businessName || "",
      showNavigation: true,
      ctaText: "Contact Us",
      ctaLink: "",
      menuItems: DEFAULT_MENU_ITEMS,
    });
    setHeroData({
      style: "style1",
      title: b.businessName || "Welcome to Our Business",
      subtitle: "Quality Products & Services",
      description: b.description || "",
      image: b.logoUrl || "",
      buttonText: "Get in Touch",
      buttonLink: "",
    });
    setAboutData({
      style: "style1",
      title: b.businessName ? `About ${b.businessName}` : "About Us",
      description: b.description || "",
      imageUrl: b.logoUrl || "",
    });
    setInstagramData({
      enabled: true,
      username: "",
      profileUrl: b.instagramUrl || "",
    });
    setPhotosData(b.logoUrl ? [{ id: "default-logo-1", url: b.logoUrl, alt: b.businessName || "Business Logo", sortOrder: 1 }] : []);
    setVideosData([]);
    setReviewsData({
      enabled: true,
      heading: "Rate Us on Google",
      subheading: "Your feedback helps us grow and serve our community better.",
      buttonText: "Rate Us on Google",
      reviewUrl: b.reviewUrl || (b.reviewToken ? `/review/${b.reviewToken}` : ""),
      reviewToken: b.reviewToken || "",
      googleReviewUrl: b.googleReviewUrl || "",
      googleMapsUrl: b.googleMapsUrl || "",
      googlePlaceId: b.googlePlaceId || "",
      isReviewConfigured: Boolean(b.googleReviewUrl || b.googlePlaceId),
    });
    setFooterData({
      description: b.description || "",
      phone: b.businessPhone || "",
      email: b.emailAddress || "",
      address: defaultAddress || "",
      instagram: b.instagramUrl || "",
      facebook: b.facebookUrl || "",
      linkedin: "",
      youtube: "",
    });
    setItems([]);
    setActiveSection("theme");
  }, [business]);

  // UNIVERSAL INLINE EDITING DISPATCHER
  const handleInlineUpdate = useCallback((sectionKey, fieldKey, newValue) => {
    if (sectionKey === "heroData" || sectionKey === "hero") {
      setHeroData((prev) => ({ ...prev, [fieldKey]: newValue }));
    } else if (sectionKey === "aboutData" || sectionKey === "about") {
      setAboutData((prev) => ({ ...prev, [fieldKey]: newValue }));
    } else if (sectionKey === "headerData" || sectionKey === "header") {
      setHeaderData((prev) => ({ ...prev, [fieldKey]: newValue }));
    } else if (sectionKey === "reviewsData" || sectionKey === "reviews") {
      setReviewsData((prev) => ({ ...prev, [fieldKey]: newValue }));
    } else if (sectionKey === "footerData" || sectionKey === "footer") {
      setFooterData((prev) => ({ ...prev, [fieldKey]: newValue }));
    } else if (sectionKey === "navLabels") {
      setHeaderData((prev) => ({
        ...prev,
        navLabels: {
          ...(prev?.navLabels || {}),
          [fieldKey]: newValue,
        },
      }));
    } else if (sectionKey === "themeOverrides" || sectionKey.startsWith("themeOverrides")) {
      const explicitTheme = sectionKey.includes(".") ? sectionKey.split(".")[1] : null;
      const rawTheme = explicitTheme || theme || "hospitality-luxury";
      const normalizedTheme =
        THEME_RENDER_MAP?.[String(rawTheme).trim().toLowerCase()] ||
        String(rawTheme).trim().toLowerCase() ||
        "hospitality-luxury";

      setHeaderData((prev) => ({
        ...prev,
        themeOverrides: {
          ...(prev?.themeOverrides || {}),
          [normalizedTheme]: {
            ...(prev?.themeOverrides?.[normalizedTheme] || {}),
            [fieldKey]: newValue,
          },
        },
      }));
    }
  }, [theme]);

  // DEBOUNCED AUTO-SAVE EFFECT (800ms DEBOUNCE WITH QUEUED RETRY & DELETE PREVENTION)
  useEffect(() => {
    if (!isInitialLoaded || isDeletingRef.current || isSetupMode || activeSection === "theme" || !hasCompletedThemeSetup) return;

    setAutoSaveStatus("saving");

    const payload = {
      theme,
      showLogo,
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
    latestPayloadRef.current = payload;

    const timer = setTimeout(async () => {
      if (isDeletingRef.current) return;
      if (isSavingRef.current) {
        pendingSaveRef.current = true;
        return;
      }
      isSavingRef.current = true;

      const executeSave = async (savePayload) => {
        try {
          const res = await fetch("/api/websitecard", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(savePayload),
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
          if (pendingSaveRef.current && !isDeletingRef.current && latestPayloadRef.current) {
            pendingSaveRef.current = false;
            isSavingRef.current = true;
            executeSave(latestPayloadRef.current);
          }
        }
      };

      await executeSave(latestPayloadRef.current || payload);
    }, 800);

    return () => clearTimeout(timer);
  }, [
    isInitialLoaded,
    isSetupMode,
    activeSection,
    hasCompletedThemeSetup,
    theme,
    showLogo,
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

  // SECTION SWITCHER / NAVIGATION HANDLER (NAVIGATING TO THEME TAB OPENS FULL THEME SELECTION SCREEN)
  const handleSelectSection = useCallback((sectionId) => {
    if (sectionId === "theme") {
      setPreviousSection(activeSection !== "theme" ? activeSection : "header");
      setIsSetupMode(true);
      setActiveSection("theme");
    } else {
      setIsSetupMode(false);
      setActiveSection(sectionId);
      setPreviousSection(sectionId);
    }
  }, [activeSection]);

  // RETURN TO EDITOR FROM THEME SELECTION SCREEN
  const handleReturnToEditor = useCallback(() => {
    setIsSetupMode(false);
    setActiveSection(previousSection || "header");
  }, [previousSection]);

  // NEXT STEP HANDLER FROM THEME SELECTION (FRESH SETUP FLOW)
  const handleNextFromTheme = async (explicitTheme) => {
    const candidateTheme = typeof explicitTheme === "string" ? explicitTheme : theme;
    const targetTheme = isValidTheme(candidateTheme) ? candidateTheme : theme;

    if (!isValidTheme(targetTheme)) {
      toast.error("Please select a theme above to continue.");
      return;
    }

    if (targetTheme !== theme) {
      setTheme(targetTheme);
    }

    setIsSetupMode(false);
    setHasCompletedThemeSetup(true);

    if (business?.id && typeof window !== "undefined") {
      try {
        localStorage.setItem(`brandsync_theme_setup_${business.id}`, "true");
      } catch (e) {}
    }

    const updatedHeaderData = {
      ...headerData,
      themeSetupCompleted: true,
    };
    setHeaderData(updatedHeaderData);
    setActiveSection("header");
    toast.success(`Theme "${getThemeById(targetTheme)?.name || targetTheme}" selected! Let's customize your header.`);

    // Persist initial website configuration to database
    setAutoSaveStatus("saving");
    try {
      const payload = {
        theme: targetTheme,
        showLogo,
        headerData: updatedHeaderData,
        heroData,
        aboutData,
        instagramData,
        photosData,
        videosData,
        reviewsData,
        footerData,
        status: status || "draft",
      };

      const res = await fetch("/api/websitecard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to initialize website draft");
      }
      setAutoSaveStatus("saved");
    } catch (err) {
      console.error("[SETUP SAVE ERROR]", err);
      setAutoSaveStatus("error");
    }
  };

  // MANUAL SAVE DRAFT BUTTON HANDLER
  const handleSave = async (explicitStatus = status) => {
    if (typeof document !== "undefined" && document.activeElement && typeof document.activeElement.blur === "function") {
      document.activeElement.blur();
    }
    const isThemeSelectionActive = isSetupMode || activeSection === "theme";
    if (isDeletingRef.current || isThemeSelectionActive || !hasCompletedThemeSetup) {
      if (isThemeSelectionActive || !hasCompletedThemeSetup) {
        toast.error("Please select a theme and click Next to continue.");
      }
      return;
    }
    setSaving(true);
    setAutoSaveStatus("saving");
    try {
      const payload = {
        theme,
        showLogo,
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

  // PUBLISH HANDLER (SAVING LATEST PENDING CHANGES FIRST)
  const handlePublish = async () => {
    if (typeof document !== "undefined" && document.activeElement && typeof document.activeElement.blur === "function") {
      document.activeElement.blur();
    }
    if (isDeletingRef.current || isSetupMode || !hasCompletedThemeSetup) {
      if (isSetupMode || !hasCompletedThemeSetup) {
        toast.error("Please complete theme selection before publishing.");
      }
      return;
    }
    setPublishing(true);
    setAutoSaveStatus("saving");
    try {
      const payload = {
        theme,
        showLogo,
        headerData,
        heroData,
        aboutData,
        instagramData,
        photosData,
        videosData,
        reviewsData,
        footerData,
        status: "published",
      };

      const res = await fetch("/api/websitecard/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to publish website");

      setStatus(data.status || "published");
      setAutoSaveStatus("saved");
      toast.success("Website Published Successfully! 🚀");
    } catch (err) {
      setAutoSaveStatus("error");
      toast.error(err.message || "Publish failed");
    } finally {
      setPublishing(false);
    }
  };

  // PERMANENT DELETE WEBSITE HANDLER
  const handleDeleteWebsite = async () => {
    setDeleting(true);
    isDeletingRef.current = true;
    setIsInitialLoaded(false);
    setAutoSaveStatus("idle");

    try {
      const res = await fetch("/api/websitecard", {
        method: "DELETE",
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to delete website");
      }

      if (business?.id && typeof window !== "undefined") {
        try {
          localStorage.removeItem(`brandsync_theme_setup_${business.id}`);
        } catch (e) {}
      }

      // Reset all editor section states back to pristine business defaults
      resetWebsiteState();
      setIsSetupMode(true);
      setHasCompletedThemeSetup(false);
      setTheme("");
      setActiveSection("theme");
      setIsDeleteModalOpen(false);
      toast.success("Website and all uploaded assets deleted permanently! 🗑️");
    } catch (err) {
      isDeletingRef.current = false;
      throw err;
    } finally {
      setDeleting(false);
      setTimeout(() => {
        isDeletingRef.current = false;
        setIsInitialLoaded(true);
      }, 600);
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
      const itemToDelete = servicesList.find((s) => s.id === id) || productsList.find((p) => p.id === id);
      const res = await fetch(`/api/websitecard/items?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete item");

      if (itemToDelete?.imageUrl) {
        try {
          await deleteWebsiteImage(itemToDelete.imageUrl);
        } catch (r2Err) {
          console.warn("Could not delete item image from R2:", r2Err);
        }
      }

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
    const photoKeyOrUrl = photo.key || photo.url;
    if (!photoKeyOrUrl) {
      setPhotosData((prev) => prev.filter((p) => p.id !== photo.id));
      return;
    }
    const toastId = toast.loading("Deleting gallery photo from Cloudflare R2...");
    try {
      await deleteWebsiteImage(photoKeyOrUrl);
      setPhotosData((prev) => prev.filter((p) => p.id !== photo.id));
      toast.success("Gallery photo deleted from R2! 🗑️", { id: toastId });
    } catch (err) {
      toast.error(err.message || "Failed to delete photo from R2", { id: toastId });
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
    <div className="max-w-7xl mx-auto px-3 sm:px-6 pb-20 space-y-4 sm:space-y-6">
      {/* MODAL FOR ITEM CREATION/EDITING */}
      {itemModal && (
        <ItemModal
          item={itemModal.item}
          type={itemModal.type}
          onSave={handleSaveItem}
          onClose={() => setItemModal(null)}
        />
      )}

      {/* MODAL FOR PERMANENT WEBSITE DELETION */}
      <DeleteWebsiteModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirmDelete={handleDeleteWebsite}
        isDeleting={deleting}
        businessName={business?.businessName}
      />

      {/* TOP DASHBOARD BANNER & PUBLISH / DELETE CONTROL */}
      <PublishSection
        business={business}
        status={status}
        publicUrl={publicUrl}
        saving={saving}
        publishing={publishing}
        deleting={deleting}
        autoSaveStatus={autoSaveStatus}
        isSetupMode={isSetupMode || activeSection === "theme"}
        onSave={handleSave}
        onPublish={handlePublish}
        onDeleteClick={() => setIsDeleteModalOpen(true)}
        onCopyUrl={handleCopyUrl}
      />

      {/* GLOBAL VERTICAL WEBSITE BUILDER LAYOUT FOR ALL TABS */}
      <div className="w-full space-y-6 sm:space-y-8">
        {/* CURRENT TAB EDITING CONTAINER */}
        <div className="w-full">
          <WebsiteEditor
            activeSection={activeSection}
            setActiveSection={handleSelectSection}
            theme={theme}
            setTheme={setTheme}
            showLogo={showLogo}
            setShowLogo={setShowLogo}
            headerData={headerData}
            setHeaderData={setHeaderData}
            heroData={heroData}
            setHeroData={setHeroData}
            aboutData={aboutData}
            setAboutData={setAboutData}
            businessType={businessType}
            limits={limits}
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
            business={business}
            isSetupMode={isSetupMode || activeSection === "theme"}
            hasCompletedThemeSetup={hasCompletedThemeSetup}
            onReturnToEditor={handleReturnToEditor}
            onNextFromTheme={handleNextFromTheme}
          />
        </div>

        {/* UNIFIED LIVE WEBSITE PREVIEW (HIDDEN COMPLETELY DURING THEME SELECTION SCREEN) */}
        {!(isSetupMode || activeSection === "theme") && (
          <div className="w-full pt-4 border-t border-slate-200/90 space-y-3">
            {/* Live Preview Full-Width Canvas */}
            <div className="w-full rounded-2xl shadow-xl border border-slate-200 overflow-hidden bg-white relative">
              <WebsitePreview
                theme={theme}
                showLogo={showLogo}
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
                isEditor={true}
                onUpdateField={handleInlineUpdate}
              />
            </div>
          </div>
        )}
      </div>

    
    </div>
  );
}
"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  ExternalLink,
  Globe,
  ImagePlus,
  Info,
  Instagram,
  Loader2,
  MessageCircle,
  Palette,
  Pencil,
  Plus,
  Save,
  ShoppingBag,
  Star,
  Trash2,
  X,
  Youtube,
  Zap,
} from "lucide-react";

import { deleteWebsiteImage, uploadWebsiteImage } from "../utils/imageCompressor";
import { formatPrice } from "../themes/helpers";
import { isValidTheme, getThemeById } from "../themes/themeRegistry";
import ThemeGallery from "./ThemeGallery";



export function StyleSelector({ label, selectedStyle, onSelectStyle, options }) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-wider font-black text-slate-400 mb-2">
        {label}
      </label>
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
        {options.map((opt) => {
          const isSelected = (selectedStyle || "style1") === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelectStyle(opt.id)}
              className={`p-1.5 rounded-xl border text-center transition flex flex-col items-center justify-between min-h-[72px] ${isSelected
                ? "border-[#3956BC] bg-blue-50/80 ring-2 ring-[#3956BC]/20 text-[#3956BC]"
                : "border-slate-200 bg-white hover:border-slate-300 text-slate-600"
                }`}
            >
              <div className="w-full h-7 bg-slate-100 rounded-lg p-1 flex items-center justify-center relative overflow-hidden border border-slate-200/60">
                {opt.iconType === "left-text" && (
                  <div className="w-full flex gap-1 items-center">
                    <div className="w-1/2 space-y-0.5">
                      <div className="h-1 bg-slate-400 rounded w-full" />
                      <div className="h-0.5 bg-slate-300 rounded w-2/3" />
                    </div>
                    <div className="w-1/2 h-4 bg-[#3956BC]/40 rounded" />
                  </div>
                )}
                {opt.iconType === "left-image" && (
                  <div className="w-full flex gap-1 items-center">
                    <div className="w-1/2 h-4 bg-[#3956BC]/40 rounded" />
                    <div className="w-1/2 space-y-0.5">
                      <div className="h-1 bg-slate-400 rounded w-full" />
                      <div className="h-0.5 bg-slate-300 rounded w-2/3" />
                    </div>
                  </div>
                )}
                {opt.iconType === "centered" && (
                  <div className="w-full flex flex-col items-center gap-0.5">
                    <div className="w-2/3 h-2.5 bg-[#3956BC]/40 rounded" />
                    <div className="h-1 bg-slate-400 rounded w-3/4" />
                  </div>
                )}
                {opt.iconType === "full-bg" && (
                  <div className="w-full h-full bg-[#3956BC]/30 rounded flex items-center justify-center">
                    <div className="h-1 bg-white rounded w-2/3" />
                  </div>
                )}
                {opt.iconType === "split-card" && (
                  <div className="w-full h-full relative flex items-center justify-center">
                    <div className="absolute inset-0 bg-slate-300/60 rounded" />
                    <div className="relative z-10 w-3/4 h-4 bg-white border border-[#3956BC] rounded p-0.5">
                      <div className="h-0.5 bg-[#3956BC] rounded w-1/2" />
                    </div>
                  </div>
                )}
              </div>
              <span className="text-[9px] font-bold tracking-tight truncate w-full mt-1">
                {opt.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

const HERO_LAYOUT_OPTIONS = [
  { id: "style1", name: "Style 1", iconType: "left-text" },
  { id: "style2", name: "Style 2", iconType: "left-image" },
  { id: "style3", name: "Style 3", iconType: "centered" },
  { id: "style4", name: "Style 4", iconType: "full-bg" },
  { id: "style5", name: "Style 5", iconType: "split-card" },
];

const ABOUT_LAYOUT_OPTIONS = [
  { id: "style1", name: "Style 1", iconType: "left-text" },
  { id: "style2", name: "Style 2", iconType: "left-image" },
  { id: "style3", name: "Style 3", iconType: "centered" },
  { id: "style4", name: "Style 4", iconType: "full-bg" },
  { id: "style5", name: "Style 5", iconType: "split-card" },
];

const HEADER_LAYOUT_OPTIONS = [
  { id: "style1", name: "Classic", iconType: "left-text" },
  { id: "style2", name: "Centered", iconType: "centered" },
  { id: "style3", name: "Brand + CTA", iconType: "left-text" },
  { id: "style4", name: "Minimal", iconType: "left-text" },
  { id: "style5", name: "Premium Pill", iconType: "split-card" },
  { id: "style6", name: "Centered Split", iconType: "centered" },
];

export function Input({ label, value, onChange, placeholder = "", type = "text" }) {
  return (
    <div>
      {label && (
        <label className="block text-[10px] uppercase tracking-wider font-black text-slate-400 mb-1.5">
          {label}
        </label>
      )}
      <input
        type={type}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#3956BC] focus:ring-2 focus:ring-[#3956BC]/15 text-slate-800"
      />
    </div>
  );
}

export function Textarea({ label, value, onChange, placeholder = "", rows = 3 }) {
  return (
    <div>
      {label && (
        <label className="block text-[10px] uppercase tracking-wider font-black text-slate-400 mb-1.5">
          {label}
        </label>
      )}
      <textarea
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none resize-none transition focus:border-[#3956BC] focus:ring-2 focus:ring-[#3956BC]/15 text-slate-800"
      />
    </div>
  );
}

export function SectionCard({ title, description, children, action }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-700">
            {title}
          </h3>
          {description && (
            <p className="text-[11px] text-slate-400 mt-0.5">{description}</p>
          )}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

export function Toggle({ label, value, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!value)}
      className="w-full flex items-center justify-between py-1 text-left"
    >
      <span className="text-xs font-bold text-slate-700">{label}</span>
      <span
        className={`relative inline-block w-10 h-5 rounded-full transition ${value ? "bg-emerald-500" : "bg-slate-300"
          }`}
      >
        <span
          className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${value ? "left-5" : "left-0.5"
            }`}
        />
      </span>
    </button>
  );
}

export function LogoDisplayModeSelector({ value = "auto", onChange }) {
  const options = [
    { id: "auto", label: "Auto" },
    { id: "logo_and_name", label: "Logo + Name" },
    { id: "logo_only", label: "Logo Only" },
    { id: "name_only", label: "Name Only" },
  ];

  return (
    <div>
      <label className="block text-[10px] uppercase tracking-wider font-black text-slate-400 mb-1.5">
        Logo Display Mode
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {options.map((opt) => {
          const isSelected = (value || "auto") === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChange(opt.id)}
              className={`p-2 sm:py-2.5 sm:px-3 rounded-xl border text-center transition flex items-center justify-center min-h-[42px] ${
                isSelected
                  ? "border-[#3956BC] bg-blue-50/80 ring-2 ring-[#3956BC]/20 text-[#3956BC] font-bold shadow-2xs"
                  : "border-slate-200 bg-white hover:border-slate-300 text-slate-600 font-medium"
              }`}
            >
              <span className="text-[11px] sm:text-xs leading-tight">{opt.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}


export function SingleImageUploader({ label, value, onChange, folder = "general" }) {
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleFile = async (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file");
      return;
    }
    const oldUrl = value;
    setUploading(true);
    const toastId = toast.loading("Compressing & uploading image...");
    try {
      const uploadRes = await uploadWebsiteImage(file, folder);
      onChange(uploadRes.url, {
        width: uploadRes.width,
        height: uploadRes.height,
        aspectRatio: uploadRes.aspectRatio,
      });
      toast.success("Image uploaded (~50 KB WebP)! ✨", { id: toastId });

      if (oldUrl) {
        try {
          await deleteWebsiteImage(oldUrl);
        } catch (delErr) {
          console.warn("Could not delete old R2 image on replace:", delErr);
        }
      }
    } catch (err) {
      toast.error(err.message || "Failed to upload image", { id: toastId });
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = async () => {
    if (!value) return;
    setDeleting(true);
    const toastId = toast.loading("Deleting image from Cloudflare R2...");
    try {
      await deleteWebsiteImage(value);
      onChange("", { width: null, height: null, aspectRatio: null });
      toast.success("Image permanently deleted from R2! 🗑️", { id: toastId });
    } catch (err) {
      toast.error(err.message || "Failed to delete image from R2", { id: toastId });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      {label && (
        <label className="block text-[10px] uppercase tracking-wider font-black text-slate-400 mb-1.5">
          {label}
        </label>
      )}
      {value ? (
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 bg-slate-50 border border-slate-200 p-2.5 rounded-2xl">
          <div className="w-16 h-16 rounded-xl border border-slate-200 overflow-hidden bg-white shrink-0 shadow-xs">
            <img src={value} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-xl shadow-2xs hover:bg-slate-100 cursor-pointer transition">
              {uploading ? (
                <Loader2 size={13} className="animate-spin text-[#3956BC]" />
              ) : (
                <ImagePlus size={13} className="text-[#3956BC]" />
              )}
              <span>{uploading ? "Uploading..." : "Change Image"}</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                disabled={uploading || deleting}
                onChange={(e) => handleFile(e.target.files?.[0])}
              />
            </label>
            <button
              type="button"
              disabled={deleting || uploading}
              onClick={handleRemove}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 border border-rose-200 text-rose-600 text-xs font-bold rounded-xl shadow-2xs hover:bg-rose-100 transition disabled:opacity-50"
            >
              {deleting ? (
                <Loader2 size={13} className="animate-spin text-rose-600" />
              ) : (
                <Trash2 size={13} className="text-rose-500" />
              )}
              <span>{deleting ? "Deleting..." : "Remove Image"}</span>
            </button>
          </div>
        </div>
      ) : (
        <label className="w-full h-16 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/50 flex items-center justify-center gap-2 cursor-pointer hover:border-[#3956BC] hover:bg-blue-50/30 transition text-slate-500 p-3">
          {uploading ? (
            <Loader2 size={18} className="animate-spin text-[#3956BC]" />
          ) : (
            <>
              <ImagePlus size={18} className="text-[#3956BC]" />
              <span className="text-xs font-bold text-slate-700">Upload Image</span>
            </>
          )}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            disabled={uploading}
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
        </label>
      )}
    </div>
  );
}

export function Modal({ title, children, onClose }) {
  return (
    <div
      className="fixed inset-0 z-[500] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between">
          <h2 className="font-black text-slate-900 text-base">{title}</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-6 space-y-4">{children}</div>
      </div>
    </div>
  );
}

export function ItemModal({ item, type, onSave, onClose }) {
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    id: item?.id,
    type: type || item?.type || "service",
    title: item?.title || "",
    description: item?.description || "",
    price: item?.price || "",
    imageUrl: item?.imageUrl || "",
    isActive: item?.isActive !== false,
    sortOrder: item?.sortOrder || 0,
  });

  const update = (key, val) => setForm((c) => ({ ...c, [key]: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error(`${form.type === "product" ? "Product" : "Service"} title is required`);
      return;
    }
    setSaving(true);
    try {
      await onSave(form);
      onClose();
    } catch (err) {
      toast.error(err.message || "Failed to save item");
    } finally {
      setSaving(false);
    }
  };

  const isProduct = form.type === "product";

  return (
    <Modal
      title={item ? `Edit ${isProduct ? "Product" : "Service"}` : `Add New ${isProduct ? "Product" : "Service"}`}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label={`${isProduct ? "Product" : "Service"} Title *`}
          value={form.title}
          onChange={(v) => update("title", v)}
          placeholder={isProduct ? "e.g., Silk Sari Collection" : "e.g., Full Hair Styling"}
        />

        <Textarea
          label="Description"
          value={form.description}
          onChange={(v) => update("description", v)}
          placeholder="Describe item features, specifications or package details..."
          rows={3}
        />

        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Price (Optional)"
            value={form.price}
            onChange={(v) => update("price", v)}
            placeholder="e.g. 1499 or Contact for Price"
          />
          <Input
            label="Sort Order"
            type="number"
            value={form.sortOrder}
            onChange={(v) => update("sortOrder", Number(v))}
            placeholder="0"
          />
        </div>

        <SingleImageUploader
          label={`${isProduct ? "Product" : "Service"} Image`}
          value={form.imageUrl}
          onChange={(url) => update("imageUrl", url)}
          folder={isProduct ? "products" : "services"}
        />

        <Toggle
          label="Show item on website"
          value={form.isActive}
          onChange={(v) => update("isActive", v)}
        />

        <div className="pt-2 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-xl bg-[#3956BC] text-white text-xs font-black flex items-center gap-2 hover:bg-blue-700 transition disabled:opacity-50"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            Save {isProduct ? "Product" : "Service"}
          </button>
        </div>
      </form>
    </Modal>
  );
}


export default function WebsiteEditor({
  activeSection,
  setActiveSection,
  theme,
  setTheme,
  showLogo = true,
  setShowLogo = () => {},
  headerData,
  setHeaderData,
  heroData,
  setHeroData,
  aboutData,
  setAboutData,
  businessType = "Service Based",
  limits = { products: 0, services: 20 },
  servicesList = [],
  productsList = [],
  setItemModal,
  handleDeleteItem,
  instagramData,
  setInstagramData,
  photosData,
  handleGalleryUpload,
  handleRemovePhoto,
  videosData,
  newVideoUrl,
  setNewVideoUrl,
  newVideoTitle,
  setNewVideoTitle,
  handleAddVideo,
  handleRemoveVideo,
  reviewsData,
  setReviewsData,
  footerData,
  setFooterData,
  business = {},
  isSetupMode = false,
  hasCompletedThemeSetup = false,
  onReturnToEditor,
  onNextFromTheme,
}) {
  const serviceLimit = limits?.services ?? 20;
  const productLimit = limits?.products ?? 0;
  const isServiceAllowed = serviceLimit > 0 || servicesList.length > 0;
  const isProductAllowed = productLimit > 0 || productsList.length > 0;

  const handleAddServiceClick = () => {
    if (serviceLimit <= 0) {
      toast.error("Services are not allowed for your business type");
      return;
    }
    if (servicesList.length >= serviceLimit) {
      toast.error(`Maximum ${serviceLimit} services allowed for your business type`);
      return;
    }
    setItemModal({ type: "service", item: null });
  };

  const handleAddProductClick = () => {
    if (productLimit <= 0) {
      toast.error("Products are not allowed for your business type");
      return;
    }
    if (productsList.length >= productLimit) {
      toast.error(`Maximum ${productLimit} products allowed for your business type`);
      return;
    }
    setItemModal({ type: "product", item: null });
  };

  const offeringsTabLabel =
    productLimit > 0 && serviceLimit === 0
      ? "Products"
      : serviceLimit > 0 && productLimit === 0
        ? "Services"
        : "Services & Products";

  const previewData = {
    showLogo,
    headerData,
    heroData,
    aboutData,
    services: servicesList,
    products: productsList,
    instagramData,
    photosData,
    videosData,
    reviewsData,
    footerData,
    business,
  };

  return (
    <div className="space-y-6">
      {/* SECTION SELECTION TABS - HORIZONTALLY SCROLLABLE ON MOBILE (OMITTED DURING THEME SETUP MODE) */}
      {!isSetupMode && (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-2 shadow-xs overflow-x-auto">
          <div className="flex items-center gap-1.5 min-w-max">
            {[
              { id: "theme", label: "Theme", icon: Palette },
              { id: "header", label: "Header", icon: Globe },
              { id: "hero", label: "Hero", icon: Zap },
              { id: "about", label: "About Us", icon: Info },
              { id: "offerings", label: offeringsTabLabel, icon: ShoppingBag },
              { id: "instagram", label: "Instagram", icon: Instagram },
              { id: "photos", label: "Photos", icon: ImagePlus },
              { id: "videos", label: "YouTube", icon: Youtube },
              { id: "reviews", label: "Reviews", icon: Star },
              { id: "footer", label: "Footer", icon: MessageCircle },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeSection === tab.id;

              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  onClick={() => setActiveSection(tab.id)}
                  title={tab.label}
                  className={`px-3 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition ${
                    isActive
                      ? "bg-[#3956BC] text-white shadow-xs"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <Icon size={14} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 1. PREMIUM THEME GALLERY SECTION */}
      {activeSection === "theme" && (
        <div className="space-y-4">
          <ThemeGallery
            selectedTheme={theme}
            onSelectTheme={setTheme}
            onConfirmTheme={onNextFromTheme}
            previewData={previewData}
            isSetupMode={isSetupMode}
          />

          {/* NEXT / RETURN ACTION CARD */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-800">
                  {isValidTheme(theme) ? (
                    <>
                      Selected Theme:{" "}
                      <span className="text-[#3956BC] font-black uppercase tracking-wide">
                        {getThemeById(theme)?.name || theme}
                      </span>
                    </>
                  ) : (
                    <span className="text-amber-600 font-semibold">
                      Please select a theme above to continue
                    </span>
                  )}
                </span>
                {isValidTheme(theme) && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-200/60">
                    <Check size={10} /> Selected
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-500">
                {hasCompletedThemeSetup
                  ? "Click Select Theme on any card or Next below to apply and return to editor."
                  : "Click Next to proceed to Header settings and display your live website preview."}
              </p>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              {hasCompletedThemeSetup && onReturnToEditor && (
                <button
                  type="button"
                  id="theme-back-to-editor-btn"
                  onClick={onReturnToEditor}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl font-bold text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Back to Editor</span>
                </button>
              )}
              <button
                type="button"
                id="theme-next-step-btn"
                onClick={onNextFromTheme}
                disabled={!isValidTheme(theme)}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl font-bold text-xs bg-[#3956BC] hover:bg-blue-700 text-white shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-[#3956BC] disabled:hover:shadow-none"
              >
                <span>{hasCompletedThemeSetup ? "Apply & Go to Header" : "Next: Header Settings"}</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. HEADER SECTION */}
      {activeSection === "header" && (
        <SectionCard title="Header Section Configuration" description="Select header layout style, logo, menu items & CTA button">
          <StyleSelector
            label="Header Layout Style"
            selectedStyle={headerData.style || "style1"}
            onSelectStyle={(st) => setHeaderData((c) => ({ ...c, style: st }))}
            options={HEADER_LAYOUT_OPTIONS}
          />
          <SingleImageUploader
            label="Business Logo"
            value={headerData.logo}
            onChange={(url, meta) =>
              setHeaderData((c) => ({
                ...c,
                logo: url,
                logoAspectRatio: meta?.aspectRatio ?? c.logoAspectRatio,
                logoWidth: meta?.width ?? c.logoWidth,
                logoHeight: meta?.height ?? c.logoHeight,
              }))
            }
            folder="logo"
          />
          <Toggle
            label="Show Logo"
            value={showLogo}
            onChange={setShowLogo}
          />
          <LogoDisplayModeSelector
            value={headerData.logoDisplayMode || "auto"}
            onChange={(mode) => setHeaderData((c) => ({ ...c, logoDisplayMode: mode }))}
          />
          <Input
            label="Business Name in Header"
            value={headerData.businessName}
            onChange={(val) => setHeaderData((c) => ({ ...c, businessName: val }))}
            placeholder="Business Name"
          />
          <Toggle
            label="Show Navigation Links in Header"
            value={headerData.showNavigation}
            onChange={(val) => setHeaderData((c) => ({ ...c, showNavigation: val }))}
          />

          {headerData.showNavigation !== false && (
            <div className="pt-3 border-t border-slate-100 space-y-3">
              <div className="flex items-center justify-between">
                <label className="block text-[10px] uppercase tracking-wider font-black text-slate-400">
                  Navigation Menu Management
                </label>
                <span className="text-[10px] font-bold text-slate-400">
                  Enable or disable menu items
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-slate-50/80 p-3 rounded-xl border border-slate-200/80">
                {[
                  { key: "home", label: "Home" },
                  { key: "about", label: "About Us" },
                  { key: "products", label: "Products", disabled: !isProductAllowed, note: !isProductAllowed ? "(Not allowed for business)" : "" },
                  { key: "services", label: "Services", disabled: !isServiceAllowed, note: !isServiceAllowed ? "(Not allowed for business)" : "" },
                  { key: "instagram", label: "Instagram" },
                  { key: "photos", label: "Photos" },
                  { key: "youtube", label: "YouTube" },
                  { key: "reviews", label: "Reviews" },
                  { key: "contact", label: "Contact" },
                ].map((item) => {
                  const menuItems = headerData.menuItems || {};
                  const isChecked = menuItems[item.key] ?? true;

                  const handleMenuItemToggle = (newVal) => {
                    setHeaderData((prev) => ({
                      ...prev,
                      menuItems: {
                        ...(prev.menuItems || {
                          home: true,
                          about: true,
                          products: true,
                          services: true,
                          instagram: true,
                          photos: true,
                          youtube: true,
                          reviews: true,
                          contact: true,
                        }),
                        [item.key]: newVal,
                      },
                    }));
                  };

                  return (
                    <div
                      key={item.key}
                      className={`flex items-center justify-between px-3 py-2 bg-white rounded-lg border border-slate-200/80 shadow-2xs ${
                        item.disabled ? "opacity-60" : ""
                      }`}
                    >
                      <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                        {item.label}
                        {item.note && <span className="text-[10px] text-slate-400 font-normal">{item.note}</span>}
                      </span>
                      <button
                        type="button"
                        disabled={item.disabled}
                        onClick={() => handleMenuItemToggle(!isChecked)}
                        className="relative inline-block w-8 h-4 rounded-full transition"
                      >
                        <span
                          className={`absolute inset-0 rounded-full transition-colors ${
                            isChecked && !item.disabled ? "bg-emerald-500" : "bg-slate-300"
                          }`}
                        />
                        <span
                          className={`absolute top-0.5 w-3 h-3 bg-white rounded-full shadow transition-all ${
                            isChecked && !item.disabled ? "left-[17px]" : "left-0.5"
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="CTA Button Text"
              value={headerData.ctaText}
              onChange={(val) => setHeaderData((c) => ({ ...c, ctaText: val }))}
              placeholder="e.g. Contact Us"
            />
            <Input
              label="CTA Button Link"
              value={headerData.ctaLink}
              onChange={(val) => setHeaderData((c) => ({ ...c, ctaLink: val }))}
              placeholder="https://..."
            />
          </div>
        </SectionCard>
      )}

      {/* 3. HERO SECTION */}
      {activeSection === "hero" && (
        <SectionCard title="Hero Section Configuration" description="Main banner title, subtitle, description & hero image">
          <StyleSelector
            label="Hero Layout / Select Style"
            selectedStyle={heroData.style || "style1"}
            onSelectStyle={(st) => setHeroData((c) => ({ ...c, style: st }))}
            options={HERO_LAYOUT_OPTIONS}
          />
          <Input
            label="Hero Title"
            value={heroData.title}
            onChange={(val) => setHeroData((c) => ({ ...c, title: val }))}
            placeholder="e.g. Transforming Brands with Creativity"
          />
          <Input
            label="Hero Subtitle"
            value={heroData.subtitle}
            onChange={(val) => setHeroData((c) => ({ ...c, subtitle: val }))}
            placeholder="e.g. Premium Business Solutions"
          />
          <Textarea
            label="Hero Description"
            value={heroData.description}
            onChange={(val) => setHeroData((c) => ({ ...c, description: val }))}
            placeholder="Explain what your business offers..."
            rows={3}
          />
          <SingleImageUploader
            label="Hero Background Image"
            value={heroData.image}
            onChange={(url) => setHeroData((c) => ({ ...c, image: url }))}
            folder="hero"
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Hero Button Text"
              value={heroData.buttonText}
              onChange={(val) => setHeroData((c) => ({ ...c, buttonText: val }))}
              placeholder="e.g. Explore Now"
            />
            <Input
              label="Hero Button Link"
              value={heroData.buttonLink}
              onChange={(val) => setHeroData((c) => ({ ...c, buttonLink: val }))}
              placeholder="https://..."
            />
          </div>
        </SectionCard>
      )}

      {/* 4. ABOUT US SECTION */}
      {activeSection === "about" && (
        <SectionCard
          title="About Us Section Configuration"
          description="Manage About Us section title, detailed story, and featured image"
        >
          <StyleSelector
            label="About Us Layout / Select Style"
            selectedStyle={aboutData?.style || "style1"}
            onSelectStyle={(st) => setAboutData((c) => ({ ...c, style: st }))}
            options={ABOUT_LAYOUT_OPTIONS}
          />
          <Input
            label="About Us Title"
            value={aboutData?.title}
            onChange={(val) => setAboutData((c) => ({ ...c, title: val }))}
            placeholder="e.g. About Our Business"
          />
          <Textarea
            label="About Us Description"
            value={aboutData?.description}
            onChange={(val) => setAboutData((c) => ({ ...c, description: val }))}
            placeholder="Describe your brand, values, mission, or history..."
            rows={5}
          />
          <SingleImageUploader
            label="About Us Image"
            value={aboutData?.imageUrl}
            onChange={(url) => setAboutData((c) => ({ ...c, imageUrl: url }))}
            folder="about"
          />
        </SectionCard>
      )}

      {/* 5. SERVICES / PRODUCTS SECTION */}
      {activeSection === "offerings" && (
        <div className="space-y-6">
          {/* SERVICES LIST */}
          {isServiceAllowed && (
            <SectionCard
              title={`Services (${servicesList.length}/${serviceLimit})`}
              description={`Manage services offered by your business (Max limit: ${serviceLimit})`}
              action={
                serviceLimit > 0 && (
                  <button
                    onClick={handleAddServiceClick}
                    disabled={servicesList.length >= serviceLimit}
                    className="px-3 py-1.5 rounded-lg bg-[#3956BC] text-white text-xs font-bold flex items-center gap-1.5 hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus size={14} /> Add Service
                  </button>
                )
              }
            >
              {servicesList.length === 0 ? (
                <p className="text-xs text-slate-400 italic py-2 text-center">No services added yet.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {servicesList.map((s) => (
                    <div key={s.id} className="p-3 rounded-xl border border-slate-200 flex items-center justify-between bg-slate-50/50">
                      <div className="flex items-center gap-3">
                        {s.imageUrl && <img src={s.imageUrl} alt="" className="w-10 h-10 object-cover rounded-lg" />}
                        <div>
                          <p className="text-xs font-bold text-slate-800">{s.title}</p>
                          {s.price && <p className="text-[10px] text-[#3956BC] font-bold">{formatPrice(s.price)}</p>}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setItemModal({ type: "service", item: s })}
                          className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-white rounded-lg transition"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => handleDeleteItem(s.id, s.title)}
                          className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </SectionCard>
          )}

          {/* PRODUCTS LIST */}
          {isProductAllowed && (
            <SectionCard
              title={`Products (${productsList.length}/${productLimit})`}
              description={`Manage products available on your website (Max limit: ${productLimit})`}
              action={
                productLimit > 0 && (
                  <button
                    onClick={handleAddProductClick}
                    disabled={productsList.length >= productLimit}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5 hover:bg-slate-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus size={14} /> Add Product
                  </button>
                )
              }
            >
              {productsList.length === 0 ? (
                <p className="text-xs text-slate-400 italic py-2 text-center">No products added yet.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {productsList.map((p) => (
                    <div key={p.id} className="p-3 rounded-xl border border-slate-200 flex items-center justify-between bg-slate-50/50">
                      <div className="flex items-center gap-3">
                        {p.imageUrl && <img src={p.imageUrl} alt="" className="w-10 h-10 object-cover rounded-lg" />}
                        <div>
                          <p className="text-xs font-bold text-slate-800">{p.title}</p>
                          {p.price && <p className="text-[10px] text-slate-900 font-bold">{formatPrice(p.price)}</p>}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setItemModal({ type: "product", item: p })}
                          className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-white rounded-lg transition"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => handleDeleteItem(p.id, p.title)}
                          className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </SectionCard>
          )}
        </div>
      )}

      {/* 6. INSTAGRAM SECTION */}
      {activeSection === "instagram" && (
        <SectionCard title="Instagram Section" description="Display your Instagram profile & username">
          <Toggle
            label="Enable Instagram Section"
            value={instagramData.enabled}
            onChange={(val) => setInstagramData((c) => ({ ...c, enabled: val }))}
          />
          <Input
            label="Instagram Username"
            value={instagramData.username}
            onChange={(val) => setInstagramData((c) => ({ ...c, username: val.replace(/^@/, "") }))}
            placeholder="e.g. mybusiness_official"
          />
          <Input
            label="Instagram Profile Link"
            value={instagramData.profileUrl}
            onChange={(val) => setInstagramData((c) => ({ ...c, profileUrl: val }))}
            placeholder="https://instagram.com/mybusiness_official"
          />
        </SectionCard>
      )}

      {/* 6. PHOTO GALLERY SECTION */}
      {activeSection === "photos" && (
        <SectionCard title="Photo Gallery Section" description="Upload multiple business images to R2 storage (~50 KB WebP)">
          <div className="flex items-center gap-3">
            <label className="px-4 py-2.5 rounded-xl bg-[#3956BC] text-white text-xs font-bold cursor-pointer hover:bg-blue-700 transition flex items-center gap-2">
              <ImagePlus size={15} /> Upload Photos
              <input
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleGalleryUpload}
              />
            </label>
            <span className="text-[11px] text-slate-400">{photosData.length} photo(s) in gallery</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 pt-2 items-center">
            {photosData.map((photo) => (
              <div key={photo.id} className="relative group flex items-center justify-center">
                <img src={photo.url} alt="" className="w-full h-auto max-h-32 object-contain" />
                <button
                  type="button"
                  onClick={() => handleRemovePhoto(photo)}
                  className="absolute top-1 right-1 w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center opacity-90 hover:opacity-100 transition"
                  aria-label="Remove photo"
                >
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        </SectionCard>
      )}

      {/* 7. YOUTUBE SECTION */}
      {activeSection === "videos" && (
        <SectionCard title="YouTube Video Embeds" description="Add YouTube video links to embed players on your website">
          <div className="space-y-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <Input
              label="YouTube URL"
              value={newVideoUrl}
              onChange={setNewVideoUrl}
              placeholder="https://www.youtube.com/watch?v=..."
            />
            <Input
              label="Video Title (Optional)"
              value={newVideoTitle}
              onChange={setNewVideoTitle}
              placeholder="e.g., Company Overview Video"
            />
            <button
              type="button"
              onClick={handleAddVideo}
              className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5 hover:bg-slate-800 transition"
            >
              <Plus size={14} /> Add Video 
            </button>
          </div>

          <div className="space-y-2 pt-2">
            {videosData.map((v) => (
              <div key={v.id} className="p-3 rounded-xl border border-slate-200 flex items-center justify-between bg-white">
                <div className="flex items-center gap-3 overflow-hidden">
                  <Youtube size={20} className="text-red-600 shrink-0" />
                  <div className="truncate">
                    <p className="text-xs font-bold text-slate-800 truncate">{v.title}</p>
                    <p className="text-[10px] text-slate-400 truncate">{v.youtubeUrl}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleRemoveVideo(v.id)}
                  className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </SectionCard>
      )}

      {/* 8. REVIEW CTA SECTION */}
      {activeSection === "reviews" && (() => {
        const hasValidReviewLink = Boolean(
          (business?.googleReviewUrl || business?.googlePlaceId || reviewsData?.googleReviewUrl) &&
          (reviewsData?.reviewUrl || reviewsData?.reviewToken)
        );

        return (
          <SectionCard
            title="Review CTA Section"
            description="Display a theme-matching Call-to-Action button automatically connected to your QR Panel review link. No customer reviews or ratings are shown in this section."
          >
            <Toggle
              label="Enable Review CTA Section"
              value={reviewsData.enabled !== false}
              onChange={(val) => setReviewsData((c) => ({ ...c, enabled: val }))}
            />

            {reviewsData.enabled !== false && (
              <>
                <Input
                  label="Section Heading"
                  value={reviewsData.heading || ""}
                  onChange={(val) => setReviewsData((c) => ({ ...c, heading: val }))}
                  placeholder="e.g., Rate Us on Google or Share Your Experience"
                />

                <Textarea
                  label="Supporting Text (Optional)"
                  value={reviewsData.subheading || ""}
                  onChange={(val) => setReviewsData((c) => ({ ...c, subheading: val }))}
                  placeholder="e.g., Help us grow and serve you better by rating our business on Google."
                  rows={2}
                />

                <Input
                  label="CTA Button Label"
                  value={reviewsData.buttonText || ""}
                  onChange={(val) => setReviewsData((c) => ({ ...c, buttonText: val }))}
                  placeholder="Rate Us on Google"
                />

                {/* Automatic QR Panel Review Link Mapping */}
                <div className="pt-2">
                  <label className="block text-[10px] uppercase tracking-wider font-black text-slate-400 mb-1.5">
                    Assigned Review Destination
                  </label>

                  {hasValidReviewLink ? (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="text-xs font-bold text-emerald-900">
                            Connected to QR Panel Review Link
                          </span>
                        </div>
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                          Auto-Assigned
                        </span>
                      </div>

                      <div className="text-xs text-emerald-900 font-mono break-all bg-white/90 p-2.5 rounded-lg border border-emerald-200/60 flex items-center justify-between gap-2">
                        <span>{reviewsData.reviewUrl || (reviewsData.reviewToken ? `/review/${reviewsData.reviewToken}` : "Assigned automatically")}</span>
                      </div>

                      <p className="text-[11px] text-emerald-800 leading-relaxed">
                        The Review CTA button is automatically wired to this business's review gateway. Customers who click the button will be routed to your Google review destination.
                      </p>

                      {reviewsData.reviewUrl && (
                        <a
                          href={reviewsData.reviewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-950 underline pt-0.5"
                        >
                          <span>Test Review Destination</span>
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-4 space-y-3">
                      <div className="flex items-start gap-2.5">
                        <AlertCircle size={18} className="text-amber-600 shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <h4 className="text-xs font-bold text-amber-900">
                            No Active Google Review Link Configured
                          </h4>
                          <p className="text-[11px] text-amber-800 leading-relaxed">
                            This business does not have a Google Review destination set up yet. Configure your Google Review link in the QR Panel so customers can rate your business.
                          </p>
                          <p className="text-[10px] text-amber-700 italic">
                            On the published website, this CTA section will be hidden gracefully until configured.
                          </p>
                        </div>
                      </div>

                      <div className="pt-1">
                        <a
                          href="/dashboard/reviews/qr-manager"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition shadow-xs"
                        >
                          <span>Open QR Panel to Configure</span>
                          <ExternalLink size={13} />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </SectionCard>
        );
      })()}

      {/* 9. FOOTER SECTION */}
      {activeSection === "footer" && (
        <SectionCard title="Footer Information" description="Contact details and social links displayed in the footer">
          <Textarea
            label="Footer Description"
            value={footerData.description}
            onChange={(val) => setFooterData((c) => ({ ...c, description: val }))}
            placeholder="Short about line in footer..."
            rows={2}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Contact Phone"
              value={footerData.phone}
              onChange={(val) => setFooterData((c) => ({ ...c, phone: val }))}
              placeholder="+91 9876543210"
            />
            <Input
              label="Contact Email"
              value={footerData.email}
              onChange={(val) => setFooterData((c) => ({ ...c, email: val }))}
              placeholder="contact@business.com"
            />
          </div>
          <Input
            label="Address"
            value={footerData.address}
            onChange={(val) => setFooterData((c) => ({ ...c, address: val }))}
            placeholder="Full business address..."
          />
          <div className="grid grid-cols-2 gap-3 pt-2">
            <Input
              label="Facebook Link"
              value={footerData.facebook}
              onChange={(val) => setFooterData((c) => ({ ...c, facebook: val }))}
              placeholder="https://facebook.com/..."
            />
            <Input
              label="LinkedIn Link"
              value={footerData.linkedin}
              onChange={(val) => setFooterData((c) => ({ ...c, linkedin: val }))}
              placeholder="https://linkedin.com/in/..."
            />
          </div>
        </SectionCard>
      )}
    </div>
  );
}

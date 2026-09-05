"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import {
  Check,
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

import { uploadWebsiteImage } from "../utils/imageCompressor";
import { formatPrice } from "../themes/helpers";

/* =========================================================
   THEMES DEFINITION
========================================================= */
const THEMES = [
  {
    id: "modern",
    name: "Modern",
    emoji: "✨",
    description: "Clean rounded design with subtle shadows and blue accents",
  },
  {
    id: "minimal",
    name: "Minimal",
    emoji: "◻️",
    description: "Elegant monochrome design with clean typography and spacing",
  },
  {
    id: "bold",
    name: "Bold",
    emoji: "⚡",
    description: "High-contrast dynamic theme with strong visual hierarchy",
  },
  {
    id: "luxury",
    name: "Luxury",
    emoji: "💎",
    description: "Premium dark aesthetics with gold/amber refined touches",
  },
  {
    id: "fashion",
    name: "Fashion",
    emoji: "👗",
    description: "Image-first storefront layout with editorial typography",
  },
];

/* =========================================================
   UI FORM COMPONENTS
========================================================= */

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
        className={`relative inline-block w-10 h-5 rounded-full transition ${
          value ? "bg-emerald-500" : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${
            value ? "left-5" : "left-0.5"
          }`}
        />
      </span>
    </button>
  );
}

export function SingleImageUploader({ label, value, onChange, folder = "general" }) {
  const [uploading, setUploading] = useState(false);

  const handleFile = async (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file");
      return;
    }
    setUploading(true);
    const toastId = toast.loading("Compressing & uploading image...");
    try {
      const { url } = await uploadWebsiteImage(file, folder);
      onChange(url);
      toast.success("Image uploaded (~50 KB WebP)! ✨", { id: toastId });
    } catch (err) {
      toast.error(err.message || "Failed to upload image", { id: toastId });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      {label && (
        <label className="block text-[10px] uppercase tracking-wider font-black text-slate-400 mb-1.5">
          {label}
        </label>
      )}
      <div className="flex gap-3 items-center">
        <label className="w-20 h-20 rounded-xl border border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center cursor-pointer overflow-hidden shrink-0 hover:border-[#3956BC] transition relative">
          {value ? (
            <img src={value} alt="" className="w-full h-full object-cover" />
          ) : uploading ? (
            <Loader2 size={18} className="animate-spin text-[#3956BC]" />
          ) : (
            <>
              <ImagePlus size={20} className="text-slate-400" />
              <span className="text-[9px] font-bold text-slate-400 mt-1">
                Upload
              </span>
            </>
          )}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
        </label>
        <div className="flex-1 space-y-1.5">
          <Input
            value={value}
            onChange={onChange}
            placeholder="Or paste image URL (https://...)"
          />
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="text-[10px] text-rose-500 font-bold hover:underline"
            >
              Remove Image
            </button>
          )}
        </div>
      </div>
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

/* =========================================================
   SINGLE WEBSITE EDITOR COMPONENT
========================================================= */

export default function WebsiteEditor({
  activeSection,
  setActiveSection,
  theme,
  setTheme,
  headerData,
  setHeaderData,
  heroData,
  setHeroData,
  aboutData,
  setAboutData,
  servicesList,
  productsList,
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
}) {
  return (
    <div className="space-y-6">
      {/* SECTION SELECTION TABS */}
      <div className="bg-white rounded-2xl border border-slate-200 p-2 shadow-sm flex flex-wrap gap-1.5">
        {[
          { id: "theme", label: "Theme", icon: Palette },
          { id: "header", label: "Header", icon: Globe },
          { id: "hero", label: "Hero", icon: Zap },
          { id: "about", label: "About Us", icon: Info },
          { id: "offerings", label: "Services & Products", icon: ShoppingBag },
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
              onClick={() => setActiveSection(tab.id)}
              className={`px-3 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition ${
                isActive
                  ? "bg-[#3956BC] text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Icon size={14} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. THEME SELECTOR SECTION */}
      {activeSection === "theme" && (
        <SectionCard
          title="Select Fixed Premium Theme"
          description="Choose one of the 5 fixed premium themes to style your website"
        >
          <div className="grid grid-cols-1 gap-3">
            {THEMES.map((t) => {
              const isSelected = theme === t.id;
              return (
                <div
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  className={`p-4 rounded-xl border cursor-pointer transition flex items-center justify-between ${
                    isSelected
                      ? "border-[#3956BC] bg-blue-50/50 shadow-sm"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{t.emoji}</span>
                    <div>
                      <p className="text-xs font-black text-slate-900">{t.name} Theme</p>
                      <p className="text-[11px] text-slate-500">{t.description}</p>
                    </div>
                  </div>
                  {isSelected && (
                    <span className="w-6 h-6 rounded-full bg-[#3956BC] text-white flex items-center justify-center">
                      <Check size={14} />
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </SectionCard>
      )}

      {/* 2. HEADER SECTION */}
      {activeSection === "header" && (
        <SectionCard title="Header Section Configuration" description="Configure navigation logo and header CTA button">
          <SingleImageUploader
            label="Business Logo"
            value={headerData.logo}
            onChange={(url) => setHeaderData((c) => ({ ...c, logo: url }))}
            folder="logo"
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

      {/* 4. SERVICES / PRODUCTS SECTION */}
      {activeSection === "offerings" && (
        <div className="space-y-6">
          {/* SERVICES LIST */}
          <SectionCard
            title="Services"
            description="Manage active services offered by your business"
            action={
              <button
                onClick={() => setItemModal({ type: "service", item: null })}
                className="px-3 py-1.5 rounded-lg bg-[#3956BC] text-white text-xs font-bold flex items-center gap-1.5 hover:bg-blue-700 transition"
              >
                <Plus size={14} /> Add Service
              </button>
            }
          >
            {servicesList.length === 0 ? (
              <p className="text-xs text-slate-400 italic py-2 text-center">No services added yet.</p>
            ) : (
              <div className="space-y-2">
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

          {/* PRODUCTS LIST */}
          <SectionCard
            title="Products"
            description="Manage products available on your website"
            action={
              <button
                onClick={() => setItemModal({ type: "product", item: null })}
                className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5 hover:bg-slate-800 transition"
              >
                <Plus size={14} /> Add Product
              </button>
            }
          >
            {productsList.length === 0 ? (
              <p className="text-xs text-slate-400 italic py-2 text-center">No products added yet.</p>
            ) : (
              <div className="space-y-2">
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
        </div>
      )}

      {/* 5. INSTAGRAM SECTION */}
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
          <div className="grid grid-cols-3 gap-3 pt-2">
            {photosData.map((photo) => (
              <div key={photo.id} className="relative aspect-square rounded-xl overflow-hidden border border-slate-200 group">
                <img src={photo.url} alt="" className="w-full h-full object-cover" />
                <button
                  onClick={() => handleRemovePhoto(photo)}
                  className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center opacity-90 hover:opacity-100 transition shadow"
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

      {/* 8. GOOGLE REVIEWS SECTION */}
      {activeSection === "reviews" && (
        <SectionCard title="Google Reviews Section" description="Link your Google Business reviews">
          <Toggle
            label="Enable Google Reviews Section"
            value={reviewsData.enabled}
            onChange={(val) => setReviewsData((c) => ({ ...c, enabled: val }))}
          />
          <Input
            label="Google Review URL"
            value={reviewsData.googleReviewUrl}
            onChange={(val) => setReviewsData((c) => ({ ...c, googleReviewUrl: val }))}
            placeholder="https://g.page/r/..."
          />
          <Input
            label="Google Maps URL (Optional)"
            value={reviewsData.googleMapsUrl}
            onChange={(val) => setReviewsData((c) => ({ ...c, googleMapsUrl: val }))}
            placeholder="https://maps.google.com/..."
          />
        </SectionCard>
      )}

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

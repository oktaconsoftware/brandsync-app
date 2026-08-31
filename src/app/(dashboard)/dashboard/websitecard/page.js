"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  ExternalLink,
  Eye,
  Facebook,
  Globe,
  ImagePlus,
  Instagram,
  LayoutDashboard,
  Loader2,
  MessageCircle,
  Package,
  Palette,
  Pencil,
  Plus,
  Save,
  Search,
  Send,
  Settings,
  ShoppingBag,
  Trash2,
  Twitter,
  UserRound,
  Users,
  X,
  Youtube,
  Zap,
} from "lucide-react";

/* =========================================================
   THEMES
========================================================= */

const THEMES = [
  {
    id: "modern",
    name: "Modern",
    emoji: "✨",
    description: "Clean rounded ecommerce",
  },
  {
    id: "minimal",
    name: "Minimal",
    emoji: "◻️",
    description: "Simple and elegant",
  },
  {
    id: "bold",
    name: "Bold",
    emoji: "⚡",
    description: "Strong visual contrast",
  },
  {
    id: "luxury",
    name: "Luxury",
    emoji: "💎",
    description: "Premium brand style",
  },
  {
    id: "fashion",
    name: "Fashion",
    emoji: "👗",
    description: "Image-first storefront",
  },
];

const FONTS = [
  "Poppins",
  "Inter",
  "Sora",
  "Roboto",
  "Lato",
  "Montserrat",
  "Nunito",
  "DM Sans",
];

/* =========================================================
   HELPERS
========================================================= */

function slugify(value = "") {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function money(value) {
  return `₹${Number(value || 0).toLocaleString("en-IN")}`;
}

/* =========================================================
   INPUT
========================================================= */

function Input({
  label,
  value,
  onChange,
  placeholder = "",
  type = "text",
}) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-wider font-black text-slate-400 mb-1.5">
        {label}
      </label>

      <input
        type={type}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm outline-none transition focus:border-[#3956BC] focus:ring-2 focus:ring-[#3956BC]/15"
      />
    </div>
  );
}

/* =========================================================
   TEXTAREA
========================================================= */

function Textarea({
  label,
  value,
  onChange,
  placeholder = "",
  rows = 4,
}) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-wider font-black text-slate-400 mb-1.5">
        {label}
      </label>

      <textarea
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm outline-none resize-none transition focus:border-[#3956BC] focus:ring-2 focus:ring-[#3956BC]/15"
      />
    </div>
  );
}

/* =========================================================
   SECTION
========================================================= */

function Section({ title, description, children }) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200/70 shadow-sm p-5 space-y-4">
      <div>
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
          {title}
        </h3>

        {description && (
          <p className="text-[10px] text-slate-400 mt-1">
            {description}
          </p>
        )}
      </div>

      {children}
    </div>
  );
}

/* =========================================================
   TOGGLE
========================================================= */

function Toggle({ label, value, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!value)}
      className="w-full flex items-center justify-between py-1"
    >
      <span className="text-[11px] font-bold text-slate-600">
        {label}
      </span>

      <span
        className={`relative w-10 h-[22px] rounded-full transition ${
          value ? "bg-emerald-500" : "bg-slate-200"
        }`}
      >
        <span
          className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${
            value ? "left-[22px]" : "left-0.5"
          }`}
        />
      </span>
    </button>
  );
}

/* =========================================================
   IMAGE UPLOADER
========================================================= */

function ImageUploader({
  label,
  value,
  onChange,
}) {
  const [uploading, setUploading] = useState(false);

  const handleFile = async (file) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image.");
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      alert("Image must be smaller than 8MB.");
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      /*
       * This endpoint must save the image and return:
       * { url: "https://..." }
       */
      const response = await fetch("/api/ecommerce/upload", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Image upload failed"
        );
      }

      if (!result.url) {
        throw new Error(
          "Upload API did not return image URL"
        );
      }

      onChange(result.url);
    } catch (error) {
      alert(error.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <label className="block text-[10px] uppercase tracking-wider font-black text-slate-400 mb-1.5">
        {label}
      </label>

      <div className="flex gap-3">
        <label className="w-28 h-28 rounded-2xl border border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center cursor-pointer overflow-hidden shrink-0 hover:border-[#3956BC] transition">
          {value ? (
            <img
              src={value}
              alt=""
              className="w-full h-full object-cover"
            />
          ) : uploading ? (
            <Loader2
              size={20}
              className="animate-spin text-[#3956BC]"
            />
          ) : (
            <>
              <ImagePlus
                size={22}
                className="text-slate-300"
              />

              <span className="text-[9px] font-bold text-slate-400 mt-1">
                Upload
              </span>
            </>
          )}

          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) =>
              handleFile(e.target.files?.[0])
            }
          />
        </label>

        <div className="flex-1">
          <Input
            label="Or image URL"
            value={value}
            onChange={onChange}
            placeholder="https://..."
          />

          <p className="text-[9px] text-slate-400 mt-2">
            JPG, PNG or WebP. Maximum 8MB.
          </p>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   PRODUCT MODAL
========================================================= */

function ProductModal({
  product,
  onSave,
  onClose,
}) {
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    name: product?.name || "",
    description: product?.description || "",
    price:
      product?.price != null
        ? String(product.price)
        : "",
    imageUrl: product?.imageUrl || "",
    category: product?.category || "",
    badge: product?.badge || "",
    inStock: product?.inStock !== false,
    id: product?.id,
  });

  const update = (key, value) => {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const save = async () => {
    if (!form.name.trim()) {
      alert("Product name is required.");
      return;
    }

    setSaving(true);

    try {
      await onSave({
        ...form,
        price: Math.max(
          0,
          Number(form.price || 0)
        ),
      });

      onClose();
    } catch (error) {
      alert(error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      title={
        product
          ? "Edit Product"
          : "Add Product"
      }
      onClose={onClose}
    >
      <div className="space-y-5">
        <Section title="Product information">
          <Input
            label="Product name *"
            value={form.name}
            onChange={(value) =>
              update("name", value)
            }
            placeholder="Premium Cotton Shirt"
          />

          <Textarea
            label="Description"
            value={form.description}
            onChange={(value) =>
              update(
                "description",
                value
              )
            }
            placeholder="Describe your product..."
            rows={3}
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Price"
              type="number"
              value={form.price}
              onChange={(value) =>
                update("price", value)
              }
              placeholder="999"
            />

            <Input
              label="Category"
              value={form.category}
              onChange={(value) =>
                update(
                  "category",
                  value
                )
              }
              placeholder="Fashion"
            />
          </div>

          <Input
            label="Badge"
            value={form.badge}
            onChange={(value) =>
              update("badge", value)
            }
            placeholder="Best Seller"
          />
        </Section>

        <Section title="Product image">
          <ImageUploader
            label="Product image"
            value={form.imageUrl}
            onChange={(value) =>
              update(
                "imageUrl",
                value
              )
            }
          />
        </Section>

        <Section title="Availability">
          <Toggle
            label="Product is available"
            value={form.inStock}
            onChange={(value) =>
              update(
                "inStock",
                value
              )
            }
          />
        </Section>

        <button
          onClick={save}
          disabled={saving}
          className="w-full py-3.5 rounded-2xl bg-[#3956BC] text-white text-sm font-black flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {saving ? (
            <Loader2
              size={16}
              className="animate-spin"
            />
          ) : (
            <Save size={16} />
          )}

          Save Product
        </button>
      </div>
    </Modal>
  );
}

/* =========================================================
   SERVICE MODAL
========================================================= */

function ServiceModal({
  service,
  onSave,
  onClose,
}) {
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    name: service?.name || "",
    description:
      service?.description || "",
    price:
      service?.price != null
        ? String(service.price)
        : "",
    priceLabel:
      service?.priceLabel ||
      "Starting from",
    duration:
      service?.duration || "",
    imageUrl:
      service?.imageUrl || "",
    badge:
      service?.badge || "",
    isActive:
      service?.isActive !== false,
    id: service?.id,
  });

  const update = (key, value) => {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const save = async () => {
    if (!form.name.trim()) {
      alert("Service name is required.");
      return;
    }

    setSaving(true);

    try {
      await onSave({
        ...form,
        price:
          form.price.trim() === ""
            ? null
            : Math.max(
                0,
                Number(form.price)
              ),
      });

      onClose();
    } catch (error) {
      alert(error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      title={
        service
          ? "Edit Service"
          : "Add Service"
      }
      onClose={onClose}
    >
      <div className="space-y-5">
        <Section title="Service information">
          <Input
            label="Service name *"
            value={form.name}
            onChange={(value) =>
              update("name", value)
            }
            placeholder="Hair Spa"
          />

          <Textarea
            label="Description"
            value={form.description}
            onChange={(value) =>
              update(
                "description",
                value
              )
            }
            placeholder="Describe your service..."
            rows={3}
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Price"
              type="number"
              value={form.price}
              onChange={(value) =>
                update(
                  "price",
                  value
                )
              }
              placeholder="999"
            />

            <Input
              label="Price label"
              value={form.priceLabel}
              onChange={(value) =>
                update(
                  "priceLabel",
                  value
                )
              }
              placeholder="Starting from"
            />
          </div>

          <Input
            label="Duration"
            value={form.duration}
            onChange={(value) =>
              update(
                "duration",
                value
              )
            }
            placeholder="60 minutes"
          />

          <Input
            label="Badge"
            value={form.badge}
            onChange={(value) =>
              update(
                "badge",
                value
              )
            }
            placeholder="Popular"
          />
        </Section>

        <Section title="Service image">
          <ImageUploader
            label="Service image"
            value={form.imageUrl}
            onChange={(value) =>
              update(
                "imageUrl",
                value
              )
            }
          />
        </Section>

        <Toggle
          label="Show this service on website"
          value={form.isActive}
          onChange={(value) =>
            update(
              "isActive",
              value
            )
          }
        />

        <button
          onClick={save}
          disabled={saving}
          className="w-full py-3.5 rounded-2xl bg-[#3956BC] text-white text-sm font-black flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {saving ? (
            <Loader2
              size={16}
              className="animate-spin"
            />
          ) : (
            <Save size={16} />
          )}

          Save Service
        </button>
      </div>
    </Modal>
  );
}

/* =========================================================
   MODAL
========================================================= */

function Modal({
  title,
  children,
  onClose,
}) {
  return (
    <div
      className="fixed inset-0 z-[500] bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-white rounded-[2rem] shadow-2xl"
        onClick={(e) =>
          e.stopPropagation()
        }
      >
        <div className="sticky top-0 z-20 bg-white border-b border-slate-100 px-5 py-4 flex items-center justify-between">
          <h2 className="font-black text-slate-900">
            {title}
          </h2>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-900"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5">
          {children}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   MAIN
========================================================= */

export default function WebsiteCardEditor() {
  const [data, setData] = useState(null);

  const [settings, setSettings] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [saving, setSaving] =
    useState(false);

  const [toast, setToast] =
    useState("");

  const [tab, setTab] =
    useState("dashboard");

  const [productModal, setProductModal] =
    useState(null);

  const [serviceModal, setServiceModal] =
    useState(null);

  const load = useCallback(
    async () => {
      try {
        setLoading(true);
        setError("");

        const response =
          await fetch(
            "/api/digital-card",
            {
              credentials:
                "same-origin",
              cache: "no-store",
            }
          );

        const result =
          await response.json();

        if (!response.ok) {
          throw new Error(
            result.error ||
              "Failed to load"
          );
        }

        setData(result);

        const current =
          result.settings || {};

        setSettings({
          ...current,

          storeName:
            current.storeName ||
            result.business
              ?.businessName ||
            "",

          storeSlug:
            current.storeSlug ||
            result.business?.slug ||
            "",

          businessType:
            result.business
              ?.businessType ||
            "Service Based",

          theme:
            current.theme ||
            "modern",

          primaryColor:
            current.primaryColor ||
            "#3956BC",

          secondaryColor:
            current.secondaryColor ||
            "#0f172a",

          accentColor:
            current.accentColor ||
            "#f59e0b",

          bgColor:
            current.bgColor ||
            "#ffffff",

          headingFont:
            current.headingFont ||
            "Poppins",

          heroHeadline:
            current.heroHeadline ||
            result.business
              ?.businessName ||
            "",

          heroSubline:
            current.heroSubline ||
            result.business
              ?.description ||
            "",

          heroImageUrl:
            current.heroBgUrl ||
            "",

          aboutTitle:
            current.aboutTitle ||
            "About Us",

          aboutDescription:
            current.aboutDescription ||
            result.business
              ?.description ||
            "",

          aboutImageUrl:
            current.aboutImageUrl ||
            "",

          facebookUrl:
            current.facebookUrl ||
            "",

          instagramUrl:
            current.instagramUrl ||
            "",

          youtubeUrl:
            current.youtubeUrl ||
            "",

          linkedinUrl:
            current.linkedinUrl ||
            "",

          twitterUrl:
            current.twitterUrl ||
            "",

          contactHeadline:
            current.contactHeadline ||
            "Get In Touch",

          contactDescription:
            current.contactDescription ||
            "Have a question? Send us a message.",

          showAbout:
            current.showAbout !==
            false,

          showSocial:
            current.showSocial !==
            false,

          showContactForm:
            current.showContactForm !==
            false,

          showProducts:
            current.showProducts !==
            false,

          showServices:
            current.showServices !==
            false,

          showReviews:
            current.showReviews !==
            false,
        });
      } catch (e) {
        setError(
          e?.message ||
            "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    load();
  }, [load]);

  const updateSetting = (
    key,
    value
  ) => {
    setSettings((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const notify = (
    message
  ) => {
    setToast(message);

    setTimeout(
      () => setToast(""),
      2500
    );
  };

  /* =========================================================
     SAVE WEBSITE SETTINGS
  ========================================================= */

  const saveWebsite = async () => {
    setSaving(true);

    try {
      const response =
        await fetch(
          "/api/digital-card",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            credentials:
              "same-origin",

            body: JSON.stringify({
              type: "SAVE_SETTINGS",

              settings: {
                theme:
                  settings.theme,

                primaryColor:
                  settings.primaryColor,

                secondaryColor:
                  settings.secondaryColor,

                accentColor:
                  settings.accentColor,

                textColor:
                  settings.textColor ||
                  "#0f172a",

                bgColor:
                  settings.bgColor ||
                  "#ffffff",

                headingFont:
                  settings.headingFont,

                heroHeadline:
                  settings.heroHeadline,

                heroSubline:
                  settings.heroSubline,

                heroBgUrl:
                  settings.heroImageUrl,

                ctaLabel:
                  "Shop Now",

                showProducts:
                  settings.showProducts,

                showServices:
                  settings.showServices,

                showReviews:
                  settings.showReviews,

                showContact:
                  settings.showContact !==
                  false,

                showAbout:
                  settings.showAbout,

                showSocial:
                  settings.showSocial,

                showContactForm:
                  settings.showContactForm,

                aboutTitle:
                  settings.aboutTitle,

                aboutDescription:
                  settings.aboutDescription,

                aboutImageUrl:
                  settings.aboutImageUrl,

                facebookUrl:
                  settings.facebookUrl,

                instagramUrl:
                  settings.instagramUrl,

                youtubeUrl:
                  settings.youtubeUrl,

                linkedinUrl:
                  settings.linkedinUrl,

                twitterUrl:
                  settings.twitterUrl,

                contactHeadline:
                  settings.contactHeadline,

                contactDescription:
                  settings.contactDescription,
              },
            }),
          }
        );

      if (!response.ok) {
        const result =
          await response.json()
            .catch(() => ({}));

        throw new Error(
          result.error ||
            "Could not save website"
        );
      }

      notify(
        "Website saved successfully ✓"
      );

      await load();
    } catch (e) {
      notify(e.message);
    } finally {
      setSaving(false);
    }
  };

  /* =========================================================
     BUSINESS TYPE
  ========================================================= */

  const saveBusinessType =
    async () => {
      setSaving(true);

      try {
        const response =
          await fetch(
            "/api/digital-card",
            {
              method: "POST",
              headers: {
                "Content-Type":
                  "application/json",
              },
              credentials:
                "same-origin",
              body: JSON.stringify({
                type:
                  "SAVE_BUSINESS",
                businessType:
                  settings.businessType,
              }),
            }
          );

        if (!response.ok) {
          throw new Error(
            "Could not save business type"
          );
        }

        notify(
          "Business type saved ✓"
        );

        await load();
      } catch (e) {
        notify(e.message);
      } finally {
        setSaving(false);
      }
    };

  /* =========================================================
     PRODUCT
  ========================================================= */

  const saveProduct =
    async (product) => {
      const response =
        await fetch(
          "/api/digital-card",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            credentials:
              "same-origin",

            body: JSON.stringify({
              type:
                "UPSERT_PRODUCT",
              product,
            }),
          }
        );

      const result =
        await response.json()
          .catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.error ||
            "Could not save product"
        );
      }

      notify(
        product.id
          ? "Product updated ✓"
          : "Product added ✓"
      );

      await load();
    };

  const deleteProduct =
    async (id) => {
      if (
        !window.confirm(
          "Delete this product?"
        )
      ) {
        return;
      }

      try {
        const response =
          await fetch(
            "/api/digital-card",
            {
              method: "POST",
              headers: {
                "Content-Type":
                  "application/json",
              },
              credentials:
                "same-origin",

              body: JSON.stringify({
                type:
                  "DELETE_PRODUCT",
                id,
              }),
            }
          );

        if (!response.ok) {
          throw new Error(
            "Could not delete product"
          );
        }

        notify(
          "Product deleted"
        );

        await load();
      } catch (e) {
        notify(e.message);
      }
    };

  /* =========================================================
     SERVICE
  ========================================================= */

  const saveService =
    async (service) => {
      const response =
        await fetch(
          "/api/digital-card",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            credentials:
              "same-origin",

            body: JSON.stringify({
              type:
                "UPSERT_SERVICE",
              service,
            }),
          }
        );

      const result =
        await response.json()
          .catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.error ||
            "Could not save service"
        );
      }

      notify(
        service.id
          ? "Service updated ✓"
          : "Service added ✓"
      );

      await load();
    };

  const deleteService =
    async (id) => {
      if (
        !window.confirm(
          "Delete this service?"
        )
      ) {
        return;
      }

      try {
        const response =
          await fetch(
            "/api/digital-card",
            {
              method: "POST",
              headers: {
                "Content-Type":
                  "application/json",
              },
              credentials:
                "same-origin",

              body: JSON.stringify({
                type:
                  "DELETE_SERVICE",
                id,
              }),
            }
          );

        if (!response.ok) {
          throw new Error(
            "Could not delete service"
          );
        }

        notify(
          "Service deleted"
        );

        await load();
      } catch (e) {
        notify(e.message);
      }
    };

  /* =========================================================
     DATA
  ========================================================= */

  const business =
    data?.business || {};

  const products =
    data?.products || [];

  const services =
    data?.services || [];

  const reviews =
    data?.reviews || [];

  const enquiries =
    data?.enquiries || [];

  const businessType =
    settings?.businessType ||
    business.businessType ||
    "Service Based";

  const hasProducts =
    businessType ===
      "Product Based" ||
    businessType === "Both";

  const hasServices =
    businessType ===
      "Service Based" ||
    businessType === "Both";

  const publicUrl = settings?.storeSlug
    ? `${
        typeof window !==
        "undefined"
          ? window.location.origin
          : ""
      }/shop/${settings.storeSlug}`
    : "";

  const newEnquiries =
    enquiries.filter(
      (item) =>
        item.status === "new"
    ).length;

  const averageRating =
    reviews.length
      ? (
          reviews.reduce(
            (sum, review) =>
              sum +
              Number(
                review.rating || 0
              ),
            0
          ) /
          reviews.length
        ).toFixed(1)
      : "0.0";

  const stats = useMemo(
    () => ({
      products:
        products.length,

      services:
        services.length,

      reviews:
        reviews.length,

      enquiries:
        newEnquiries,
    }),
    [
      products.length,
      services.length,
      reviews.length,
      newEnquiries,
    ]
  );

  /* =========================================================
     LOADING
  ========================================================= */

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-4 animate-pulse">
        <div className="h-36 rounded-3xl bg-white border border-slate-200" />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[1, 2, 3, 4].map(
            (item) => (
              <div
                key={item}
                className="h-24 rounded-2xl bg-white border border-slate-200"
              />
            )
          )}
        </div>

        <div className="h-96 rounded-3xl bg-white border border-slate-200" />
      </div>
    );
  }

  /* =========================================================
     ERROR
  ========================================================= */

  if (error) {
    return (
      <div className="min-h-[60vh] grid place-items-center">
        <div className="text-center">
          <AlertTriangle
            size={34}
            className="mx-auto text-rose-500 mb-4"
          />

          <p className="text-sm text-slate-500 mb-4">
            {error}
          </p>

          <button
            onClick={load}
            className="px-5 py-3 bg-slate-900 text-white rounded-xl text-sm font-black"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 space-y-5">

      {/* TOAST */}

      {toast && (
        <div className="fixed z-[600] top-5 left-1/2 -translate-x-1/2 bg-slate-900 text-white rounded-2xl px-4 py-3 shadow-2xl flex items-center gap-2 text-xs font-black">
          <CheckCircle2
            size={14}
            className="text-emerald-400"
          />

          {toast}
        </div>
      )}

      {/* MODALS */}

      {productModal && (
        <ProductModal
          product={
            productModal === "new"
              ? null
              : productModal
          }
          onSave={saveProduct}
          onClose={() =>
            setProductModal(null)
          }
        />
      )}

      {serviceModal && (
        <ServiceModal
          service={
            serviceModal === "new"
              ? null
              : serviceModal
          }
          onSave={saveService}
          onClose={() =>
            setServiceModal(null)
          }
        />
      )}

      {/* HEADER */}

      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-950 via-[#1e2d6b] to-indigo-950 p-6 sm:p-8 text-white shadow-2xl">

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">

          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/10 px-3 py-1.5 text-[10px] uppercase tracking-wider font-black">
              <Globe size={11} />
              BrandSync Website Builder
            </div>

            <h1 className="text-2xl sm:text-3xl font-black mt-3">
              Your Mini Business Website
            </h1>

            <p className="text-sm text-blue-100 max-w-2xl mt-2">
              Sell products, showcase services,
              collect enquiries and build your
              complete online presence.
            </p>

            {publicUrl && (
              <div className="mt-4 inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-xl px-3 py-2 max-w-full">
                <Globe
                  size={12}
                  className="shrink-0"
                />

                <span className="text-[10px] truncate">
                  {publicUrl}
                </span>

                <button
                  onClick={() =>
                    navigator.clipboard.writeText(
                      publicUrl
                    )
                  }
                  className="shrink-0"
                >
                  <Copy size={13} />
                </button>
              </div>
            )}
          </div>

          {publicUrl && (
            <a
              href={publicUrl}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 px-5 py-3 rounded-xl bg-amber-400 text-slate-950 text-xs font-black flex items-center justify-center gap-2"
            >
              <Eye size={14} />
              View Website
            </a>
          )}

        </div>
      </div>

      {/* STATS */}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          [
            "Products",
            stats.products,
            ShoppingBag,
          ],
          [
            "Services",
            stats.services,
            Zap,
          ],
          [
            "Reviews",
            `${averageRating} ★`,
            Users,
          ],
          [
            "New Enquiries",
            stats.enquiries,
            MessageCircle,
          ],
        ].map(
          ([label, value, Icon]) => (
            <div
              key={label}
              className="bg-white border border-slate-200 rounded-2xl p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-wider font-black text-slate-400">
                  {label}
                </span>

                <Icon
                  size={15}
                  className="text-slate-300"
                />
              </div>

              <p className="text-2xl font-black text-slate-900 mt-3">
                {value}
              </p>
            </div>
          )
        )}
      </div>

      {/* NAVIGATION */}

      <div className="bg-white rounded-2xl border border-slate-200 p-1.5 flex gap-1 overflow-x-auto">

        {[
          [
            "dashboard",
            "Dashboard",
            LayoutDashboard,
          ],
          ...(hasProducts
            ? [
                [
                  "products",
                  "Products",
                  ShoppingBag,
                ],
              ]
            : []),
          ...(hasServices
            ? [
                [
                  "services",
                  "Services",
                  Zap,
                ],
              ]
            : []),
          [
            "about",
            "About",
            UserRound,
          ],
          [
            "reviews",
            "Reviews",
            Users,
          ],
          [
            "contact",
            "Contact",
            Send,
          ],
          [
            "design",
            "Design",
            Palette,
          ],
          [
            "settings",
            "Settings",
            Settings,
          ],
        ].map(
          ([id, label, Icon]) => (
            <button
              key={id}
              onClick={() =>
                setTab(id)
              }
              className={`shrink-0 flex-1 min-w-[80px] px-3 py-2.5 rounded-xl flex items-center justify-center gap-2 text-[10px] font-black transition ${
                tab === id
                  ? "bg-slate-900 text-white"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              <Icon size={14} />

              <span className="hidden sm:inline">
                {label}
              </span>
            </button>
          )
        )}

      </div>

      {/* =====================================================
          DASHBOARD
      ===================================================== */}

      {tab === "dashboard" && (
        <div className="grid lg:grid-cols-2 gap-5">

          <Section
            title="Your website"
            description="Everything your customer can see."
          >
            <div className="grid grid-cols-2 gap-3">
              {[
                [
                  "Home",
                  "Hero + products + services",
                ],
                [
                  "About",
                  "Your business story",
                ],
                [
                  "Reviews",
                  "Customer trust",
                ],
                [
                  "Contact",
                  "Contact form + social",
                ],
              ].map(
                ([title, description]) => (
                  <button
                    key={title}
                    onClick={() => {
                      const value =
                        title.toLowerCase();

                      if (
                        value ===
                        "home"
                      ) {
                        setTab(
                          "dashboard"
                        );
                      } else {
                        setTab(
                          value
                        );
                      }
                    }}
                    className="p-4 rounded-2xl border border-slate-200 text-left hover:border-[#3956BC] transition"
                  >
                    <p className="text-xs font-black">
                      {title}
                    </p>

                    <p className="text-[10px] text-slate-400 mt-1">
                      {description}
                    </p>
                  </button>
                )
              )}
            </div>
          </Section>

          <Section
            title="Quick actions"
            description="Manage your business website."
          >
            <div className="space-y-2">

              {hasProducts && (
                <button
                  onClick={() =>
                    setProductModal(
                      "new"
                    )
                  }
                  className="w-full p-3 rounded-xl bg-[#3956BC] text-white text-xs font-black flex items-center gap-2"
                >
                  <Plus size={14} />
                  Add Product
                </button>
              )}

              {hasServices && (
                <button
                  onClick={() =>
                    setServiceModal(
                      "new"
                    )
                  }
                  className="w-full p-3 rounded-xl bg-slate-900 text-white text-xs font-black flex items-center gap-2"
                >
                  <Plus size={14} />
                  Add Service
                </button>
              )}

              <button
                onClick={() =>
                  setTab("design")
                }
                className="w-full p-3 rounded-xl border border-slate-200 text-xs font-black flex items-center gap-2"
              >
                <Palette size={14} />
                Customize Website
              </button>

            </div>
          </Section>

        </div>
      )}

      {/* =====================================================
          PRODUCTS
      ===================================================== */}

      {tab === "products" && (
        <div className="space-y-4">

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">

            <div>
              <h2 className="text-lg font-black text-slate-900">
                Products
              </h2>

              <p className="text-[11px] text-slate-400 mt-1">
                Customers can view and buy these
                products.
              </p>
            </div>

            <button
              onClick={() =>
                setProductModal(
                  "new"
                )
              }
              className="px-4 py-3 rounded-xl bg-[#3956BC] text-white text-xs font-black flex items-center justify-center gap-2"
            >
              <Plus size={14} />
              Add Product
            </button>

          </div>

          {products.length ===
          0 ? (
            <div className="bg-white rounded-3xl border border-dashed border-slate-200 p-12 text-center">

              <ShoppingBag
                size={38}
                className="mx-auto text-slate-300 mb-4"
              />

              <p className="font-black">
                No products yet
              </p>

              <p className="text-[11px] text-slate-400 mt-1">
                Add your first product.
              </p>

            </div>
          ) : (
            <div className="space-y-2">

              {products.map(
                (product) => (
                  <div
                    key={
                      product.id
                    }
                    className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-4"
                  >

                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                      {product.imageUrl ? (
                        <img
                          src={
                            product.imageUrl
                          }
                          alt={
                            product.name
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full grid place-items-center">
                          <Package
                            size={20}
                            className="text-slate-300"
                          />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-black truncate">
                        {
                          product.name
                        }
                      </p>

                      <p className="text-[10px] text-slate-400 mt-1 truncate">
                        {
                          product.description
                        }
                      </p>

                      <div className="flex gap-3 mt-1">
                        <span className="text-sm font-black text-[#3956BC]">
                          {money(
                            product.price
                          )}
                        </span>

                        <span
                          className={`text-[9px] font-black ${
                            product.inStock ===
                            false
                              ? "text-rose-500"
                              : "text-emerald-500"
                          }`}
                        >
                          {product.inStock ===
                          false
                            ? "Out of stock"
                            : "Available"}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-1 shrink-0">

                      <button
                        onClick={() =>
                          setProductModal(
                            product
                          )
                        }
                        className="p-2 text-slate-400 hover:text-[#3956BC]"
                      >
                        <Pencil
                          size={15}
                        />
                      </button>

                      <button
                        onClick={() =>
                          deleteProduct(
                            product.id
                          )
                        }
                        className="p-2 text-slate-400 hover:text-rose-500"
                      >
                        <Trash2
                          size={15}
                        />
                      </button>

                    </div>

                  </div>
                )
              )}

            </div>
          )}

        </div>
      )}

      {/* =====================================================
          SERVICES
      ===================================================== */}

      {tab === "services" && (
        <div className="space-y-4">

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">

            <div>
              <h2 className="text-lg font-black text-slate-900">
                Services
              </h2>

              <p className="text-[11px] text-slate-400 mt-1">
                Customers can view these services
                and send enquiries.
              </p>
            </div>

            <button
              onClick={() =>
                setServiceModal(
                  "new"
                )
              }
              className="px-4 py-3 rounded-xl bg-[#3956BC] text-white text-xs font-black flex items-center justify-center gap-2"
            >
              <Plus size={14} />
              Add Service
            </button>

          </div>

          {services.length ===
          0 ? (
            <div className="bg-white rounded-3xl border border-dashed border-slate-200 p-12 text-center">

              <Zap
                size={38}
                className="mx-auto text-slate-300 mb-4"
              />

              <p className="font-black">
                No services yet
              </p>

              <p className="text-[11px] text-slate-400 mt-1">
                Add services to your website.
              </p>

            </div>
          ) : (
            <div className="space-y-2">

              {services.map(
                (service) => (
                  <div
                    key={
                      service.id
                    }
                    className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-4"
                  >

                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-violet-50 shrink-0">
                      {service.imageUrl ? (
                        <img
                          src={
                            service.imageUrl
                          }
                          alt={
                            service.name
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full grid place-items-center">
                          <Zap
                            size={20}
                            className="text-violet-400"
                          />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">

                      <p className="text-sm font-black truncate">
                        {
                          service.name
                        }
                      </p>

                      <p className="text-[10px] text-slate-400 mt-1 truncate">
                        {
                          service.description
                        }
                      </p>

                      <p className="text-sm font-black text-[#3956BC] mt-1">
                        {service.price !=
                        null
                          ? money(
                              service.price
                            )
                          : "Call for price"}

                        {service.duration && (
                          <span className="text-[9px] text-slate-400 ml-2">
                            ·{" "}
                            {
                              service.duration
                            }
                          </span>
                        )}
                      </p>

                    </div>

                    <div className="flex gap-1">

                      <button
                        onClick={() =>
                          setServiceModal(
                            service
                          )
                        }
                        className="p-2 text-slate-400 hover:text-[#3956BC]"
                      >
                        <Pencil
                          size={15}
                        />
                      </button>

                      <button
                        onClick={() =>
                          deleteService(
                            service.id
                          )
                        }
                        className="p-2 text-slate-400 hover:text-rose-500"
                      >
                        <Trash2
                          size={15}
                        />
                      </button>

                    </div>

                  </div>
                )
              )}

            </div>
          )}

        </div>
      )}

      {/* =====================================================
          ABOUT
      ===================================================== */}

      {tab === "about" && (
        <div className="max-w-3xl space-y-5">

          <Section
            title="About Us"
            description="This becomes the About section/page of your public website."
          >

            <Input
              label="About title"
              value={
                settings.aboutTitle
              }
              onChange={(value) =>
                updateSetting(
                  "aboutTitle",
                  value
                )
              }
              placeholder="About Our Business"
            />

            <Textarea
              label="About description"
              value={
                settings.aboutDescription
              }
              onChange={(value) =>
                updateSetting(
                  "aboutDescription",
                  value
                )
              }
              placeholder="Tell customers about your company..."
              rows={8}
            />

            <ImageUploader
              label="About image"
              value={
                settings.aboutImageUrl
              }
              onChange={(value) =>
                updateSetting(
                  "aboutImageUrl",
                  value
                )
              }
            />

          </Section>

          <button
            onClick={saveWebsite}
            disabled={saving}
            className="w-full py-4 rounded-2xl bg-[#3956BC] text-white font-black flex items-center justify-center gap-2"
          >
            {saving ? (
              <Loader2
                size={16}
                className="animate-spin"
              />
            ) : (
              <Save size={16} />
            )}

            Save About
          </button>

        </div>
      )}

      {/* =====================================================
          REVIEWS
      ===================================================== */}

      {tab === "reviews" && (
        <div className="space-y-4">

          <div>
            <h2 className="text-lg font-black text-slate-900">
              Customer Reviews
            </h2>

            <p className="text-[11px] text-slate-400 mt-1">
              These reviews can be displayed on
              your public website.
            </p>
          </div>

          {reviews.length ===
          0 ? (
            <div className="bg-white rounded-3xl border border-dashed border-slate-200 p-12 text-center">

              <Users
                size={36}
                className="mx-auto text-slate-300 mb-3"
              />

              <p className="font-black">
                No reviews available
              </p>

            </div>
          ) : (
            reviews.map(
              (review) => (
                <div
                  key={
                    review.id
                  }
                  className="bg-white rounded-2xl border border-slate-200 p-4"
                >

                  <div className="flex items-center justify-between gap-3">

                    <div>
                      <p className="text-sm font-black">
                        {
                          review.customerName ||
                          review.name ||
                          "Customer"
                        }
                      </p>

                      <p className="text-amber-500 text-xs mt-1">
                        {"★".repeat(
                          Math.max(
                            0,
                            Math.min(
                              5,
                              Number(
                                review.rating ||
                                  0
                              )
                            )
                          )
                        )}
                      </p>
                    </div>

                    <span className="text-[10px] font-black text-slate-400">
                      {review.rating}/5
                    </span>

                  </div>

                  {review.review && (
                    <p className="text-xs text-slate-500 leading-relaxed mt-3">
                      {review.review}
                    </p>
                  )}

                </div>
              )
            )
          )}

        </div>
      )}

      {/* =====================================================
          CONTACT
      ===================================================== */}

      {tab === "contact" && (
        <div className="max-w-3xl space-y-5">

          <Section
            title="Contact Page"
            description="Give customers multiple ways to contact the business."
          >

            <Input
              label="Contact headline"
              value={
                settings.contactHeadline
              }
              onChange={(value) =>
                updateSetting(
                  "contactHeadline",
                  value
                )
              }
              placeholder="Get In Touch"
            />

            <Textarea
              label="Contact description"
              value={
                settings.contactDescription
              }
              onChange={(value) =>
                updateSetting(
                  "contactDescription",
                  value
                )
              }
              placeholder="Have a question? Send us a message."
              rows={3}
            />

            <Toggle
              label="Show contact form"
              value={
                settings.showContactForm
              }
              onChange={(value) =>
                updateSetting(
                  "showContactForm",
                  value
                )
              }
            />

          </Section>

          <Section
            title="Social Media"
            description="These links appear in your website header/footer and contact section."
          >

            <Input
              label="Instagram"
              value={
                settings.instagramUrl
              }
              onChange={(value) =>
                updateSetting(
                  "instagramUrl",
                  value
                )
              }
              placeholder="https://instagram.com/yourbrand"
            />

            <Input
              label="Facebook"
              value={
                settings.facebookUrl
              }
              onChange={(value) =>
                updateSetting(
                  "facebookUrl",
                  value
                )
              }
              placeholder="https://facebook.com/yourbrand"
            />

            <Input
              label="YouTube"
              value={
                settings.youtubeUrl
              }
              onChange={(value) =>
                updateSetting(
                  "youtubeUrl",
                  value
                )
              }
              placeholder="https://youtube.com/@yourbrand"
            />

            <Input
              label="LinkedIn"
              value={
                settings.linkedinUrl
              }
              onChange={(value) =>
                updateSetting(
                  "linkedinUrl",
                  value
                )
              }
              placeholder="https://linkedin.com/company/yourbrand"
            />

            <Input
              label="X / Twitter"
              value={
                settings.twitterUrl
              }
              onChange={(value) =>
                updateSetting(
                  "twitterUrl",
                  value
                )
              }
              placeholder="https://x.com/yourbrand"
            />

            <Toggle
              label="Show social media links"
              value={
                settings.showSocial
              }
              onChange={(value) =>
                updateSetting(
                  "showSocial",
                  value
                )
              }
            />

          </Section>

          <button
            onClick={saveWebsite}
            disabled={saving}
            className="w-full py-4 rounded-2xl bg-[#3956BC] text-white font-black flex items-center justify-center gap-2"
          >
            {saving ? (
              <Loader2
                size={16}
                className="animate-spin"
              />
            ) : (
              <Save size={16} />
            )}

            Save Contact & Social
          </button>

        </div>
      )}

      {/* =====================================================
          DESIGN
      ===================================================== */}

      {tab === "design" && (
        <div className="grid lg:grid-cols-2 gap-5 items-start">

          <div className="space-y-5">

            <Section title="Website Theme">

              <div className="grid grid-cols-2 gap-2">
                {THEMES.map(
                  (theme) => (
                    <button
                      key={
                        theme.id
                      }
                      onClick={() =>
                        updateSetting(
                          "theme",
                          theme.id
                        )
                      }
                      className={`p-4 rounded-2xl border text-left ${
                        settings.theme ===
                        theme.id
                          ? "border-[#3956BC] bg-blue-50"
                          : "border-slate-200"
                      }`}
                    >
                      <div className="text-xl">
                        {theme.emoji}
                      </div>

                      <p className="text-xs font-black mt-2">
                        {
                          theme.name
                        }
                      </p>

                      <p className="text-[9px] text-slate-400 mt-1">
                        {
                          theme.description
                        }
                      </p>
                    </button>
                  )
                )}
              </div>

            </Section>

            <Section title="Brand Colours">

              <div className="space-y-3">

                <ColorRow
                  label="Primary"
                  value={
                    settings.primaryColor
                  }
                  onChange={(value) =>
                    updateSetting(
                      "primaryColor",
                      value
                    )
                  }
                />

                <ColorRow
                  label="Secondary"
                  value={
                    settings.secondaryColor
                  }
                  onChange={(value) =>
                    updateSetting(
                      "secondaryColor",
                      value
                    )
                  }
                />

                <ColorRow
                  label="Accent"
                  value={
                    settings.accentColor
                  }
                  onChange={(value) =>
                    updateSetting(
                      "accentColor",
                      value
                    )
                  }
                />

              </div>

            </Section>

            <Section title="Typography">

              <div className="grid grid-cols-2 gap-2">
                {FONTS.map(
                  (font) => (
                    <button
                      key={font}
                      onClick={() =>
                        updateSetting(
                          "headingFont",
                          font
                        )
                      }
                      style={{
                        fontFamily:
                          font,
                      }}
                      className={`p-2.5 rounded-xl border text-xs font-bold ${
                        settings.headingFont ===
                        font
                          ? "border-[#3956BC] bg-blue-50 text-[#3956BC]"
                          : "border-slate-200"
                      }`}
                    >
                      {font}
                    </button>
                  )
                )}
              </div>

            </Section>

            <Section title="Homepage Sections">

              <Toggle
                label="Products"
                value={
                  settings.showProducts
                }
                onChange={(value) =>
                  updateSetting(
                    "showProducts",
                    value
                  )
                }
              />

              <Toggle
                label="Services"
                value={
                  settings.showServices
                }
                onChange={(value) =>
                  updateSetting(
                    "showServices",
                    value
                  )
                }
              />

              <Toggle
                label="About Us"
                value={
                  settings.showAbout
                }
                onChange={(value) =>
                  updateSetting(
                    "showAbout",
                    value
                  )
                }
              />

              <Toggle
                label="Customer Reviews"
                value={
                  settings.showReviews
                }
                onChange={(value) =>
                  updateSetting(
                    "showReviews",
                    value
                  )
                }
              />

              <Toggle
                label="Contact"
                value={
                  settings.showContact !==
                  false
                }
                onChange={(value) =>
                  updateSetting(
                    "showContact",
                    value
                  )
                }
              />

            </Section>

            <button
              onClick={
                saveWebsite
              }
              disabled={saving}
              className="w-full py-4 bg-[#3956BC] text-white rounded-2xl font-black flex items-center justify-center gap-2"
            >
              {saving ? (
                <Loader2
                  size={16}
                  className="animate-spin"
                />
              ) : (
                <Save size={16} />
              )}

              Save Design
            </button>

          </div>

          <WebsitePreview
            settings={
              settings
            }
            products={
              products
            }
            services={
              services
            }
            reviews={
              reviews
            }
          />

        </div>
      )}

      {/* =====================================================
          SETTINGS
      ===================================================== */}

      {tab === "settings" && (
        <div className="max-w-3xl space-y-5">

          <Section title="Business Type">

            <div className="grid grid-cols-3 gap-2">
              {[
                [
                  "Product Based",
                  "🛍️",
                ],
                [
                  "Service Based",
                  "⚡",
                ],
                [
                  "Both",
                  "🧩",
                ],
              ].map(
                ([type, emoji]) => (
                  <button
                    key={type}
                    onClick={() =>
                      updateSetting(
                        "businessType",
                        type
                      )
                    }
                    className={`p-3 rounded-2xl border text-center ${
                      businessType ===
                      type
                        ? "border-[#3956BC] bg-blue-50 text-[#3956BC]"
                        : "border-slate-200"
                    }`}
                  >
                    <div className="text-xl">
                      {emoji}
                    </div>

                    <p className="text-[9px] font-black mt-1">
                      {type}
                    </p>
                  </button>
                )
              )}
            </div>

            <button
              onClick={
                saveBusinessType
              }
              disabled={saving}
              className="w-full py-3 rounded-xl bg-slate-900 text-white text-xs font-black"
            >
              Save Business Type
            </button>

          </Section>

          <Section title="Store Information">

            <Input
              label="Store Name"
              value={
                settings.storeName
              }
              onChange={(value) =>
                updateSetting(
                  "storeName",
                  value
                )
              }
            />

            <Input
              label="Store Slug"
              value={
                settings.storeSlug
              }
              onChange={(value) =>
                updateSetting(
                  "storeSlug",
                  slugify(value)
                )
              }
            />

            <Input
              label="Hero Headline"
              value={
                settings.heroHeadline
              }
              onChange={(value) =>
                updateSetting(
                  "heroHeadline",
                  value
                )
              }
            />

            <Textarea
              label="Hero Subline"
              value={
                settings.heroSubline
              }
              onChange={(value) =>
                updateSetting(
                  "heroSubline",
                  value
                )
              }
              rows={3}
            />

            <ImageUploader
              label="Hero Image"
              value={
                settings.heroImageUrl
              }
              onChange={(value) =>
                updateSetting(
                  "heroImageUrl",
                  value
                )
              }
            />

          </Section>

          <button
            onClick={saveWebsite}
            disabled={saving}
            className="w-full py-4 bg-[#3956BC] text-white rounded-2xl font-black flex items-center justify-center gap-2"
          >
            {saving ? (
              <Loader2
                size={16}
                className="animate-spin"
              />
            ) : (
              <Save size={16} />
            )}

            Save Settings
          </button>

        </div>
      )}

    </div>
  );
}

/* =========================================================
   COLOR ROW
========================================================= */

function ColorRow({
  label,
  value,
  onChange,
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[11px] font-bold text-slate-600">
        {label}
      </span>

      <div className="flex items-center gap-2">
        <code className="text-[10px] text-slate-400">
          {value}
        </code>

        <input
          type="color"
          value={value}
          onChange={(e) =>
            onChange(
              e.target.value
            )
          }
          className="w-9 h-9 rounded-xl border border-slate-200 cursor-pointer"
        />
      </div>
    </div>
  );
}

/* =========================================================
   WEBSITE PREVIEW
========================================================= */

function WebsitePreview({
  settings,
  products,
  services,
  reviews,
}) {
  return (
    <div className="lg:sticky lg:top-4">

      <div className="flex items-center justify-between mb-2">
        <p className="text-[10px] uppercase tracking-wider font-black text-slate-400">
          Live Website Preview
        </p>

        <span className="text-[9px] font-bold text-emerald-500">
          LIVE
        </span>
      </div>

      <div className="bg-slate-100 border border-slate-200 rounded-3xl p-3">
        <div className="bg-white rounded-2xl overflow-hidden">

          <div
            className="px-4 py-3 text-white flex justify-between items-center"
            style={{
              backgroundColor:
                settings.primaryColor ||
                "#3956BC",
            }}
          >
            <p className="text-xs font-black">
              {settings.storeName ||
                "Your Store"}
            </p>

            <div className="flex items-center gap-2">
              <span className="text-[9px]">
                Home
              </span>
              <span className="text-[9px]">
                Shop
              </span>
              <ShoppingBag size={12} />
            </div>
          </div>

          <div
            className="p-6 text-white"
            style={{
              background: settings.heroImageUrl
                ? `linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.55)),url(${settings.heroImageUrl}) center/cover`
                : `linear-gradient(135deg, ${
                    settings.primaryColor ||
                    "#3956BC"
                  }, ${
                    settings.secondaryColor ||
                    "#0f172a"
                  })`,
            }}
          >
            <p className="text-[9px] uppercase tracking-widest opacity-70">
              Mini Store
            </p>

            <h2 className="text-2xl font-black mt-2">
              {settings.heroHeadline ||
                settings.storeName}
            </h2>

            <p className="text-[10px] opacity-80 mt-2">
              {settings.heroSubline ||
                "Welcome to our store."}
            </p>

            <button
              className="mt-4 px-4 py-2 rounded-lg text-[9px] font-black"
              style={{
                backgroundColor:
                  settings.accentColor ||
                  "#f59e0b",
                color: "#111827",
              }}
            >
              Shop Now
            </button>
          </div>

          {settings.showProducts &&
            products.length > 0 && (
              <div className="p-4">
                <h3 className="text-xs font-black mb-3">
                  Featured Products
                </h3>

                <div className="grid grid-cols-2 gap-2">
                  {products
                    .slice(0, 4)
                    .map(
                      (product) => (
                        <div
                          key={
                            product.id
                          }
                          className="border border-slate-100 rounded-xl overflow-hidden"
                        >
                          <div className="h-20 bg-slate-100">
                            {product.imageUrl && (
                              <img
                                src={
                                  product.imageUrl
                                }
                                alt=""
                                className="w-full h-full object-cover"
                              />
                            )}
                          </div>

                          <div className="p-2">
                            <p className="text-[9px] font-black truncate">
                              {
                                product.name
                              }
                            </p>

                            <p className="text-[9px] text-[#3956BC] font-black">
                              {money(
                                product.price
                              )}
                            </p>
                          </div>
                        </div>
                      )
                    )}
                </div>
              </div>
            )}

          {settings.showServices &&
            services.length > 0 && (
              <div className="p-4 pt-1">
                <h3 className="text-xs font-black mb-2">
                  Services
                </h3>

                {services
                  .slice(0, 3)
                  .map(
                    (service) => (
                      <div
                        key={
                          service.id
                        }
                        className="flex justify-between items-center p-2 rounded-lg bg-slate-50 mb-1"
                      >
                        <p className="text-[9px] font-bold truncate">
                          {
                            service.name
                          }
                        </p>

                        <span className="text-[8px] font-black text-[#3956BC]">
                          Enquire
                        </span>
                      </div>
                    )
                  )}
              </div>
            )}

          {settings.showAbout && (
            <div className="border-t border-slate-100 p-4">
              <h3 className="text-xs font-black">
                {settings.aboutTitle ||
                  "About Us"}
              </h3>

              <p className="text-[9px] text-slate-400 mt-2 line-clamp-3">
                {settings.aboutDescription ||
                  "Tell customers about your business."}
              </p>
            </div>
          )}

          {settings.showReviews &&
            reviews.length > 0 && (
              <div className="border-t border-slate-100 p-4">
                <h3 className="text-xs font-black">
                  Customer Reviews
                </h3>

                <p className="text-[10px] text-amber-500 mt-2">
                  ★★★★★
                </p>

                <p className="text-[9px] text-slate-400">
                  {reviews.length} customer reviews
                </p>
              </div>
            )}

          <div className="border-t border-slate-100 p-4 text-center">
            <p className="text-[9px] text-slate-400">
              Contact · About · Social Media
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
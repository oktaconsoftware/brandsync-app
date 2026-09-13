"use client";

import { useEffect, useState } from "react";

import {
  Upload,
  Image as ImageIcon,
  Loader2,
  CheckCircle2,
  Copy,
  ExternalLink,
  RefreshCw,
  FileImage,
  Trash2,
  
} from "lucide-react";

const INITIAL_FORM = {
  name: "",
  templateCode: "",
  category: "Festival",
  templateType: "festival",
  festivalId: "",
  isActive: true,
};

const CATEGORY_OPTIONS = [
  {
    label: "Festival",
    value: "Festival",
    templateType: "festival",
  },
    {
    label: "Motivational",
    value: "Motivational",
    templateType: "motivational",
  },
  {
    label: "Business",
    value: "Business",
    templateType: "business",
  },
  {
    label: "Offer",
    value: "Offer",
    templateType: "offer",
  },
  {
    label: "Product",
    value: "Product",
    templateType: "product",
  },
  {
    label: "Service",
    value: "Service",
    templateType: "service",
  },
  {
    label: "Greeting",
    value: "Greeting",
    templateType: "greeting",
  },
  {
    label: "Announcement",
    value: "Announcement",
    templateType: "announcement",
  },
  {
    label: "Event",
    value: "Event",
    templateType: "event",
  },
];

export default function BrandPostTemplateUpload() {
  const [form, setForm] = useState(INITIAL_FORM);

  const [backgroundFile, setBackgroundFile] = useState(null);

  const [backgroundPreview, setBackgroundPreview] =
    useState("");

  const [templates, setTemplates] = useState([]);

  const [festivals, setFestivals] = useState([]);

  const [loading, setLoading] = useState(true);

  const [loadingFestivals, setLoadingFestivals] =
    useState(false);

  const [uploading, setUploading] = useState(false);

  const [error, setError] = useState("");

  const [message, setMessage] = useState("");

  const [deletingId, setDeletingId] = useState(null);

  async function loadTemplates() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "/api/admin/brandpost/template_Upload",
        {
          credentials: "same-origin",
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (!response.ok || !data?.success) {
        throw new Error(
          data?.error ||
            "Unable to load BrandPost templates."
        );
      }

      setTemplates(
        Array.isArray(data.templates)
          ? data.templates
          : []
      );
    } catch (err) {
      console.error(
        "LOAD BRANDPOST TEMPLATES ERROR:",
        err
      );

      setError(
        err?.message ||
          "Unable to load templates."
      );
    } finally {
      setLoading(false);
    }
  }

  async function loadFestivals() {
    try {
      setLoadingFestivals(true);

      const response = await fetch(
        "/api/admin/brandpost/template_Upload?data=festivals",
        {
          credentials: "same-origin",
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (!response.ok || !data?.success) {
        throw new Error(
          data?.error ||
            "Unable to load festivals."
        );
      }

      setFestivals(
        Array.isArray(data.festivals)
          ? data.festivals
          : []
      );
    } catch (err) {
      console.error(
        "LOAD FESTIVALS ERROR:",
        err
      );

      setError(
        err?.message ||
          "Unable to load festivals."
      );
    } finally {
      setLoadingFestivals(false);
    }
  }

  useEffect(() => {
    loadTemplates();
    loadFestivals();
  }, []);

  function updateField(field, value) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function handleCategoryChange(value) {
    const selectedCategory =
      CATEGORY_OPTIONS.find(
        (item) => item.value === value
      );

    setForm((previous) => ({
      ...previous,

      category: value,

      templateType:
        selectedCategory?.templateType ||
        value.toLowerCase(),

      /*
        Remove festival association
        when category is not Festival.
      */
      festivalId:
        value === "Festival"
          ? previous.festivalId
          : "",
    }));

    setError("");
  }

  function handleBackgroundChange(event) {
    const file =
      event.target.files?.[0];

    if (!file) {
      return;
    }

    setError("");
    setMessage("");

    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError(
        "Please upload a PNG, JPG, or WEBP image."
      );

      event.target.value = "";
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      setError(
        "Maximum template image size is 15MB."
      );

      event.target.value = "";
      return;
    }

    setBackgroundFile(file);

    const objectUrl =
      URL.createObjectURL(file);

    setBackgroundPreview(objectUrl);
  }

  function clearForm() {
    if (backgroundPreview) {
      URL.revokeObjectURL(
        backgroundPreview
      );
    }

    setForm({
      ...INITIAL_FORM,
    });

    setBackgroundFile(null);

    setBackgroundPreview("");

    const input =
      document.getElementById(
        "brandpost-background"
      );

    if (input) {
      input.value = "";
    }

    setError("");
    setMessage("");
  }

  async function uploadTemplate(event) {
    event.preventDefault();

    setError("");
    setMessage("");

    if (!form.name.trim()) {
      setError(
        "Template name is required."
      );
      return;
    }

    if (!form.templateCode.trim()) {
      setError(
        "Template ID / Code is required."
      );
      return;
    }

    if (!form.category) {
      setError(
        "Please select a category."
      );
      return;
    }

    if (
      form.category === "Festival" &&
      !form.festivalId
    ) {
      setError(
        "Please select a festival for this template."
      );
      return;
    }

    if (!backgroundFile) {
      setError(
        "Please select your template image."
      );
      return;
    }

    try {
      setUploading(true);

      const formData = new FormData();

      formData.append(
        "name",
        form.name.trim()
      );

      formData.append(
        "templateCode",
        form.templateCode.trim()
      );

      formData.append(
        "category",
        form.category
      );

      formData.append(
        "templateType",
        form.templateType
      );

      if (
        form.category === "Festival" &&
        form.festivalId
      ) {
        formData.append(
          "festivalId",
          form.festivalId
        );
      }

      formData.append(
        "isActive",
        form.isActive
          ? "true"
          : "false"
      );

      /*
        Only ONE image is uploaded.
        That image is used as:
        - template artwork
        - template preview
        - business editor artwork
      */
      formData.append(
        "background",
        backgroundFile
      );

      const response = await fetch(
        "/api/admin/brandpost/template_Upload",
        {
          method: "POST",
          body: formData,
          credentials: "same-origin",
        }
      );

      const data =
        await response.json();

      if (
        !response.ok ||
        !data?.success
      ) {
        throw new Error(
          data?.error ||
            "Template upload failed."
        );
      }

      setMessage(
        data.message ||
          "BrandPost template uploaded successfully."
      );

      clearForm();

      await loadTemplates();
    } catch (err) {
      console.error(
        "ADMIN BRANDPOST UPLOAD ERROR:",
        err
      );

      setError(
        err?.message ||
          "Template upload failed."
      );
    } finally {
      setUploading(false);
    }
  }

  async function copyText(value) {
    try {
      await navigator.clipboard.writeText(
        value
      );

      setMessage(
        "R2 key copied."
      );
    } catch {
      setError(
        "Unable to copy."
      );
    }
  }

  async function deleteTemplate(template) {
  if (!template?.id) {
    setError("Invalid template.");
    return;
  }

  const confirmed = window.confirm(
    `Delete "${template.name}"?\n\nThis will permanently delete the template from the database and its image from R2.`
  );

  if (!confirmed) {
    return;
  }

  try {
    setDeletingId(template.id);
    setError("");
    setMessage("");

    const response = await fetch(
      `/api/admin/brandpost/template_Upload?id=${encodeURIComponent(
        template.id
      )}`,
      {
        method: "DELETE",
        credentials: "same-origin",
        cache: "no-store",
      }
    );

    const data = await response.json();

    if (!response.ok || !data?.success) {
      throw new Error(
        data?.error ||
          "Unable to delete template."
      );
    }

    // Remove immediately from UI
    setTemplates((previous) =>
      previous.filter(
        (item) => item.id !== template.id
      )
    );

    setMessage(
      data.message ||
        "Template deleted successfully."
    );
  } catch (err) {
    console.error(
      "ADMIN BRANDPOST DELETE ERROR:",
      err
    );

    setError(
      err?.message ||
        "Unable to delete template."
    );
  } finally {
    setDeletingId(null);
  }
}

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              BrandPost Templates
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Upload your Canva / Photoshop
              designs and publish them for
              businesses.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              loadTemplates();
              loadFestivals();
            }}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={
                loading
                  ? "animate-spin"
                  : ""
              }
            />

            Refresh
          </button>
        </div>

        {/* SUCCESS */}
        {message && (
          <div className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
            <CheckCircle2 size={18} />
            {message}
          </div>
        )}

        {/* ERROR */}
        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[430px_1fr]">

          {/* ================================= */}
          {/* UPLOAD FORM */}
          {/* ================================= */}
          <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b border-slate-100 px-5 py-4">
              <h2 className="text-base font-bold text-slate-900">
                Upload BrandPost
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Upload one artwork. The same
                image will be used as the
                template preview.
              </p>
            </div>

            <form
              onSubmit={uploadTemplate}
              className="space-y-5 p-5"
            >

              {/* TEMPLATE NAME */}
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500">
                  Template Name
                </label>

                <input
                  value={form.name}
                  onChange={(e) =>
                    updateField(
                      "name",
                      e.target.value
                    )
                  }
                  placeholder="Happy Shravan"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
                />
              </div>

              {/* TEMPLATE CODE */}
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500">
                  Template ID / Code
                </label>

                <input
                  value={form.templateCode}
                  onChange={(e) =>
                    updateField(
                      "templateCode",
                      e.target.value
                    )
                  }
                  placeholder="SHRAVAN-001"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
                />

                <p className="mt-1 text-[11px] text-slate-400">
                  Example: SHRAVAN-001,
                  GANESH-001, OFFER-001
                </p>
              </div>

              {/* CATEGORY */}
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500">
                  Category
                </label>

                <select
                  value={form.category}
                  onChange={(e) =>
                    handleCategoryChange(
                      e.target.value
                    )
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
                >
                  {CATEGORY_OPTIONS.map(
                    (category) => (
                      <option
                        key={
                          category.value
                        }
                        value={
                          category.value
                        }
                      >
                        {category.label}
                      </option>
                    )
                  )}
                </select>
              </div>

              {/* FESTIVAL */}
              {form.category ===
                "Festival" && (
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500">
                    Festival
                  </label>

                  {loadingFestivals ? (
                    <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-500">
                      <Loader2
                        size={16}
                        className="animate-spin"
                      />

                      Loading festivals...
                    </div>
                  ) : (
                    <select
                      value={
                        form.festivalId
                      }
                      onChange={(e) =>
                        updateField(
                          "festivalId",
                          e.target.value
                        )
                      }
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
                    >
                      <option value="">
                        Select Festival
                      </option>

                      {festivals.map(
                        (festival) => (
                          <option
                            key={
                              festival.id
                            }
                            value={
                              festival.id
                            }
                          >
                            {festival.name}
                            {" — "}
                            {formatFestivalDate(
                              festival.festivalDate
                            )}
                            {festival.year
                              ? ` (${festival.year})`
                              : ""}
                          </option>
                        )
                      )}
                    </select>
                  )}

                  <p className="mt-1 text-[11px] text-slate-400">
                    Festivals come directly
                    from your festivals table.
                  </p>
                </div>
              )}

              {/* TEMPLATE IMAGE */}
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500">
                  Template Artwork
                </label>

                <label
                  htmlFor="brandpost-background"
                  className="block cursor-pointer rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 p-4 transition hover:border-blue-400 hover:bg-blue-50/30"
                >
                  {backgroundPreview ? (
                    <div className="relative">
                      <img
                        src={
                          backgroundPreview
                        }
                        alt="BrandPost template"
                        className="mx-auto max-h-[440px] w-full rounded-lg object-contain shadow-sm"
                      />

                      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-3 py-1.5 text-[11px] font-semibold text-white">
                        Click to change
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-12">
                      <FileImage
                        size={36}
                        className="text-slate-400"
                      />

                      <p className="mt-3 text-sm font-bold text-slate-700">
                        Select Template Image
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        PNG, JPG or WEBP
                      </p>

                      <p className="mt-1 text-xs font-semibold text-slate-500">
                        Recommended: 1080 ×
                        1350
                      </p>
                    </div>
                  )}

                  <input
                    id="brandpost-background"
                    type="file"
                    hidden
                    accept="image/png,image/jpeg,image/webp"
                    onChange={
                      handleBackgroundChange
                    }
                  />
                </label>

                {backgroundFile && (
                  <div className="mt-2 flex items-center justify-between gap-3 rounded-lg bg-slate-50 px-3 py-2">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-slate-700">
                        {backgroundFile.name}
                      </p>

                      <p className="text-[10px] text-slate-400">
                        {formatFileSize(
                          backgroundFile.size
                        )}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (
                          backgroundPreview
                        ) {
                          URL.revokeObjectURL(
                            backgroundPreview
                          );
                        }

                        setBackgroundFile(
                          null
                        );
                        setBackgroundPreview(
                          ""
                        );

                        const input =
                          document.getElementById(
                            "brandpost-background"
                          );

                        if (input) {
                          input.value = "";
                        }
                      }}
                      className="shrink-0 rounded-lg p-2 text-red-500 hover:bg-red-50"
                      title="Remove image"
                    >
                      <Trash2
                        size={15}
                      />
                    </button>
                  </div>
                )}
              </div>

              {/* BUSINESS BRANDING INFO */}
              <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4">
                <p className="text-xs font-bold text-blue-900">
                  Automatic Business Branding
                </p>

                <p className="mt-1 text-[11px] leading-relaxed text-blue-700">
                  When a business uses this
                  template, its Logo, Business
                  Name, Mobile Number and Website
                  will be attached automatically
                  from the business database.
                </p>
              </div>

              {/* PUBLISH */}
              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    Publish immediately
                  </p>

                  <p className="mt-1 text-[11px] text-slate-500">
                    Published templates will be
                    visible to businesses.
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={
                    form.isActive
                  }
                  onChange={(e) =>
                    updateField(
                      "isActive",
                      e.target.checked
                    )
                  }
                  className="h-5 w-5 rounded border-slate-300"
                />
              </label>

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={uploading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {uploading ? (
                  <>
                    <Loader2
                      size={18}
                      className="animate-spin"
                    />
                    Uploading to R2...
                  </>
                ) : (
                  <>
                    <Upload size={18} />
                    Upload BrandPost
                  </>
                )}
              </button>
            </form>
          </section>

          {/* ================================= */}
          {/* EXISTING TEMPLATES */}
          {/* ================================= */}
          <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Uploaded Templates
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  {templates.length} templates
                </p>
              </div>

              <div className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600">
                R2 Storage
              </div>
            </div>

            {loading ? (
              <div className="flex min-h-[500px] items-center justify-center">
                <Loader2
                  size={32}
                  className="animate-spin text-blue-600"
                />
              </div>
            ) : templates.length ===
              0 ? (
              <div className="flex min-h-[500px] flex-col items-center justify-center px-6 text-center">
                <ImageIcon
                  size={42}
                  className="text-slate-300"
                />

                <h3 className="mt-3 text-sm font-bold text-slate-700">
                  No templates yet
                </h3>

                <p className="mt-1 max-w-sm text-xs text-slate-400">
                  Upload your first BrandPost
                  from the left.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3">
                {templates.map(
                  (template) => (
                   <TemplateCard
  key={template.id}
  template={template}
  onCopy={copyText}
  onDelete={deleteTemplate}
  deleting={deletingId === template.id}
/>
                  )
                )}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}


export function TemplateCard({
  template,
  onCopy,
  onDelete,
  deleting,
}) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-md">
      
      {/* 1. SMALLER IMAGE: Replaced aspect-[4/5] with a fixed height (h-40) */}
      <div className="relative h-40 w-full shrink-0 overflow-hidden bg-slate-100">
        <img
          src={template.previewUrl}
          alt={template.name}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
        />

        <div className="absolute left-2 top-2">
          <span
            className={`rounded-full px-2.5 py-1 text-[10px] font-bold shadow-sm ${
              template.isActive
                ? "bg-emerald-500 text-white"
                : "bg-slate-900/80 text-white backdrop-blur-sm"
            }`}
          >
            {template.isActive ? "Published" : "Draft"}
          </span>
        </div>
      </div>

      {/* 2. CARD BODY: flex-1 ensures the content stretches */}
      <div className="flex flex-1 flex-col p-4">
        
        <div className="mb-3">
          {/* line-clamp-1 prevents long titles from breaking the layout */}
          <h3 className="line-clamp-1 text-sm font-bold text-slate-900" title={template.name}>
            {template.name}
          </h3>

          <p className="mt-1 flex items-center text-xs font-medium text-slate-500">
            {template.templateType}
            <span className="mx-1.5 text-slate-300">•</span>
            {template.width} × {template.height}
          </p>
        </div>

        {template.festivalName && (
          <div className="mb-4 inline-flex flex-col items-start rounded-lg bg-purple-50 px-3 py-1.5">
            <span className="text-[9px] font-bold uppercase tracking-wider text-purple-400">
              Festival
            </span>
            <span className="truncate text-xs font-semibold text-purple-800">
              {template.festivalName}
            </span>
          </div>
        )}

        {/* 3. PINNED BUTTONS: mt-auto pushes buttons to the bottom. 
            grid-cols-3 makes them perfectly equal in size. */}
        <div className="mt-auto grid grid-cols-3 gap-2 border-t border-slate-100 pt-3">
          
          <button
            type="button"
            onClick={() => onCopy(template.r2ObjectKey)}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
            title="Copy R2 Key"
          >
            <Copy size={14} />
            <span className="hidden sm:inline-block">Copy</span>
          </button>

          <a
            href={template.imageUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-2 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-700"
            title="Open Image"
          >
            <ExternalLink size={14} />
            <span className="hidden sm:inline-block">Open</span>
          </a>

          <button
            type="button"
            onClick={() => onDelete(template)}
            disabled={deleting}
            className="flex items-center justify-center gap-1.5 rounded-lg bg-red-50 px-2 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
            title="Delete Template"
          >
            {deleting ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Trash2 size={14} />
            )}
            <span className="hidden sm:inline-block">
              {deleting ? "..." : "Delete"}
            </span>
          </button>

        </div>
      </div>
    </div>
  );
}

function formatFestivalDate(
  dateValue
) {
  if (!dateValue) return "";

  const date =
    new Date(`${dateValue}T00:00:00`);

  if (
    Number.isNaN(date.getTime())
  ) {
    return dateValue;
  }

  return date.toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
    }
  );
}

function formatFileSize(bytes) {
  if (!bytes) return "0 KB";

  if (bytes < 1024 * 1024) {
    return `${(
      bytes / 1024
    ).toFixed(1)} KB`;
  }

  return `${(
    bytes /
    (1024 * 1024)
  ).toFixed(2)} MB`;
}
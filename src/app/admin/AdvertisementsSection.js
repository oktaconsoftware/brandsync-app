"use client";

import React, { useState, useEffect, useRef } from "react";
import { Plus, Edit, Trash2, X, AlertCircle, Loader2, UploadCloud } from "lucide-react";
import toast from "react-hot-toast";

const MAX_FILE_SIZE = 100 * 1024; // 100 KB

const compressImage = (file, maxSizeBytes = 100 * 1024) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;

        const MAX_DIM = 1200;
        if (width > MAX_DIM || height > MAX_DIM) {
          if (width > height) {
            height = Math.round((height * MAX_DIM) / width);
            width = MAX_DIM;
          } else {
            width = Math.round((width * MAX_DIM) / height);
            height = MAX_DIM;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        let quality = 0.9;

        const tryCompress = (q) => {
          canvas.toBlob(
            (blob) => {
              if (!blob) {
                reject(new Error("Canvas compression failed"));
                return;
              }
              if (blob.size <= maxSizeBytes || q <= 0.1) {
                const originalName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
                const compressedFile = new File([blob], `${originalName}_compressed.jpg`, {
                  type: "image/jpeg",
                  lastModified: Date.now(),
                });
                resolve(compressedFile);
              } else {
                if (q > 0.3) {
                  tryCompress(q - 0.15);
                } else {
                  width = Math.round(width * 0.8);
                  height = Math.round(height * 0.8);
                  canvas.width = width;
                  canvas.height = height;
                  ctx.drawImage(img, 0, 0, width, height);
                  tryCompress(0.7);
                }
              }
            },
            "image/jpeg",
            q
          );
        };

        tryCompress(quality);
      };
      img.onerror = (err) => reject(err);
    };
    reader.onerror = (err) => reject(err);
  });
};

export default function AdvertisementsSection() {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [compressing, setCompressing] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAd, setEditingAd] = useState(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [href, setHref] = useState("");
  const [status, setStatus] = useState("active");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const inputRef = useRef(null);

  // Auto clean up blob urls on unmount or when imagePreview changes to prevent memory leaks
  useEffect(() => {
    return () => {
      if (imagePreview && imagePreview.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const fetchAds = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/ads");
      const data = await res.json();
      if (data.success) {
        setAds(data.ads);
      } else {
        toast.error(data.message || "Failed to load ads");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to connect to server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAds();
  }, []);

  const handleOpenCreate = () => {
    setEditingAd(null);
    setTitle("");
    setDescription("");
    setHref("");
    setStatus("active");
    setImageFile(null);
    setImagePreview("");
    setErrorMsg("");
    setIsModalOpen(true);
  };

  const handleOpenEdit = (ad) => {
    setEditingAd(ad);
    setTitle(ad.title || "");
    setDescription(ad.description || "");
    setHref(ad.href || "");
    setStatus(ad.status || "active");
    setImageFile(null);
    setImagePreview(ad.imageUrl || "");
    setErrorMsg("");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingAd(null);
    setImageFile(null);
    setImagePreview("");
  };

  const processFile = async (file) => {
    setErrorMsg("");
    if (!file) return;

    if (file.type !== "image/png" && file.type !== "image/jpeg" && file.type !== "image/jpg") {
      setErrorMsg("Only PNG, JPG or JPEG images are allowed.");
      setImageFile(null);
      setImagePreview(editingAd ? editingAd.imageUrl : "");
      return;
    }

    console.log("[ADS COMPRESSION] Original:", {
      name: file.name,
      type: file.type,
      size: file.size,
    });

    setCompressing(true);
    try {
      const compressed = await compressImage(file, MAX_FILE_SIZE);
      setImageFile(compressed);
      const objectUrl = URL.createObjectURL(compressed);
      setImagePreview(objectUrl);

      console.log("[ADS COMPRESSION] Final:", {
        name: compressed.name,
        type: compressed.type,
        size: compressed.size,
      });
    } catch (err) {
      console.error("Compression error:", err);
      setErrorMsg("Failed to compress image.");
      setImageFile(null);
      setImagePreview(editingAd ? editingAd.imageUrl : "");
    } finally {
      setCompressing(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    processFile(file);
    e.target.value = "";
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    processFile(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!title.trim()) {
      setErrorMsg("Title is required.");
      return;
    }

    if (!editingAd && !imageFile) {
      setErrorMsg("Advertisement image is required.");
      return;
    }

    if (compressing) {
      setErrorMsg("Image is still compressing, please wait...");
      return;
    }

    if (imageFile) {
      if (imageFile.type !== "image/png" && imageFile.type !== "image/jpeg" && imageFile.type !== "image/jpg") {
        setErrorMsg("Only PNG, JPG or JPEG images are allowed.");
        return;
      }
      if (imageFile.size > MAX_FILE_SIZE) {
        setErrorMsg("Image size must be 100 KB or less.");
        return;
      }
    }

    setSubmitting(true);
    try {
      console.log("[ADS UPLOAD] Sending:", {
        name: imageFile?.name,
        type: imageFile?.type,
        size: imageFile?.size,
      });

      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("href", href);
      if (editingAd) {
        formData.append("status", status);
      }
      if (imageFile) {
        formData.append("image", imageFile);
      }

      const url = editingAd ? `/api/admin/ads/${editingAd.id}` : "/api/admin/ads";
      const method = editingAd ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        toast.success(data.message);
        closeModal();
        fetchAds();
      } else {
        setErrorMsg(data.message || "Operation failed");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("An unexpected error occurred.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this advertisement?")) return;

    try {
      const res = await fetch(`/api/admin/ads/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (data.success) {
        toast.success(data.message);
        setAds(ads.filter((ad) => ad.id !== id));
      } else {
        toast.error(data.message || "Failed to delete");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete advertisement");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">Advertisements Management</h2>
          <p className="text-xs text-slate-500 mt-0.5">Manage promotional banners and advertisements.</p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 sm:py-2 rounded-xl text-sm font-medium transition-colors shadow-xs w-full sm:w-auto shrink-0 cursor-pointer"
        >
          <Plus size={16} /> Create Advertisement
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-slate-400" />
          <span className="ml-2 text-sm text-slate-500">Loading advertisements...</span>
        </div>
      ) : ads.length === 0 ? (
        <div className="text-center py-12 border border-slate-200 rounded-2xl bg-white">
          <p className="text-sm text-slate-500">No advertisements found.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Mobile Card Layout (visible on small screens, hidden on md+) */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {ads.map((ad) => (
              <div key={ad.id} className="border border-slate-200 rounded-2xl p-4 bg-white shadow-2xs space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {ad.imageUrl ? (
                      <img src={ad.imageUrl} alt={ad.title} className="h-10 w-16 object-cover rounded-lg border border-slate-200 shrink-0" />
                    ) : (
                      <div className="h-10 w-16 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-center shrink-0">
                        <span className="text-[10px] text-slate-400">No Image</span>
                      </div>
                    )}
                    <div className="min-w-0">
                      <h4 className="font-semibold text-slate-900 text-sm leading-snug truncate">{ad.title}</h4>
                      <span
                        className={`inline-flex items-center mt-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          ad.status === "active" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {ad.status === "active" ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => handleOpenEdit(ad)}
                      className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors inline-flex items-center cursor-pointer"
                      title="Edit"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(ad.id)}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors inline-flex items-center cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {ad.description && (
                  <div className="text-xs">
                    <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px] block mb-0.5">Description</span>
                    <p className="text-slate-500 break-words line-clamp-3">{ad.description}</p>
                  </div>
                )}

                {ad.href && (
                  <div className="text-xs">
                    <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px] block mb-0.5">Redirect URL</span>
                    <p className="text-blue-600 hover:underline break-all">{ad.href}</p>
                  </div>
                )}

                <div className="text-[10px] text-slate-400 pt-2 border-t border-slate-100 flex justify-between">
                  <span>Created {new Date(ad.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table View (visible on md+, hidden on mobile) */}
          <div className="hidden md:block border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/75 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    <th className="p-4 w-24">Image</th>
                    <th className="p-4 w-1/4">Title</th>
                    <th className="p-4 w-1/3">Description</th>
                    <th className="p-4 w-24">Status</th>
                    <th className="p-4 w-28 hidden lg:table-cell">Created</th>
                    <th className="p-4 text-right w-24">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {ads.map((ad) => (
                    <tr key={ad.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4">
                        {ad.imageUrl ? (
                          <img src={ad.imageUrl} alt={ad.title} className="h-10 w-16 object-cover rounded-lg border border-slate-200" />
                        ) : (
                          <span className="text-xs text-slate-400">No Image</span>
                        )}
                      </td>
                      <td className="p-4 font-semibold text-slate-900 break-words">{ad.title}</td>
                      <td className="p-4 text-slate-500 break-words max-w-xs">{ad.description || "—"}</td>
                      <td className="p-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            ad.status === "active" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {ad.status === "active" ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="p-4 text-slate-500 text-xs hidden lg:table-cell">
                        {new Date(ad.createdAt).toLocaleDateString()}
                      </td>
                      <td className="p-4 text-right space-x-1 whitespace-nowrap">
                        <button
                          onClick={() => handleOpenEdit(ad)}
                          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors inline-flex items-center cursor-pointer"
                          title="Edit"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(ad.id)}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors inline-flex items-center cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-150 flex flex-col max-h-[calc(100vh-32px)]">
            <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-slate-100 shrink-0">
              <h3 className="font-bold text-slate-900 text-base">
                {editingAd ? "Edit Advertisement" : "Create Advertisement"}
              </h3>
              <button
                onClick={closeModal}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 overflow-y-auto flex-1">
              {errorMsg && (
                <div className="flex items-center gap-2 p-3 text-xs bg-rose-50 text-rose-700 rounded-xl border border-rose-100 shrink-0">
                  <AlertCircle size={16} className="shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Title & Status: Grid on sm+, single-col on mobile (if editing) */}
              <div className={editingAd ? "grid grid-cols-1 sm:grid-cols-3 gap-4" : "space-y-1.5"}>
                <div className={editingAd ? "sm:col-span-2 space-y-1.5" : "space-y-1.5"}>
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Title *</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    maxLength={255}
                    required
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    placeholder="Advertisement Title"
                  />
                </div>

                {editingAd && (
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none"
                  placeholder="Optional description"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Redirect URL (Href)</label>
                <input
                  type="text"
                  value={href}
                  onChange={(e) => setHref(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  placeholder="https://example.com"
                />
              </div>

              {/* Upload dropzone area */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                  Advertisement Image {!editingAd && "*"}
                </label>
                
                <div
                  onClick={() => inputRef.current?.click()}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragEnter={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                  }}
                  onDrop={handleDrop}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      inputRef.current?.click();
                    }
                  }}
                  tabIndex={0}                  className={`w-full min-h-[160px] border-2 border-dashed rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
                    isDragging
                      ? "border-blue-500 bg-blue-50/30"
                      : "border-slate-200 hover:border-slate-300 hover:bg-slate-50/50 bg-white"
                  }`}
                  aria-label="Upload advertisement image. PNG, JPG or JPEG format, auto-compressed to 100 KB or less."
                >
                  <input
                    type="file"
                    ref={inputRef}
                    accept="image/png,image/jpeg,image/jpg"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                  
                  {imagePreview ? (
                    <div className="flex flex-col items-center justify-center p-4 text-center space-y-3 w-full">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="h-28 max-w-full object-contain rounded-lg border border-slate-200 shadow-sm"
                      />
                      <div className="text-xs w-full px-2">
                        <p className="font-semibold text-slate-700 truncate max-w-full">
                          {imageFile ? imageFile.name : (editingAd ? "Current Banner Image" : "")}
                        </p>
                        {imageFile && (
                          <p className="text-slate-400 mt-0.5">
                            {(imageFile.size / 1024).toFixed(1)} KB {compressing && "(Compressing...)"}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          inputRef.current?.click();
                        }}
                        disabled={compressing}
                        className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer border border-slate-200/50 disabled:opacity-50"
                      >
                        Change Image
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center p-6 text-center space-y-2">
                      <UploadCloud className={`h-8 w-8 transition-all ${isDragging ? "text-blue-600 scale-110 animate-pulse" : "text-slate-400"}`} />
                      <div className="text-xs">
                        <p className="font-bold text-slate-700">Drop image file here</p>
                        <p className="text-slate-400 mt-0.5">or click to browse file system</p>
                      </div>
                    </div>
                  )}
                </div>
                <p className="text-[11px] text-slate-400 text-center">PNG, JPG or JPEG • Auto-compressed to 100 KB or less</p>
              </div>
 
              {/* Form Buttons */}
              <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={submitting || compressing}
                  className="w-full sm:w-auto px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors text-center cursor-pointer disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting || compressing}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors shadow-xs disabled:opacity-50 cursor-pointer"
                >
                  {(submitting || compressing) && <Loader2 size={16} className="animate-spin" />}
                  {compressing ? "Compressing..." : (editingAd ? "Update Advertisement" : "Create Advertisement")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
"use client";

import { useState, useRef } from "react";
import { Upload, Trash2 } from "lucide-react";

const themeStyles = {
  general: {
    card: "bg-white border border-gray-200 rounded-xl p-4 sm:p-6 shadow-sm",
    input: "w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none",
    btn: "bg-blue-600 text-white hover:bg-blue-700 px-6 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer",
    heading: "text-lg font-bold text-gray-800 mb-4",
    text: "text-gray-700",
    label: "block text-sm font-medium text-gray-700 mb-1",
    subtext: "text-xs text-gray-400 mt-1",
    avatarPlaceholder: "w-20 h-20 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-2xl border-2 border-dashed border-blue-200",
    avatarImage: "w-20 h-20 rounded-full object-cover border border-gray-200 shadow-sm",
    uploadBtn: "cursor-pointer bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-2 shadow-sm",
    removeBtn: "border border-red-200 hover:bg-red-50 text-red-600 px-3 py-2 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer"
  },
  software: {
    card: "bg-white border border-indigo-100 rounded-2xl p-4 sm:p-6 shadow-sm shadow-indigo-100/30",
    input: "w-full px-4 py-2 border border-indigo-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none bg-slate-50/50",
    btn: "bg-indigo-600 text-white hover:bg-indigo-700 px-6 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer shadow-md shadow-indigo-500/10",
    heading: "text-lg font-bold text-indigo-950 mb-4",
    text: "text-indigo-900",
    label: "block text-sm font-semibold text-indigo-950 mb-1",
    subtext: "text-xs text-indigo-400 mt-1",
    avatarPlaceholder: "w-20 h-20 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-2xl border-2 border-dashed border-indigo-200",
    avatarImage: "w-20 h-20 rounded-2xl object-cover border border-indigo-200 shadow-sm",
    uploadBtn: "cursor-pointer bg-white border border-indigo-200 hover:bg-indigo-50 text-indigo-700 px-4 py-2 rounded-xl text-xs font-semibold transition-colors inline-flex items-center gap-2 shadow-sm",
    removeBtn: "border border-red-200 hover:bg-red-50 text-red-600 px-3 py-2 rounded-xl text-xs font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer"
  },
  technical: {
    card: "bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-6 text-slate-350 font-mono shadow-xl relative overflow-hidden",
    input: "w-full px-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-emerald-400 focus:ring-1 focus:ring-emerald-550 focus:border-emerald-550 focus:outline-none font-mono",
    btn: "bg-emerald-600 text-slate-955 hover:bg-emerald-500 px-6 py-2 rounded-lg text-sm font-bold transition-all cursor-pointer font-mono active:scale-95 shadow-lg shadow-emerald-950/20",
    heading: "text-lg font-bold text-emerald-400 mb-4 border-b border-slate-800 pb-3 flex items-center gap-2",
    text: "text-slate-400",
    label: "block text-xs font-bold text-slate-400 mb-1 uppercase tracking-wider",
    subtext: "text-[10px] text-slate-500 mt-1",
    avatarPlaceholder: "w-20 h-20 rounded-full bg-slate-950 text-emerald-400 flex items-center justify-center font-bold text-2xl border border-emerald-900/50",
    avatarImage: "w-20 h-20 rounded-full object-cover border border-emerald-900 shadow-md",
    uploadBtn: "cursor-pointer bg-slate-950 border border-slate-800 hover:bg-slate-900 text-slate-300 px-4 py-2 rounded-lg text-xs font-bold transition-colors inline-flex items-center gap-2 font-mono",
    removeBtn: "border border-rose-900/40 hover:bg-rose-950/20 text-rose-400 px-3 py-2 rounded-lg text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer font-mono"
  },
  finance: {
    card: "bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm",
    input: "w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-teal-600 focus:border-teal-650 focus:outline-none bg-slate-50/30",
    btn: "bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer shadow-sm",
    heading: "text-lg font-bold text-slate-800 mb-4",
    text: "text-slate-700",
    label: "block text-sm font-medium text-slate-600 mb-1",
    subtext: "text-xs text-slate-400 mt-1",
    avatarPlaceholder: "w-20 h-20 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center font-bold text-2xl border-2 border-dashed border-teal-200",
    avatarImage: "w-20 h-20 rounded-full object-cover border border-teal-100 shadow-sm",
    uploadBtn: "cursor-pointer bg-white border border-slate-350 hover:bg-slate-50 text-slate-700 px-4 py-2 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-2 shadow-sm",
    removeBtn: "border border-red-200 hover:bg-red-50 text-red-600 px-3 py-2 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer"
  }
};

export default function Profile({ profile, onRefresh, showToast, theme = "general" }) {
  const styles = themeStyles[theme] || themeStyles.general;

  const [profileForm, setProfileForm] = useState({
    name: profile?.name || "",
    email: profile?.email || "",
    mobileNo: profile?.mobileNo || "",
    image: profile?.image || ""
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(profile?.image || "");
  const [isRemovingImage, setIsRemovingImage] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isPngExtension = file.name.toLowerCase().endsWith(".png");
    const isPngMime = file.type === "image/png";

    if (!isPngExtension || !isPngMime) {
      showToast("Only PNG images are allowed.", "error");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      showToast("Image size must be less than 5MB.", "error");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const arr = new Uint8Array(event.target.result).subarray(0, 4);
      if (arr[0] !== 0x89 || arr[1] !== 0x50 || arr[2] !== 0x4E || arr[3] !== 0x47) {
        showToast("Invalid PNG file signature. Please select a genuine PNG image.", "error");
        if (fileInputRef.current) fileInputRef.current.value = "";
        return;
      }

      setImageFile(file);
      setIsRemovingImage(false);
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
      showToast("PNG image selected successfully.");
    };
    reader.readAsArrayBuffer(file.slice(0, 4));
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview("");
    setIsRemovingImage(true);
    if (fileInputRef.current) fileInputRef.current.value = "";
    showToast("Profile image marked for removal. Save profile to apply.");
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setProfileLoading(true);

    try {
      let imagePayload = profileForm.image;

      if (isRemovingImage) {
        imagePayload = null;
      } else if (imageFile) {
        const base64 = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(imageFile);
        });
        imagePayload = base64;
      }

      const res = await fetch("/api/support/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: profileForm.name,
          email: profileForm.email,
          mobileNo: profileForm.mobileNo,
          image: imagePayload
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update profile");
      
      showToast("Profile updated successfully!");
      onRefresh();
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setProfileLoading(false);
    }
  };

  return (
    <div className={styles.card}>
      {theme === "technical" && (
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none select-none font-mono text-8xl font-semibold">
          &#123;&#125;
        </div>
      )}
      <h3 className={styles.heading}>
        {theme === "technical" && <span className="text-emerald-500 font-semibold">&#62;_</span>}
        Edit Support Profile
      </h3>
      
      <form onSubmit={handleProfileUpdate} className="space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-6 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="relative shrink-0">
            {imagePreview ? (
              <img 
                src={imagePreview} 
                alt="Profile Preview" 
                className={styles.avatarImage}
              />
            ) : (
              <div className={styles.avatarPlaceholder}>
                {profileForm.name?.charAt(0) || "S"}
              </div>
            )}
          </div>
          <div className="flex-1 space-y-2 text-center sm:text-left">
            <label className={styles.label}>Profile Picture (PNG Only)</label>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
              <label className={styles.uploadBtn}>
                <Upload size={14} /> Select PNG
                <input 
                  type="file" 
                  ref={fileInputRef}
                  accept=".png,image/png" 
                  onChange={handleImageSelect}
                  className="hidden" 
                />
              </label>
              {(imagePreview || imageFile) && (
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className={styles.removeBtn}
                >
                  <Trash2 size={14} /> Remove
                </button>
              )}
            </div>
            <p className={styles.subtext}>Strictly accepts valid `.png` files up to 5MB.</p>
          </div>
        </div>

        <div>
          <label className={styles.label}>Full Name</label>
          <input
            type="text"
            value={profileForm.name}
            onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
            required
            className={styles.input}
          />
        </div>
        <div>
          <label className={styles.label}>Email Address</label>
          <input
            type="email"
            value={profileForm.email}
            onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
            required
            className={styles.input}
          />
        </div>
        <div>
          <label className={styles.label}>Mobile Number</label>
          <input
            type="text"
            value={profileForm.mobileNo}
            onChange={(e) => setProfileForm({ ...profileForm, mobileNo: e.target.value })}
            className={styles.input}
          />
        </div>
        <button
          type="submit"
          disabled={profileLoading}
          className={styles.btn}
        >
          {profileLoading ? "Saving..." : "Save Profile Changes"}
        </button>
      </form>
    </div>
  );
}

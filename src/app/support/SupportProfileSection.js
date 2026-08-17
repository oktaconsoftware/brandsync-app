"use client";

import { useState, useRef } from "react";
import { Upload, Trash2 } from "lucide-react";

export default function SupportProfileSection({ profile, onRefresh, showToast }) {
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
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 max-w-2xl p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-4">Edit Support Profile</h3>
      
      <form onSubmit={handleProfileUpdate} className="space-y-6">
        <div className="flex items-center gap-6 pb-4 border-b border-gray-100">
          <div className="relative">
            {imagePreview ? (
              <img 
                src={imagePreview} 
                alt="Profile Preview" 
                className="w-20 h-20 rounded-full object-cover border-2 border-gray-200 shadow-sm"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-2xl border-2 border-dashed border-blue-200">
                {profileForm.name?.charAt(0) || "S"}
              </div>
            )}
          </div>
          <div className="flex-1 space-y-2">
            <label className="block text-sm font-medium text-gray-700">Profile Picture (PNG Only)</label>
            <div className="flex flex-wrap items-center gap-3">
              <label className="cursor-pointer bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-2 shadow-sm">
                <Upload className="text-sm" /> Select PNG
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
                  className="border border-red-200 hover:bg-red-50 text-red-600 px-3 py-2 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="text-sm" /> Remove
                </button>
              )}
            </div>
            <p className="text-xs text-gray-400">Strictly accepts valid `.png` files up to 5MB.</p>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
          <input
            type="text"
            value={profileForm.name}
            onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
          <input
            type="email"
            value={profileForm.email}
            onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
          <input
            type="text"
            value={profileForm.mobileNo}
            onChange={(e) => setProfileForm({ ...profileForm, mobileNo: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <button
          type="submit"
          disabled={profileLoading}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 cursor-pointer"
        >
          {profileLoading ? "Saving..." : "Save Profile Changes"}
        </button>
      </form>
    </div>
  );
}
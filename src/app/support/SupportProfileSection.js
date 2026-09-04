"use client";

import { useState, useRef } from "react";
import { Upload, Trash2, Download, ShieldCheck, Mail, Loader2 } from "lucide-react";
import SupportIdCard from "../admin/SupportIdCard";
import { formatSupportId } from "@/lib/idFormat";
import { jsPDF } from "jspdf";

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
  const [downloading, setDownloading] = useState(false);
  const fileInputRef = useRef(null);
  const cardRef = useRef(null);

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

  const handleDownloadIdPass = async () => {
    const element = cardRef.current;
    if (!element) return;
    setDownloading(true);
    showToast("Generating high-resolution ID pass...");
    try {
      const htmlToImage = await import("html-to-image");
      const dataUrl = await htmlToImage.toPng(element, {
        backgroundColor: "#ffffff",
        pixelRatio: 3,
      });
      const link = document.createElement("a");
      const cleanName = (profileForm.name || "support-staff")
        .toLowerCase()
        .replace(/\s+/g, "-");
      link.download = `brandsync-support-${cleanName}.png`;
      link.href = dataUrl;
      link.click();
      showToast("Support ID Pass downloaded successfully!");
    } catch (error) {
      console.error(error);
      showToast("Failed to download Support ID Pass", "error");
    } finally {
      setDownloading(false);
    }
  };

  const [emailing, setEmailing] = useState(false);

  const handleEmailIdPass = async () => {
    const targetEmail = profileForm.email || profile?.email;
    if (!targetEmail) {
      showToast("No email address saved in profile.", "error");
      return;
    }

    const element = cardRef.current;
    if (!element) return;
    setEmailing(true);
    showToast("Generating PDF & emailing ID pass...");

    try {
      const htmlToImage = await import("html-to-image");
      const imgData = await htmlToImage.toPng(element, {
        backgroundColor: "#ffffff",
        pixelRatio: 2,
      });

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: [54, 85.6],
        compress: true,
      });
      pdf.addImage(imgData, "PNG", 0, 0, 54, 85.6, undefined, "FAST");
      const pdfBase64 = pdf.output("datauristring");

      const res = await fetch("/api/send-id-card-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: targetEmail,
          name: profileForm.name || profile?.name,
          role: `${profile?.designation || "Support"} Specialist`,
          formattedId: formatSupportId(profile),
          pdfBase64,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        if (data.isConfigError) {
          showToast(
            "SMTP is not configured in .env.local. Add SMTP_USER and SMTP_PASSWORD.",
            "error"
          );
        } else {
          showToast(data.error || "Failed to send email", "error");
        }
        return;
      }

      showToast(`ID Pass successfully emailed to ${targetEmail}!`);
    } catch (error) {
      console.error(error);
      showToast("Failed to email Support ID Pass", "error");
    } finally {
      setEmailing(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left 7 cols: Edit Form */}
      <div className="lg:col-span-7 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Edit Support Profile</h3>
        
        <form onSubmit={handleProfileUpdate} className="space-y-6">
          <div className="flex flex-col sm:flex-row items-center gap-6 pb-4 border-b border-gray-100">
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
            <div className="flex-1 space-y-2 text-center sm:text-left">
              <label className="block text-sm font-medium text-gray-700">Profile Picture (PNG Only)</label>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
                <label className="cursor-pointer bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-2 shadow-sm">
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
                    className="border border-red-200 hover:bg-red-50 text-red-600 px-3 py-2 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Trash2 size={14} /> Remove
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

      {/* Right 5 cols: Official Support ID Pass Preview & Download */}
      <div className="lg:col-span-5 bg-white border border-gray-200 rounded-xl p-4 sm:p-6 shadow-sm space-y-4 flex flex-col items-center sticky top-20">
        <div className="w-full text-left border-b border-gray-100 pb-3">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <ShieldCheck size={20} className="text-emerald-600" /> Official Support ID Pass
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">
            Your verified {profile?.designation || "Support"} role pass.
          </p>
        </div>

        {/* Live Support ID Card */}
        <div className="w-full flex items-center justify-center py-2 overflow-hidden">
          <div className="scale-[0.84] sm:scale-95 origin-center shrink-0">
            <SupportIdCard
              name={profileForm.name || profile?.name}
              email={profileForm.email || profile?.email}
              mobileNo={profileForm.mobileNo || profile?.mobileNo}
              designation={profile?.designation || "General"}
              id={profile?.id}
              image={imagePreview || profile?.image}
              cardRef={cardRef}
            />
          </div>
        </div>

        {/* Actions: Email & Download */}
        <div className="w-full space-y-2">
          <button
            type="button"
            onClick={handleEmailIdPass}
            disabled={emailing || !(profileForm.email || profile?.email)}
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg shadow-sm transition-colors cursor-pointer disabled:opacity-50 inline-flex items-center justify-center gap-2"
          >
            {emailing ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Emailing Pass...
              </>
            ) : (
              <>
                <Mail size={16} /> Send Pass to My Email
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadIdPass}
            disabled={downloading}
            className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-lg shadow-sm transition-colors cursor-pointer disabled:opacity-50 inline-flex items-center justify-center gap-2"
          >
            <Download size={16} />
            {downloading ? "Exporting Pass..." : "Download Official ID Pass"}
          </button>
        </div>
      </div>
    </div>
  );
}
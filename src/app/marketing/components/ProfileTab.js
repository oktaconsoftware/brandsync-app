"use client";

import { useRef, useState } from "react";
import {
  User,
  Upload,
  Camera,
  Mail,
  Phone,
  CreditCard,
  Lock,
  KeyRound,
  RefreshCw,
  Download,
  Eye,
  ShieldCheck,
} from "lucide-react";
import toast from "react-hot-toast";
import MemberIdCard from "./MemberIdCard";

export default function ProfileTab({
  profileForm,
  setProfileForm,
  profileSaving,
  handleProfileUpdate,
  fileInputRef,
  handleProfilePictureChange,
  passwordForm,
  setPasswordForm,
  passwordSaving,
  handlePasswordChange,
  currentUser,
  marketerRole,
}) {
  const cardRef = useRef(null);
  const [downloading, setDownloading] = useState(false);

  const handleDownloadIdPass = async () => {
    const element = cardRef.current;
    if (!element) return;
    setDownloading(true);
    const toastId = toast.loading("Generating high-resolution ID pass...");
    try {
      const htmlToImage = await import("html-to-image");
      const dataUrl = await htmlToImage.toPng(element, {
        backgroundColor: "#ffffff",
        pixelRatio: 3,
      });
      const link = document.createElement("a");
      const cleanName = (profileForm.name || "representative")
        .toLowerCase()
        .replace(/\s+/g, "-");
      link.download = `brandsync-id-pass-${cleanName}.png`;
      link.href = dataUrl;
      link.click();
      toast.success("Official ID Pass downloaded successfully!", { id: toastId });
    } catch (error) {
      console.error(error);
      toast.error("Failed to download ID Pass", { id: toastId });
    } finally {
      setDownloading(false);
    }
  };

  const activeRole = currentUser?.role || marketerRole || "m_executive";
  const memberId = currentUser?.marketerProfileId || currentUser?.id;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left 7 cols: Forms */}
      <div className="lg:col-span-7 space-y-6">
        {/* Profile Details Form Card */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6 shadow-sm space-y-5">
          <div>
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <User size={20} className="text-blue-600" /> Edit Profile Details
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Update your basic name, phone number, and payout UPI details.
            </p>
          </div>

          <form onSubmit={handleProfileUpdate} className="space-y-4">
            {/* Photo upload section */}
            <div className="flex items-center gap-4 p-4 bg-gray-50 border border-gray-200 rounded-xl">
              {profileForm.image ? (
                <img
                  src={profileForm.image}
                  alt="Avatar Preview"
                  className="w-16 h-16 rounded-full object-cover border border-gray-200 shadow-sm"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xl border border-blue-200">
                  {profileForm.name?.charAt(0)?.toUpperCase() || "M"}
                </div>
              )}
              <div>
                <p className="text-sm font-semibold text-gray-800">
                  Profile Photo
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  PNG, JPG, or JPEG (Max 2MB)
                </p>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <Upload size={12} /> Upload Picture
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={handleProfilePictureChange}
                  className="hidden"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={profileForm.name}
                onChange={(e) =>
                  setProfileForm((prev) => ({ ...prev, name: e.target.value }))
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={profileForm.email}
                onChange={(e) =>
                  setProfileForm((prev) => ({ ...prev, email: e.target.value }))
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mobile Number (Mandatory)
              </label>
              <input
                type="text"
                required
                value={profileForm.phone || ""}
                onChange={(e) => {
                  const cleaned = e.target.value.replace(/\D/g, "").slice(0, 10);
                  setProfileForm((prev) => ({ ...prev, phone: cleaned }));
                }}
                placeholder="e.g. 9876543210"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none font-mono"
              />
              <p className="text-xs text-gray-400 mt-1">
                10-digit mobile number for team WhatsApp notifications.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                UPI ID for Payouts
              </label>
              <input
                type="text"
                required
                value={profileForm.upiId || ""}
                onChange={(e) => {
                  setProfileForm((prev) => ({ ...prev, upiId: e.target.value }));
                }}
                placeholder="e.g. name@upi or mobile@paytm"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none font-mono"
              />
              <p className="text-xs text-gray-400 mt-1">
                Provide your valid UPI ID to receive payouts from your director/manager.
              </p>
            </div>

            <button
              type="submit"
              disabled={profileSaving}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg shadow-sm transition-colors cursor-pointer disabled:opacity-50 inline-flex items-center justify-center gap-2"
            >
              {profileSaving && <RefreshCw size={14} className="animate-spin" />}
              {profileSaving ? "Saving Details..." : "Save Details"}
            </button>
          </form>
        </div>

        {/* Password Change Form Card */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6 shadow-sm space-y-5">
          <div>
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <Lock size={20} className="text-blue-600" /> Change Security Password
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Update your account password to protect your account.
            </p>
          </div>

          <form onSubmit={handlePasswordChange} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Current Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={passwordForm.currentPassword}
                onChange={(e) =>
                  setPasswordForm((prev) => ({
                    ...prev,
                    currentPassword: e.target.value,
                  }))
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                New Password
              </label>
              <input
                type="password"
                required
                placeholder="Min 8 characters"
                value={passwordForm.newPassword}
                onChange={(e) =>
                  setPasswordForm((prev) => ({
                    ...prev,
                    newPassword: e.target.value,
                  }))
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Confirm New Password
              </label>
              <input
                type="password"
                required
                placeholder="Match new password"
                value={passwordForm.confirmNewPassword}
                onChange={(e) =>
                  setPasswordForm((prev) => ({
                    ...prev,
                    confirmNewPassword: e.target.value,
                  }))
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={passwordSaving}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg shadow-sm transition-colors cursor-pointer disabled:opacity-50 inline-flex items-center justify-center gap-2"
            >
              {passwordSaving && <RefreshCw size={14} className="animate-spin" />}
              {passwordSaving ? "Updating Password..." : "Update Password"}
            </button>
          </form>
        </div>
      </div>

      {/* Right 5 cols: Official ID Pass Preview & Download Card */}
      <div className="lg:col-span-5 bg-white border border-gray-200 rounded-xl p-4 sm:p-6 shadow-sm space-y-4 flex flex-col items-center sticky top-20">
        <div className="w-full text-left border-b border-gray-100 pb-3">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <ShieldCheck size={20} className="text-emerald-600" /> Official Member ID Pass
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">
            Your verified BrandSync representative credentials.
          </p>
        </div>

        {/* Live Card Preview */}
        <div className="w-full flex items-center justify-center py-2 overflow-hidden">
          <div className="scale-[0.84] sm:scale-95 origin-center shrink-0">
            <MemberIdCard
              name={profileForm.name || currentUser?.name}
              email={profileForm.email || currentUser?.email}
              phone={profileForm.phone || currentUser?.phone}
              role={activeRole}
              memberId={memberId}
              image={profileForm.image || currentUser?.image}
              profitSharingPercentage={currentUser?.profitSharingPercentage || "0"}
              cardRef={cardRef}
            />
          </div>
        </div>

        {/* Download Button */}
        <button
          type="button"
          onClick={handleDownloadIdPass}
          disabled={downloading}
          className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg shadow-sm transition-colors cursor-pointer disabled:opacity-50 inline-flex items-center justify-center gap-2"
        >
          <Download size={16} />
          {downloading ? "Exporting Pass..." : "Download Official ID Pass"}
        </button>
      </div>
    </div>
  );
}

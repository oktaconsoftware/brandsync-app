"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clipboard,
  User,
  Mail,
  Phone,
  KeyRound,
  Eye,
  EyeOff,
  Percent,
  Loader2,
  Download,
} from "lucide-react";
import MemberIdCard from "../MemberIdCard";
import toast from "react-hot-toast";
import { jsPDF } from "jspdf";
import * as htmlToImage from "html-to-image";

export default function AddMemberModal({
  showAddModal,
  setShowAddModal,
  createdMember,
  setCreatedMember,
  cardRef,
  handleDownloadIdCard,
  handleAddMember,
  formData,
  handleInputChange,
  marketerRole,
  showPassword,
  setShowPassword,
  managers,
  submitting,
}) {
  const [emailing, setEmailing] = useState(false);

  if (!showAddModal) return null;

  const handleSendEmail = async () => {
    if (!createdMember?.email) {
      toast.error("Created member does not have an email address.");
      return;
    }

    const toastId = toast.loading(`Emailing ID Pass to ${createdMember.email}...`);
    setEmailing(true);

    try {
      const element = cardRef.current;
      if (!element) throw new Error("ID Card preview element not found");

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

      const roleTitle =
        createdMember.role === "marketing" || createdMember.role === "mdirector"
          ? "Marketing Director"
          : createdMember.role === "m_manager"
          ? "Marketing Manager"
          : "Marketing Executive";

      const res = await fetch("/api/send-id-card-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: createdMember.email,
          name: createdMember.name,
          role: roleTitle,
          formattedId: createdMember.id
            ? `BS-${createdMember.id.substring(0, 8).toUpperCase()}`
            : "BS-OFFICIAL",
          pdfBase64,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        if (data.isConfigError) {
          toast.error(
            "SMTP is not configured in .env.local. Add SMTP_USER and SMTP_PASSWORD.",
            { id: toastId, duration: 6000 }
          );
        } else {
          toast.error(data.error || "Failed to send email", { id: toastId });
        }
        return;
      }

      toast.success(`ID Pass emailed successfully to ${createdMember.email}!`, {
        id: toastId,
      });
    } catch (err) {
      console.error("Email error:", err);
      toast.error(err.message || "Failed to send email", { id: toastId });
    } finally {
      setEmailing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto pb-28 sm:pb-6">
      <div
        className={`bg-white rounded-2xl border border-gray-200 shadow-xl w-full ${
          createdMember ? "max-w-md" : "max-w-4xl"
        } overflow-hidden transition-all duration-200 animate-in zoom-in-95 my-auto`}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between shrink-0">
          <h3 className="font-bold text-gray-800 text-base">
            {createdMember ? "Member Pass Generated" : "Add New Team Member"}
          </h3>
          <button
            onClick={() => {
              setShowAddModal(false);
              setCreatedMember(null);
            }}
            className="w-8 h-8 rounded-lg bg-gray-100 text-gray-500 hover:bg-gray-200 transition-colors grid place-items-center cursor-pointer"
          >
            ✕
          </button>
        </div>

        {createdMember ? (
          /* ================= SUCCESS / DOWNLOAD ID CARD VIEW ================= */
          <div className="p-6 flex flex-col items-center justify-center space-y-5">
            <div className="w-12 h-12 bg-emerald-50 border border-emerald-200 text-emerald-600 rounded-full flex items-center justify-center shadow-sm shrink-0">
              <CheckCircle2 size={24} />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-bold text-gray-800">
                Team Member Added!
              </h3>
              <p className="text-xs text-gray-500 mt-1 max-w-sm font-normal mx-auto">
                Their account has been created. Send their official BrandSync Member ID card to their email or download below.
              </p>
            </div>

            {/* Final ID Card Container */}
            <div className="w-full overflow-hidden flex items-center justify-center py-2 min-h-[350px] relative">
              <div className="scale-[0.85] sm:scale-100 origin-center shrink-0">
                <MemberIdCard
                  name={createdMember.name}
                  email={createdMember.email}
                  phone={createdMember.phone}
                  role={createdMember.role}
                  memberId={createdMember.id}
                  profitSharingPercentage={createdMember.profitSharingPercentage}
                  cardRef={cardRef}
                />
              </div>
            </div>

            <div className="w-full space-y-2">
              <button
                type="button"
                onClick={handleSendEmail}
                disabled={emailing || !createdMember?.email}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {emailing ? (
                  <>
                    <Loader2 size={15} className="animate-spin" /> Emailing ID Pass...
                  </>
                ) : (
                  <>
                    <Mail size={15} /> Send ID Pass to Member Email
                  </>
                )}
              </button>

              <div className="w-full flex gap-3">
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setCreatedMember(null);
                  }}
                  className="flex-1 py-2 bg-white border border-gray-300 text-gray-700 font-medium text-xs rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={handleDownloadIdCard}
                  className="flex-1 py-2 bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs rounded-lg shadow-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Download size={14} /> Download Pass
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* ================= SIDE-BY-SIDE REGISTRATION & PREVIEW VIEW ================= */
          <div className="max-h-[80vh] overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
              {/* Left Side: Form */}
              <form onSubmit={handleAddMember} className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter full name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter email address"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="e.g. 9876543210"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none"
                  />
                  <p className="text-xs text-gray-400 mt-1">
                    10-digit mobile number for WhatsApp & notifications.
                  </p>
                </div>

                {/* Role Select / Display */}
                {marketerRole === "marketing" || marketerRole === "mdirector" ? (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Role Tier
                    </label>
                    <select
                      name="targetRole"
                      value={formData.targetRole}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none bg-white"
                    >
                      <option value="m_manager">
                        Marketing Manager (Portal Login)
                      </option>
                      <option value="m_executive">
                        Marketing Executive (Field Agent)
                      </option>
                    </select>
                  </div>
                ) : (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Role Tier
                    </label>
                    <div className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-semibold text-gray-700 flex items-center justify-between">
                      <span>Marketing Executive (Field Agent)</span>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                        Executive
                      </span>
                    </div>
                  </div>
                )}

                {/* Password (Only required for Manager login) */}
                {formData.targetRole === "m_manager" && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Portal Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        required
                        value={formData.password}
                        onChange={handleInputChange}
                        placeholder="Min 8 characters"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600 cursor-pointer"
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                )}

                {/* Commission Percentage - Only for Managers */}
                {formData.targetRole === "m_manager" && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Profit Share Percentage (%)
                    </label>
                    <input
                      type="number"
                      name="profitSharingPercentage"
                      min="0"
                      max="100"
                      step="0.1"
                      required
                      value={formData.profitSharingPercentage}
                      onChange={handleInputChange}
                      placeholder="e.g. 15"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                )}

                {/* UPI ID (Mandatory for all roles) */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Payout UPI ID <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="upiId"
                    required
                    value={formData.upiId || ""}
                    onChange={handleInputChange}
                    placeholder="e.g. name@upi or mobile@paytm"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none"
                  />
                  <p className="text-xs text-gray-400 mt-1">
                    UPI address for commission payout settlements.
                  </p>
                </div>

                {/* Manager association select */}
                {marketerRole === "marketing" &&
                  formData.targetRole === "m_executive" &&
                  managers.length > 0 && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Assign under Manager
                      </label>
                      <select
                        name="managerId"
                        value={formData.managerId}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none bg-white"
                      >
                        <option value="">
                          Direct (No Manager / Under You.)
                        </option>
                        {managers.map((m) => (
                          <option key={m.id} value={m.id}>
                            {m.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 py-2 bg-white border border-gray-300 text-gray-700 font-medium text-sm rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-lg shadow-sm disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {submitting ? "Adding..." : "Add Member"}
                  </button>
                </div>
              </form>

              {/* Right Side: Live ID Card Preview */}
              <div className="flex flex-col items-center justify-center border-t md:border-t-0 md:border-l border-gray-200 pt-6 md:pt-0 md:pl-6 bg-gray-50/50 rounded-xl p-4 overflow-hidden">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
                  Live Pass Preview
                </p>
                <div className="scale-[0.82] min-[375px]:scale-[0.9] sm:scale-100 origin-center shrink-0">
                  <MemberIdCard
                    name={formData.name}
                    email={formData.email}
                    phone={formData.phone}
                    role={formData.targetRole}
                    memberId={null}
                    profitSharingPercentage={formData.profitSharingPercentage}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
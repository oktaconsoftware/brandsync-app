"use client";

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
} from "lucide-react";
import MemberIdCard from "../MemberIdCard";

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
  if (!showAddModal) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        className={`bg-white rounded-2xl border border-gray-200 shadow-xl w-full ${
          createdMember ? "max-w-md" : "max-w-4xl"
        } overflow-hidden transition-all duration-200 animate-in zoom-in-95`}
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
                Their account has been created. Download their official BrandSync Member ID card below.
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

            <div className="w-full flex gap-3">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setCreatedMember(null);
                }}
                className="flex-1 py-2 bg-white border border-gray-300 text-gray-700 font-medium text-sm rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={handleDownloadIdCard}
                className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-lg shadow-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Clipboard size={14} /> Download Pass
              </button>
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
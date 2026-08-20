"use client";

import { useState, useEffect } from "react";
import {
  User,
  Mail,
  Phone,
  KeyRound,
  Eye,
  EyeOff,
  Percent,
  X,
  CreditCard,
  Building,
} from "lucide-react";
import MemberIdCard from "../MemberIdCard";

export default function EditMemberModal({
  showEditModal,
  setShowEditModal,
  member,
  marketerRole,
  managers,
  onSaveMember,
}) {
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    email: "",
    phone: "",
    upiId: "",
    profitSharingPercentage: "0",
    managerId: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (member) {
      setFormData({
        id: member.id || "",
        name: member.name || "",
        email: member.email || "",
        phone: member.phone || "",
        upiId: member.upiId || "",
        profitSharingPercentage: String(member.profitSharingPercentage ?? "0"),
        managerId: member.mmid || "",
        password: "",
      });
    }
  }, [member]);

  if (!showEditModal || !member) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onSaveMember(formData);
      setShowEditModal(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-2xl w-full max-w-4xl overflow-hidden transition-all duration-200 animate-in zoom-in-95 my-8">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-white shrink-0">
          <div>
            <h3 className="font-bold text-gray-800 text-base">
              Edit Representative Information
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">
              Update representative credentials, contact details, and payout settings.
            </p>
          </div>
          <button
            onClick={() => setShowEditModal(false)}
            className="w-8 h-8 rounded-lg bg-gray-100 text-gray-500 hover:bg-gray-200 transition-colors grid place-items-center cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* 2-Column Content */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-start bg-white">
          {/* Form on Left */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Full Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                  <User size={15} />
                </span>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none text-gray-900"
                  placeholder="e.g. Rahul Sharma"
                />
              </div>
            </div>

            {/* Email & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                    <Mail size={15} />
                  </span>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none text-gray-900"
                    placeholder="rep@brandsync.in"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Mobile No <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                    <Phone size={15} />
                  </span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                      })
                    }
                    className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none text-gray-900 font-mono"
                    placeholder="9876543210"
                  />
                </div>
              </div>
            </div>

            {/* Payout UPI ID */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Payout UPI ID <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                  <CreditCard size={15} />
                </span>
                <input
                  type="text"
                  required
                  value={formData.upiId}
                  onChange={(e) =>
                    setFormData({ ...formData, upiId: e.target.value })
                  }
                  className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none text-gray-900 font-mono"
                  placeholder="user@oksbi / name@paytm"
                />
              </div>
            </div>

            {/* Commission & Manager Assignment */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Commission Split (%)
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                    <Percent size={14} />
                  </span>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    value={formData.profitSharingPercentage}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        profitSharingPercentage: e.target.value,
                      })
                    }
                    className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none text-gray-900"
                  />
                </div>
              </div>

              {marketerRole === "marketing" && member.role === "m_executive" && (
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Associated Manager
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400 pointer-events-none">
                      <Building size={14} />
                    </span>
                    <select
                      value={formData.managerId}
                      onChange={(e) =>
                        setFormData({ ...formData, managerId: e.target.value })
                      }
                      className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none text-gray-900 appearance-none cursor-pointer"
                    >
                      <option value="">Direct (No Manager)</option>
                      {managers?.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </div>

            {/* Reset / Update Password */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                New Password{" "}
                <span className="text-gray-400 font-normal">
                  (Leave blank to keep existing password)
                </span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                  <KeyRound size={15} />
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  className="w-full pl-9 pr-10 py-2 text-sm bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none text-gray-900"
                  placeholder="••••••••"
                  minLength={8}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setShowEditModal(false)}
                className="flex-1 py-2.5 bg-white border border-gray-300 text-gray-700 font-medium text-sm rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-lg shadow-sm transition-colors cursor-pointer disabled:opacity-50"
              >
                {submitting ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>

          {/* Live Member ID Pass Preview on Right */}
          <div className="flex flex-col items-center justify-center border-t md:border-t-0 md:border-l border-gray-100 pt-6 md:pt-0 md:pl-8 bg-white rounded-2xl p-4 overflow-hidden">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
              Live ID Pass Preview
            </p>
            <div className="scale-[0.82] min-[375px]:scale-[0.88] sm:scale-95 origin-center shrink-0">
              <MemberIdCard
                name={formData.name || member.name}
                email={formData.email || member.email}
                phone={formData.phone || member.phone}
                role={member.role}
                memberId={member.id}
                profitSharingPercentage={
                  formData.profitSharingPercentage ||
                  member.profitSharingPercentage
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

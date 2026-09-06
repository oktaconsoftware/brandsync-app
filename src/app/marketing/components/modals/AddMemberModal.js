"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Mail,
  Eye,
  EyeOff,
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
  managers = [],
  submitting,
}) {
  const [emailing, setEmailing] = useState(false);

  if (!showAddModal) return null;

  /*
   * Expected marketerRole values:
   *
   * mdirector  → can create MM and ME
   * m_manager   → can create ME only
   * m_executive → cannot create anyone
   */
  const isDirector =
    marketerRole === "mdirector";

  const isManager =
    marketerRole === "m_manager";

  const isExecutive =
    marketerRole === "m_executive";

  const canCreateMember =
    isDirector || isManager;

  const canCreateManager =
    isDirector;

  const canCreateExecutive =
    isDirector || isManager;

  const selectedRole =
    formData?.targetRole || "";

  const isCreatingManager =
    selectedRole === "m_manager";

  const isCreatingExecutive =
    selectedRole === "m_executive";

  const handleClose = () => {
    if (submitting || emailing) return;

    setShowAddModal(false);

    if (setCreatedMember) {
      setCreatedMember(null);
    }
  };

  const handleSendEmail = async () => {
    if (!createdMember?.email) {
      toast.error(
        "Created member does not have an email address."
      );
      return;
    }

    const toastId = toast.loading(
      `Emailing ID Pass to ${createdMember.email}...`
    );

    setEmailing(true);

    try {
      const element = cardRef.current;

      if (!element) {
        throw new Error(
          "ID Card preview element not found."
        );
      }

      const imgData =
        await htmlToImage.toPng(
          element,
          {
            backgroundColor: "#ffffff",
            pixelRatio: 2,
          }
        );

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: [54, 85.6],
        compress: true,
      });

      pdf.addImage(
        imgData,
        "PNG",
        0,
        0,
        54,
        85.6,
        undefined,
        "FAST"
      );

      const pdfBase64 =
        pdf.output("datauristring");

      const roleTitle =
        createdMember.role ===
          "mdirector"
          ? "Marketing Director"
          : createdMember.role ===
              "m_manager"
            ? "Marketing Manager"
            : "Marketing Executive";

      const res = await fetch(
        "/api/send-id-card-email",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            email: createdMember.email,
            name: createdMember.name,
            role: roleTitle,
            formattedId: createdMember.id
              ? `BS-${String(
                  createdMember.id
                )
                  .substring(0, 8)
                  .toUpperCase()}`
              : "BS-OFFICIAL",
            pdfBase64,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        if (data.isConfigError) {
          toast.error(
            "SMTP is not configured. Add SMTP_USER and SMTP_PASSWORD.",
            {
              id: toastId,
              duration: 6000,
            }
          );
        } else {
          toast.error(
            data.error ||
              data.message ||
              "Failed to send email.",
            {
              id: toastId,
            }
          );
        }

        return;
      }

      toast.success(
        `ID Pass emailed successfully to ${createdMember.email}!`,
        {
          id: toastId,
        }
      );
    } catch (error) {
      console.error(
        "Email error:",
        error
      );

      toast.error(
        error?.message ||
          "Failed to send email.",
        {
          id: toastId,
        }
      );
    } finally {
      setEmailing(false);
    }
  };

  /*
   * If the logged-in user is an MM,
   * the ME must automatically belong to
   * this MM. The manager should not be
   * manually selectable.
   */
  const managerOptions = managers.filter(
    (manager) =>
      manager.role === "m_manager"
  );

  return (
    <div className="fixed inset-0 z-[9999] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto pb-28 sm:pb-6">
      <div
        className={`bg-white rounded-2xl border border-gray-200 shadow-xl w-full ${
          createdMember
            ? "max-w-md"
            : "max-w-4xl"
        } overflow-hidden transition-all duration-200 animate-in zoom-in-95 my-auto`}
      >
        {/* =========================================================
            HEADER
        ========================================================== */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between shrink-0">
          <div>
            <h3 className="font-semibold text-gray-800 text-base">
              {createdMember
                ? "Member Pass Generated"
                : isDirector
                  ? "Add Team Member"
                  : isManager
                    ? "Add Marketing Executive"
                    : "Team Management"}
            </h3>

            {!createdMember && (
              <p className="text-xs text-gray-500 mt-0.5">
                {isDirector
                  ? "Create a Manager or Executive under your Marketing Director team."
                  : isManager
                    ? "Create a Marketing Executive under your team."
                    : "You do not have permission to create team members."}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={
              submitting || emailing
            }
            className="w-8 h-8 rounded-lg bg-gray-100 text-gray-500 hover:bg-gray-200 transition-colors grid place-items-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {/* =========================================================
            SUCCESS VIEW
        ========================================================== */}
        {createdMember ? (
          <div className="p-6 flex flex-col items-center justify-center space-y-5">
            <div className="w-12 h-12 bg-emerald-50 border border-emerald-200 text-emerald-600 rounded-full flex items-center justify-center shadow-sm shrink-0">
              <CheckCircle2 size={24} />
            </div>

            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-800">
                Team Member Added
              </h3>

              <p className="text-xs text-gray-500 mt-1 max-w-sm font-normal mx-auto">
                The account has been created successfully. Send the official BrandSync Member ID card by email or download it below.
              </p>
            </div>

            {/* ID CARD */}
            <div className="w-full overflow-hidden flex items-center justify-center py-2 min-h-[350px] relative">
              <div className="scale-[0.85] sm:scale-100 origin-center shrink-0">
                <MemberIdCard
                  name={
                    createdMember.name
                  }
                  email={
                    createdMember.email
                  }
                  phone={
                    createdMember.phone
                  }
                  role={
                    createdMember.role
                  }
                  memberId={
                    createdMember.id
                  }
                  profitSharingPercentage={
                    createdMember.profitSharingPercentage
                  }
                  cardRef={cardRef}
                />
              </div>
            </div>

            <div className="w-full space-y-2">
              <button
                type="button"
                onClick={
                  handleSendEmail
                }
                disabled={
                  emailing ||
                  !createdMember?.email
                }
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {emailing ? (
                  <>
                    <Loader2
                      size={15}
                      className="animate-spin"
                    />
                    Emailing ID Pass...
                  </>
                ) : (
                  <>
                    <Mail size={15} />
                    Send ID Pass to Member Email
                  </>
                )}
              </button>

              <div className="w-full flex gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 py-2 bg-white border border-gray-300 text-gray-700 font-medium text-xs rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  Close
                </button>

                <button
                  type="button"
                  onClick={
                    handleDownloadIdCard
                  }
                  className="flex-1 py-2 bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs rounded-lg shadow-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Download size={14} />
                  Download Pass
                </button>
              </div>
            </div>
          </div>
        ) : !canCreateMember ? (
          /* =========================================================
             NO PERMISSION VIEW
          ========================================================== */
          <div className="p-8 text-center">
            <div className="mx-auto w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
              <span className="text-lg">!</span>
            </div>

            <h3 className="mt-4 text-base font-semibold text-gray-800">
              Team Creation Restricted
            </h3>

            <p className="mt-2 text-sm text-gray-500 max-w-sm mx-auto">
              Marketing Executives cannot create or manage additional marketing team members.
            </p>

            <button
              type="button"
              onClick={handleClose}
              className="mt-6 px-5 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : (
          /* =========================================================
             FORM + PREVIEW
          ========================================================== */
          <div className="max-h-[80vh] overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
              {/* =====================================================
                  LEFT: FORM
              ====================================================== */}
              <form
                onSubmit={handleAddMember}
                className="space-y-4"
              >
                {/* NAME */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    required
                    value={
                      formData.name
                    }
                    onChange={
                      handleInputChange
                    }
                    placeholder="Enter full name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                {/* EMAIL */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    required
                    value={
                      formData.email
                    }
                    onChange={
                      handleInputChange
                    }
                    placeholder="Enter email address"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                {/* PHONE */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mobile Number{" "}
                    <span className="text-red-500">
                      *
                    </span>
                  </label>

                  <input
                    type="text"
                    name="phone"
                    required
                    value={
                      formData.phone
                    }
                    onChange={
                      handleInputChange
                    }
                    placeholder="e.g. 9876543210"
                    inputMode="numeric"
                    maxLength={10}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none"
                  />

                  <p className="text-xs text-gray-400 mt-1">
                    10-digit mobile number for WhatsApp and notifications.
                  </p>
                </div>

                {/* =================================================
                    ROLE
                ================================================== */}
                {isDirector ? (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Role
                    </label>

                    <select
                      name="targetRole"
                      value={
                        formData.targetRole
                      }
                      onChange={
                        handleInputChange
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none bg-white"
                    >
                      {canCreateManager && (
                        <option value="m_manager">
                          Marketing Manager
                        </option>
                      )}

                      {canCreateExecutive && (
                        <option value="m_executive">
                          Marketing Executive
                        </option>
                      )}
                    </select>

                    <p className="text-xs text-gray-400 mt-1">
                      As an MD, you can create both Managers and Executives.
                    </p>
                  </div>
                ) : (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Role
                    </label>

                    <div className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 flex items-center justify-between">
                      <span>
                        Marketing Executive
                      </span>

                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                        Executive
                      </span>
                    </div>

                    <p className="text-xs text-gray-400 mt-1">
                      This Executive will automatically be assigned under you.
                    </p>
                  </div>
                )}

                {/* =================================================
                    PASSWORD - MANAGER ONLY
                ================================================== */}
                {isCreatingManager && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Portal Password
                    </label>

                    <div className="relative">
                      <input
                        type={
                          showPassword
                            ? "text"
                            : "password"
                        }
                        name="password"
                        required
                        minLength={8}
                        value={
                          formData.password
                        }
                        onChange={
                          handleInputChange
                        }
                        placeholder="Minimum 8 characters"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none pr-10"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowPassword(
                            !showPassword
                          )
                        }
                        className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600 cursor-pointer"
                        aria-label={
                          showPassword
                            ? "Hide password"
                            : "Show password"
                        }
                      >
                        {showPassword ? (
                          <EyeOff
                            size={16}
                          />
                        ) : (
                          <Eye
                            size={16}
                          />
                        )}
                      </button>
                    </div>
                  </div>
                )}

                {/* =================================================
                    MANAGER PROFIT SHARE
                ================================================== */}
                {isCreatingManager && (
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
                      value={
                        formData.profitSharingPercentage
                      }
                      onChange={
                        handleInputChange
                      }
                      placeholder="e.g. 15"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none"
                    />

                    <p className="text-xs text-gray-400 mt-1">
                      Manager's internal team share. BrandSync commission remains assigned to the MD.
                    </p>
                  </div>
                )}

                {/* =================================================
                    EXECUTIVE MANAGER ASSIGNMENT
                ================================================== */}
                {isCreatingExecutive &&
                  isDirector && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Assign under Manager
                      </label>

                      {managerOptions.length >
                      0 ? (
                        <>
                          <select
                            name="managerId"
                            value={
                              formData.managerId ||
                              ""
                            }
                            onChange={
                              handleInputChange
                            }
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none bg-white"
                          >
                            <option value="">
                              Directly under MD
                            </option>

                            {managerOptions.map(
                              (
                                manager
                              ) => (
                                <option
                                  key={
                                    manager.id
                                  }
                                  value={
                                    manager.id
                                  }
                                >
                                  {
                                    manager.name
                                  }
                                </option>
                              )
                            )}
                          </select>

                          <p className="text-xs text-gray-400 mt-1">
                            Selecting a Manager places this Executive under that Manager while remaining part of your MD team.
                          </p>
                        </>
                      ) : (
                        <div className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg">
                          <p className="text-sm text-gray-600">
                            No Managers created yet.
                          </p>

                          <p className="text-xs text-gray-400 mt-1">
                            This Executive will be directly under the MD.
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                {/* =================================================
                    EXECUTIVE UNDER MM
                ================================================== */}
                {isManager &&
                  isCreatingExecutive && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Team Structure
                      </label>

                      <div className="px-4 py-3 bg-blue-50 border border-blue-100 rounded-lg">
                        <p className="text-sm text-blue-800 font-medium">
                          Executive → You
                        </p>

                        <p className="text-xs text-blue-600 mt-1">
                          This Executive will automatically be created under your Manager account and remain under your MD team.
                        </p>
                      </div>

                      {/* Hidden field for convenience.
                          Backend must still validate parentId. */}
                      <input
                        type="hidden"
                        name="managerId"
                        value={
                          formData.managerId ||
                          ""
                        }
                        readOnly
                      />
                    </div>
                  )}

                {/* =================================================
                    UPI
                ================================================== */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Payout UPI ID{" "}
                    <span className="text-red-500">
                      *
                    </span>
                  </label>

                  <input
                    type="text"
                    name="upiId"
                    required
                    value={
                      formData.upiId ||
                      ""
                    }
                    onChange={
                      handleInputChange
                    }
                    placeholder="e.g. name@upi"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none"
                  />

                  <p className="text-xs text-gray-400 mt-1">
                    UPI address for team payout settlements.
                  </p>
                </div>

                {/* =================================================
                    ACTIONS
                ================================================== */}
                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={handleClose}
                    disabled={
                      submitting
                    }
                    className="flex-1 py-2 bg-white border border-gray-300 text-gray-700 font-medium text-sm rounded-lg hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={
                      submitting ||
                      !canCreateMember
                    }
                    className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-lg shadow-sm disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {submitting
                      ? "Adding..."
                      : isCreatingManager
                        ? "Add Manager"
                        : "Add Executive"}
                  </button>
                </div>
              </form>

              {/* =====================================================
                  RIGHT: LIVE PREVIEW
              ====================================================== */}
              <div className="flex flex-col items-center justify-center border-t md:border-t-0 md:border-l border-gray-200 pt-6 md:pt-0 md:pl-6 bg-gray-50/50 rounded-xl p-4 overflow-hidden">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
                  Live Pass Preview
                </p>

                <div className="scale-[0.82] min-[375px]:scale-[0.9] sm:scale-100 origin-center shrink-0">
                  <MemberIdCard
                    name={
                      formData.name
                    }
                    email={
                      formData.email
                    }
                    phone={
                      formData.phone
                    }
                    role={
                      formData.targetRole
                    }
                    memberId={null}
                    profitSharingPercentage={
                      isCreatingManager
                        ? formData.profitSharingPercentage
                        : "0"
                    }
                  />
                </div>

                <div className="mt-4 text-center max-w-xs">
                  {isDirector &&
                    isCreatingManager && (
                      <p className="text-xs text-gray-500">
                        This Manager will belong directly to you, the Marketing Director.
                      </p>
                    )}

                  {isDirector &&
                    isCreatingExecutive && (
                      <p className="text-xs text-gray-500">
                        This Executive will belong to your MD team and can be placed under one of your Managers.
                      </p>
                    )}

                  {isManager &&
                    isCreatingExecutive && (
                      <p className="text-xs text-gray-500">
                        This Executive will belong directly to you and therefore remain under your MD team.
                      </p>
                    )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
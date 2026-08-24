"use client";

import { useRef, useState } from "react";
import {
  Download,
  Copy,
  Check,
  X,
  Mail,
  Loader2,
  ShieldCheck,
  FileText,
} from "lucide-react";
import toast from "react-hot-toast";
import MemberIdCard from "../MemberIdCard";
import { jsPDF } from "jspdf";
import * as htmlToImage from "html-to-image";

export function getMemberCredentialsSummary(member) {
  if (!member) return "";
  const isDirector = member.role === "marketing" || member.role === "mdirector";
  const isManager = member.role === "m_manager";

  let roleCode = "EXE";
  let roleTitle = "Marketing Executive";
  if (isDirector) {
    roleCode = "DIR";
    roleTitle = "Marketing Director";
  } else if (isManager) {
    roleCode = "MGR";
    roleTitle = "Marketing Manager";
  }

  const memberId = member.id
    ? `BS-${roleCode}-${member.id.substring(0, 8).toUpperCase()}`
    : `BS-${roleCode}-OFFICIAL`;

  const portalUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/marketing`
      : "https://brandsync.in/marketing";

  return `🎉 Official Appointment — BrandSync Technologies

Dear ${member.name},

Congratulations on your official appointment as ${roleTitle}!

📋 Official Credentials:
• Full Name: ${member.name}
• Assigned Role: ${roleTitle}
• Official Email: ${member.email}
• Mobile Number: ${member.phone || "N/A"}
• Member ID: ${memberId}
• Profit Share: ${member.profitSharingPercentage}%
• Portal Login: ${portalUrl}

Your high-resolution vector ID Pass (PDF) has been attached for your official authorization.

Best regards,
BrandSync Technologies`;
}

export default function ShareCredentialsModal({
  shareModalData,
  setShareModalData,
}) {
  const cardRef = useRef(null);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sendingEmail, setSendingEmail] = useState(false);

  if (!shareModalData) return null;

  const member = shareModalData;
  const isDirector = member.role === "marketing" || member.role === "mdirector";
  const isManager = member.role === "m_manager";
  const roleName = isDirector
    ? "Marketing Director"
    : isManager
    ? "Marketing Manager"
    : "Marketing Executive";

  const memberId = member.id
    ? `BS-${isDirector ? "DIR" : isManager ? "MGR" : "EXE"}-${member.id.substring(0, 8).toUpperCase()}`
    : "BS-OFFICIAL";

  const credentialsSummary = getMemberCredentialsSummary(member);

  // Generate PDF from the MemberIdCard DOM element
  const generatePdfBlob = async () => {
    const element = cardRef.current;
    if (!element) throw new Error("Card element not available");

    const imgData = await htmlToImage.toPng(element, {
      backgroundColor: "#ffffff",
      pixelRatio: 3,
      cacheBust: true,
    });

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: [65, 100], // Portrait ID pass format
    });

    pdf.addImage(imgData, "PNG", 0, 0, 65, 100, undefined, "FAST");
    const blob = pdf.output("blob");
    const cleanName = (member.name || "member").toLowerCase().replace(/\s+/g, "-");
    const fileName = `BrandSync-ID-Pass-${cleanName}.pdf`;
    const file = new File([blob], fileName, { type: "application/pdf" });

    return { pdf, blob, file, fileName };
  };

  // 1. Direct PDF Download
  const handleDownloadPdf = async () => {
    setDownloadingPdf(true);
    const toastId = toast.loading("Generating PDF ID pass...");
    try {
      const { pdf, fileName } = await generatePdfBlob();
      pdf.save(fileName);
      toast.success("PDF ID Pass downloaded successfully!", { id: toastId });
    } catch (err) {
      console.error("PDF download error", err);
      toast.error("Failed to generate PDF pass", { id: toastId });
    } finally {
      setDownloadingPdf(false);
    }
  };

  // 2. Direct Email Delivery using Nodemailer
  const handleSendEmail = async () => {
    if (!member?.email) {
      toast.error("Member does not have an email address.");
      return;
    }

    const toastId = toast.loading(`Generating PDF & emailing pass to ${member.email}...`);
    setSendingEmail(true);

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

      const res = await fetch("/api/send-id-card-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: member.email,
          name: member.name,
          role: roleName,
          formattedId: memberId,
          pdfBase64,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        if (data.isConfigError) {
          toast.error(
            "SMTP is not configured in .env.local. Add SMTP_USER and SMTP_PASSWORD to send emails.",
            { id: toastId, duration: 6000 }
          );
        } else {
          toast.error(data.error || "Failed to send email", { id: toastId });
        }
        return;
      }

      toast.success(`ID Pass emailed successfully to ${member.email}!`, {
        id: toastId,
      });
    } catch (err) {
      console.error("Send email error:", err);
      toast.error(err.message || "Failed to send email", { id: toastId });
    } finally {
      setSendingEmail(false);
    }
  };

  const handleCopyCredentials = () => {
    navigator.clipboard.writeText(credentialsSummary);
    setCopied(true);
    toast.success("Credentials copied to clipboard!");
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 z-[9999] overflow-y-auto pb-28 sm:pb-6">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full shadow-2xl animate-in fade-in zoom-in-95 duration-200 overflow-hidden flex flex-col max-h-[85dvh] sm:max-h-[90vh] my-auto">
        {/* Header */}
        <div className="px-5 sm:px-6 py-3.5 sm:py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Mail size={18} />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                Member ID Pass &amp; Credentials
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-500 truncate max-w-[220px] sm:max-w-none">
                Official credential dispatcher for {member.name} ({member.email || "No email"})
              </p>
            </div>
          </div>
          <button
            onClick={() => setShareModalData(null)}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-start">
          {/* Left Column: ID Card Preview */}
          <div className="sm:col-span-5 flex flex-col items-center justify-center bg-slate-50 border border-slate-100 rounded-xl p-3 overflow-hidden">
            <p className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider mb-2">
              Official PDF ID Pass
            </p>
            <div className="scale-[0.72] sm:scale-[0.78] origin-top shrink-0 -mb-20 sm:-mb-14">
              <MemberIdCard
                name={member.name}
                email={member.email}
                phone={member.phone}
                role={member.role}
                memberId={member.id}
                profitSharingPercentage={member.profitSharingPercentage}
                cardRef={cardRef}
              />
            </div>
          </div>

          {/* Right Column: Member Info & Actions */}
          <div className="sm:col-span-7 space-y-4">
            <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">{member.name}</span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-100">
                  {roleName}
                </span>
              </div>
              <div className="text-xs text-slate-600 space-y-1 font-mono">
                <p><strong>Member ID:</strong> {memberId}</p>
                <p><strong>Email:</strong> {member.email}</p>
                <p><strong>Mobile:</strong> {member.phone ? `+91 ${member.phone}` : "No phone saved"}</p>
                <p><strong>Profit Share:</strong> {member.profitSharingPercentage}%</p>
              </div>
            </div>

            {/* Credentials Summary Box */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  Credentials Summary
                </label>
                <button
                  type="button"
                  onClick={handleCopyCredentials}
                  className="text-xs text-blue-600 hover:text-blue-700 font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  {copied ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <textarea
                readOnly
                rows={4}
                value={credentialsSummary}
                className="w-full text-[11px] p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-mono leading-relaxed focus:outline-none select-all"
              />
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={handleSendEmail}
                disabled={sendingEmail || !member?.email}
                className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-bold shadow-md shadow-blue-500/20 hover:shadow-blue-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {sendingEmail ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Emailing ID Pass &amp; Credentials...
                  </>
                ) : (
                  <>
                    <Mail size={16} /> Send ID Pass to Email ({member?.email || "No Email"})
                  </>
                )}
              </button>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={downloadingPdf}
                  className="py-2.5 px-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {downloadingPdf ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <Download size={14} />
                  )}
                  Download PDF
                </button>

                <button
                  type="button"
                  onClick={() => setShareModalData(null)}
                  className="py-2.5 px-3 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-semibold transition-colors text-center cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

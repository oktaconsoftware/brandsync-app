"use client";

import { useRef, useState } from "react";
import { Download, X, Mail, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import SupportIdCard from "./SupportIdCard";
import { formatSupportId } from "@/lib/idFormat";
import { jsPDF } from "jspdf";

export default function SupportIdCardModal({ previewPerson, setPreviewPerson, allSupport = [] }) {
  const modalPassRef = useRef(null);
  const [emailing, setEmailing] = useState(false);

  if (!previewPerson) return null;

  const handleDownload = async () => {
    const element = modalPassRef.current;
    if (!element) return;
    try {
      const htmlToImage = await import("html-to-image");
      const dataUrl = await htmlToImage.toPng(element, {
        backgroundColor: "#ffffff",
        pixelRatio: 3,
      });
      const link = document.createElement("a");
      const cleanName = (previewPerson.name || "support-staff")
        .toLowerCase()
        .replace(/\s+/g, "-");
      link.download = `brandsync-support-${cleanName}.png`;
      link.href = dataUrl;
      link.click();
      toast.success("Support ID Card downloaded successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Error generating downloadable support pass");
    }
  };

  const handleSendEmail = async () => {
    if (!previewPerson?.email) {
      toast.error("Support staff member does not have an email saved.");
      return;
    }

    const toastId = toast.loading(`Emailing ID pass to ${previewPerson.email}...`);
    setEmailing(true);

    try {
      const element = modalPassRef.current;
      if (!element) throw new Error("Card element not found");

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

      const formattedId = formatSupportId(previewPerson, allSupport);

      const res = await fetch("/api/send-id-card-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: previewPerson.email,
          name: previewPerson.name,
          role: `${previewPerson.designation || "Support"} Specialist`,
          formattedId,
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

      toast.success(`Support pass emailed successfully to ${previewPerson.email}!`, {
        id: toastId,
      });
    } catch (err) {
      console.error("Email support pass error:", err);
      toast.error(err.message || "Failed to email pass", { id: toastId });
    } finally {
      setEmailing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto pb-28 sm:pb-6">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-2xl max-w-md w-full overflow-hidden transition-all duration-200 animate-in zoom-in-95 my-auto">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-white">
          <div>
            <h3 className="font-bold text-gray-800 text-base">
              Support Staff ID Card Preview
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">
              Official BrandSync Support Pass
            </p>
          </div>
          <button
            onClick={() => setPreviewPerson(null)}
            className="w-8 h-8 rounded-lg bg-gray-100 text-gray-500 hover:bg-gray-200 transition-colors grid place-items-center cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Card Preview Container - Pure White */}
        <div className="p-6 flex flex-col items-center justify-center bg-white">
          <div className="scale-[0.85] sm:scale-100 origin-center shrink-0">
            <SupportIdCard
              name={previewPerson.name}
              email={previewPerson.email}
              mobileNo={previewPerson.mobileNo}
              designation={previewPerson.designation}
              id={previewPerson.id}
              image={previewPerson.image}
              cardRef={modalPassRef}
              allSupport={allSupport}
            />
          </div>
        </div>

        {/* Footer Action Buttons */}
        <div className="p-4 border-t border-gray-100 space-y-2 bg-white">
          <button
            type="button"
            onClick={handleSendEmail}
            disabled={emailing || !previewPerson?.email}
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {emailing ? (
              <>
                <Loader2 size={15} className="animate-spin" /> Emailing Pass...
              </>
            ) : (
              <>
                <Mail size={15} /> Email Pass to Staff ({previewPerson?.email || "No Email"})
              </>
            )}
          </button>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPreviewPerson(null)}
              className="flex-1 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium text-xs rounded-lg transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="flex-1 py-2 bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs rounded-lg shadow-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Download size={14} /> Download ID Card
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

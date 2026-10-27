"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageCircle,
} from "lucide-react";
import { THEME_RENDER_MAP } from "./themeRegistry";
import InlineText from "../components/InlineText";
import { useInlineEdit } from "../components/InlineEditContext";

export default function ContactSectionRenderer({
  business = {},
  footerData = {},
  theme = "modern",
  isEditor: isEditorProp,
}) {
  const inlineEdit = useInlineEdit();
  const isEditor =
    isEditorProp !== undefined ? Boolean(isEditorProp) : Boolean(inlineEdit?.isEditor);
  const [formData, setFormData] = useState({
    name: "",
    whatsappNumber: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: null,
  });

  // Resolve business info from footerData or business object
  const bizName =
    business?.businessName || footerData?.businessName || "Our Business";
  const bizDescription =
    footerData?.description || business?.description || "";
  const phone =
    footerData?.phone ||
    business?.businessPhone ||
    business?.phone ||
    "";
  const email =
    footerData?.email ||
    business?.emailAddress ||
    business?.email ||
    "";
  const address =
    footerData?.address ||
    business?.shippingAddress ||
    [business?.city, business?.state, business?.shippingPincode]
      .filter(Boolean)
      .join(", ") ||
    "";
  const hours =
    footerData?.hours ||
    footerData?.businessHours ||
    "Monday – Saturday: 9:00 AM – 8:00 PM";

  // Format WhatsApp Link for quick chat button
  const cleanBizPhone = phone ? String(phone).replace(/[^\d]/g, "") : "";
  const formattedBizPhone =
    cleanBizPhone.length === 10 ? `91${cleanBizPhone}` : cleanBizPhone;
  const whatsappChatUrl = formattedBizPhone
    ? `https://wa.me/${formattedBizPhone}?text=${encodeURIComponent(
        `Hi ${bizName}, I would like to inquire about your products/services.`
      )}`
    : null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.error) {
      setStatus((prev) => ({ ...prev, error: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status.loading) return;

    // Client-side quick validation
    const trimmedName = formData.name.trim();
    const cleanPhone = formData.whatsappNumber.replace(/[^\d]/g, "");
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || trimmedName.length < 2) {
      setStatus({
        loading: false,
        success: false,
        error: "Please enter your name (at least 2 characters).",
      });
      return;
    }

    if (!cleanPhone || cleanPhone.length < 7 || cleanPhone.length > 15) {
      setStatus({
        loading: false,
        success: false,
        error: "Please enter a valid WhatsApp number (7 to 15 digits).",
      });
      return;
    }

    if (trimmedEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(trimmedEmail)) {
        setStatus({
          loading: false,
          success: false,
          error: "Please enter a valid email address.",
        });
        return;
      }
    }

    if (!trimmedMessage || trimmedMessage.length < 5) {
      setStatus({
        loading: false,
        success: false,
        error: "Please enter a message (at least 5 characters).",
      });
      return;
    }

    setStatus({ loading: true, success: false, error: null });

    try {
      const payload = {
        businessSlug: business?.slug,
        slug: business?.slug,
        businessId: business?.id,
        name: trimmedName,
        whatsappNumber: cleanPhone,
        email: trimmedEmail || null,
        message: trimmedMessage,
      };

      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit enquiry.");
      }

      setStatus({ loading: false, success: true, error: null });
      setFormData({ name: "", whatsappNumber: "", email: "", message: "" });
    } catch (err) {
      setStatus({
        loading: false,
        success: false,
        error: err.message || "Failed to submit enquiry. Please try again.",
      });
    }
  };

  /* =========================================================
     THEME SPECIFIC STYLE DEFINITIONS (All 13 Themes)
  ========================================================= */
  const styles = {
    modern: {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-slate-200/80 bg-white",
      badge: "bg-blue-50 text-[#3956BC] font-medium text-[10px] sm:text-[11px] uppercase tracking-widest px-3.5 py-1 rounded-full border border-blue-100/80 inline-block mb-3",
      heading: "text-2xl sm:text-3xl font-medium text-slate-900 tracking-tight mb-2",
      subheading: "text-slate-500 text-xs sm:text-sm font-normal max-w-xl mx-auto",
      infoCard: "bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xs text-slate-700",
      infoIconBg: "w-8 h-8 rounded-xl bg-blue-100/80 text-[#3956BC] flex items-center justify-center shrink-0 shadow-2xs",
      formCard: "bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm",
      input: "w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#3956BC] focus:ring-2 focus:ring-blue-100 text-slate-900 placeholder:text-slate-400 transition font-normal",
      label: "block text-[11px] font-medium text-slate-700 mb-1",
      button: "w-full py-3 bg-[#3956BC] hover:bg-blue-700 text-white font-medium text-xs rounded-xl shadow-2xs transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs rounded-xl shadow-2xs transition mt-2",
      infoText: "text-xs text-slate-600 font-normal",
      infoHeading: "text-xs font-medium text-slate-900",
    },
    minimal: {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-slate-200/80 bg-slate-50/40",
      badge: "text-slate-500 uppercase tracking-widest text-[10px] font-medium inline-block mb-3",
      heading: "text-xl sm:text-2xl font-medium uppercase tracking-wider text-slate-900 mb-2",
      subheading: "text-slate-500 text-xs font-normal max-w-xl mx-auto",
      infoCard: "bg-white border border-slate-200 p-6 sm:p-8 space-y-5 text-slate-700",
      infoIconBg: "w-8 h-8 rounded-none bg-slate-100 text-slate-800 flex items-center justify-center shrink-0",
      formCard: "bg-white border border-slate-200 p-6 sm:p-8 space-y-4",
      input: "w-full px-3.5 py-2.5 text-xs bg-white border border-slate-300 rounded-none focus:outline-none focus:border-slate-900 text-slate-900 placeholder:text-slate-400 transition font-normal",
      label: "block text-[10px] uppercase font-medium tracking-wider text-slate-700 mb-1",
      button: "w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-medium uppercase tracking-widest text-[11px] rounded-none transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 border border-emerald-600 text-emerald-700 hover:bg-emerald-50 text-[11px] uppercase tracking-wider font-medium rounded-none transition mt-2",
      infoText: "text-xs text-slate-600 font-normal",
      infoHeading: "text-xs uppercase font-medium tracking-wider text-slate-900",
    },
    bold: {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-slate-800 bg-slate-950 text-white",
      badge: "bg-amber-400/10 text-amber-300 border border-amber-400/20 px-3.5 py-1 uppercase tracking-widest text-[10px] font-medium inline-block rounded-full mb-3",
      heading: "text-2xl sm:text-3xl font-medium uppercase text-white tracking-tight mb-2",
      subheading: "text-slate-400 text-xs sm:text-sm font-normal max-w-xl mx-auto",
      infoCard: "bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xl text-slate-300",
      infoIconBg: "w-8 h-8 rounded-xl bg-amber-400/10 text-amber-400 flex items-center justify-center shrink-0 border border-amber-400/20",
      formCard: "bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl",
      input: "w-full px-3.5 py-2.5 text-xs bg-slate-950 border border-slate-700 rounded-xl focus:outline-none focus:border-amber-400 text-white placeholder:text-slate-500 transition font-normal",
      label: "block text-[11px] font-medium uppercase text-slate-300 mb-1",
      button: "w-full py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-medium uppercase tracking-wider text-xs rounded-xl shadow-2xs transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-medium text-xs uppercase tracking-wider rounded-xl shadow-2xs transition mt-2",
      infoText: "text-xs text-slate-300 font-normal",
      infoHeading: "text-xs font-medium uppercase text-amber-300",
    },
    luxury: {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-amber-500/20 bg-[#070a12] text-slate-200 font-serif",
      badge: "text-amber-300 uppercase tracking-[0.3em] text-[10px] font-medium border-b border-amber-400/30 pb-1 inline-block mb-3 font-sans",
      heading: "font-serif text-2xl sm:text-3xl text-amber-300 tracking-wide mb-2 font-normal",
      subheading: "text-slate-400 text-xs sm:text-sm font-light font-sans max-w-xl mx-auto",
      infoCard: "bg-[#0c101c] border border-amber-500/20 rounded-xl p-6 sm:p-8 space-y-5 shadow-xl text-slate-300",
      infoIconBg: "w-8 h-8 rounded-lg bg-amber-950/70 border border-amber-400/30 text-amber-300 flex items-center justify-center shrink-0",
      formCard: "bg-[#0c101c] border border-amber-500/20 rounded-xl p-6 sm:p-8 space-y-4 shadow-xl",
      input: "w-full px-3.5 py-2.5 text-xs bg-[#070a12] border border-amber-500/20 rounded-lg focus:outline-none focus:border-amber-400 text-slate-100 placeholder:text-slate-600 transition font-sans font-normal",
      label: "block text-[10px] uppercase tracking-widest text-amber-200/90 mb-1 font-sans font-medium",
      button: "w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-sans font-medium uppercase tracking-[0.15em] text-[11px] rounded-lg shadow-2xs transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 border border-amber-400/30 text-amber-300 hover:bg-amber-950/40 text-[10px] uppercase tracking-[0.15em] font-sans rounded-lg transition mt-2 font-medium",
      infoText: "text-xs text-slate-300 font-sans font-light",
      infoHeading: "text-xs font-serif uppercase tracking-widest text-amber-300 font-medium",
    },
    fashion: {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-stone-200/80 bg-stone-50 text-stone-900",
      badge: "text-stone-500 uppercase tracking-widest text-[10px] font-medium inline-block mb-3",
      heading: "font-serif italic text-2xl sm:text-4xl text-stone-900 mb-2 font-normal",
      subheading: "text-stone-600 text-xs sm:text-sm font-light max-w-xl mx-auto",
      infoCard: "bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xs text-stone-700",
      infoIconBg: "w-8 h-8 rounded-full bg-stone-100 text-stone-800 flex items-center justify-center shrink-0",
      formCard: "bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 space-y-4 shadow-2xs",
      input: "w-full px-4 py-2.5 text-xs bg-stone-50 border border-stone-200 rounded-2xl focus:outline-none focus:border-stone-800 text-stone-900 placeholder:text-stone-400 transition font-normal",
      label: "block text-[11px] font-medium text-stone-700 mb-1",
      button: "w-full py-3 bg-stone-900 hover:bg-stone-800 text-white font-medium text-xs rounded-full tracking-wider shadow-2xs transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-stone-300 text-stone-800 hover:bg-stone-100 text-xs font-medium transition mt-2",
      infoText: "text-xs text-stone-600 font-normal",
      infoHeading: "text-xs font-serif italic text-stone-900 font-medium",
    },
    aurora: {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-indigo-100 bg-gradient-to-b from-indigo-50/40 via-white to-purple-50/30 text-slate-800",
      badge: "bg-indigo-50 text-indigo-600 font-medium text-[10px] sm:text-xs uppercase tracking-wider px-3.5 py-1 rounded-full border border-indigo-100 inline-block mb-3 shadow-2xs",
      heading: "text-2xl sm:text-3xl font-medium text-slate-900 tracking-tight mb-2",
      subheading: "text-slate-500 text-xs sm:text-sm font-normal max-w-xl mx-auto",
      infoCard: "bg-white/80 backdrop-blur border border-indigo-100/80 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xs text-slate-700",
      infoIconBg: "w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 border border-indigo-100/60 shadow-2xs",
      formCard: "bg-white border border-indigo-100 rounded-3xl p-6 sm:p-8 space-y-4 shadow-md shadow-indigo-100/30",
      input: "w-full px-4 py-2.5 text-xs bg-indigo-50/30 border border-indigo-100/80 rounded-2xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-slate-900 placeholder:text-slate-400 transition font-normal",
      label: "block text-[11px] font-medium text-slate-700 mb-1",
      button: "w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium text-xs rounded-2xl shadow-2xs hover:shadow-indigo-200 transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs rounded-2xl shadow-2xs transition mt-2",
      infoText: "text-xs text-slate-600 font-normal",
      infoHeading: "text-xs font-medium text-slate-900",
    },
    editorial: {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-zinc-900 bg-[#faf9f5] text-zinc-900",
      badge: "border border-zinc-900 text-zinc-900 font-mono text-[10px] uppercase font-medium tracking-widest px-3 py-1 rounded-none inline-block mb-3 bg-white",
      heading: "font-serif text-2xl sm:text-4xl font-normal text-zinc-900 mb-2 tracking-tight",
      subheading: "text-zinc-600 text-xs sm:text-sm font-sans max-w-xl mx-auto font-normal",
      infoCard: "bg-white border border-zinc-900 p-6 sm:p-8 space-y-5 shadow-[3px_3px_0px_0px_rgba(24,24,27,0.9)] text-zinc-800",
      infoIconBg: "w-8 h-8 rounded-none bg-zinc-100 text-zinc-900 border border-zinc-900 flex items-center justify-center shrink-0",
      formCard: "bg-white border border-zinc-900 p-6 sm:p-8 space-y-4 shadow-[3px_3px_0px_0px_rgba(24,24,27,0.9)]",
      input: "w-full px-3.5 py-2.5 text-xs bg-zinc-50 border border-zinc-900 rounded-none focus:outline-none focus:ring-1 focus:ring-zinc-900 text-zinc-900 placeholder:text-zinc-400 transition font-normal",
      label: "block font-mono text-[10px] uppercase font-medium tracking-wider text-zinc-800 mb-1",
      button: "w-full py-3 bg-zinc-900 hover:bg-zinc-800 text-white font-medium uppercase tracking-widest text-xs rounded-none transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 border border-zinc-900 bg-emerald-50 text-emerald-900 font-medium text-xs uppercase tracking-wider rounded-none transition mt-2 hover:bg-emerald-100",
      infoText: "text-xs text-zinc-700 font-normal",
      infoHeading: "text-xs font-serif font-medium text-zinc-900 uppercase tracking-wide",
    },
    nova: {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-cyan-500/20 bg-[#090d16] text-slate-200 font-sans",
      badge: "text-cyan-400 border border-cyan-500/30 px-3.5 py-1 font-mono text-[10px] uppercase tracking-widest inline-block rounded-md mb-3 bg-cyan-950/40 font-medium",
      heading: "text-2xl sm:text-3xl font-medium text-white tracking-tight uppercase mb-2",
      subheading: "text-slate-400 text-xs sm:text-sm max-w-xl mx-auto font-light",
      infoCard: "bg-[#0d1424] border border-cyan-500/20 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xl text-slate-300",
      infoIconBg: "w-8 h-8 rounded-xl bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 flex items-center justify-center shrink-0",
      formCard: "bg-[#0d1424] border border-cyan-500/20 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl",
      input: "w-full px-3.5 py-2.5 text-xs bg-[#090d16] border border-slate-700 rounded-xl focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-white placeholder:text-slate-500 transition font-mono font-normal",
      label: "block font-mono text-[10px] uppercase tracking-wider text-cyan-400/90 mb-1 font-medium",
      button: "w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-medium uppercase tracking-wider text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 border border-cyan-500/40 bg-cyan-950/40 text-cyan-300 font-mono text-xs uppercase tracking-wider rounded-xl transition mt-2 hover:bg-cyan-900/40 font-medium",
      infoText: "text-xs text-slate-300 font-light",
      infoHeading: "text-xs font-medium uppercase tracking-wider text-cyan-400",
    },
    heritage: {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-amber-900/20 bg-[#fdfbf7] text-amber-950",
      badge: "bg-amber-100/80 text-amber-900 font-serif font-medium text-xs uppercase tracking-widest px-3.5 py-1 rounded border border-amber-300/60 inline-block mb-3",
      heading: "font-serif text-2xl sm:text-4xl font-normal text-amber-950 tracking-tight mb-2",
      subheading: "text-amber-900/70 text-xs sm:text-sm font-sans max-w-xl mx-auto font-normal",
      infoCard: "bg-[#f7f3eb] border border-amber-900/15 rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xs text-amber-900",
      infoIconBg: "w-8 h-8 rounded-lg bg-amber-200/60 text-amber-900 flex items-center justify-center shrink-0 border border-amber-300/60",
      formCard: "bg-[#f7f3eb] border border-amber-900/15 rounded-2xl p-6 sm:p-8 space-y-4 shadow-2xs",
      input: "w-full px-3.5 py-2.5 text-xs bg-white border border-amber-900/20 rounded-xl focus:outline-none focus:border-amber-700 focus:ring-1 focus:ring-amber-700 text-amber-950 placeholder:text-amber-900/40 transition font-normal",
      label: "block font-serif text-[11px] font-medium text-amber-950 mb-1",
      button: "w-full py-3 bg-amber-800 hover:bg-amber-900 text-amber-50 font-serif font-medium text-xs uppercase tracking-wider rounded-xl shadow-2xs transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 border border-amber-800 text-amber-900 hover:bg-amber-100 font-serif text-xs font-medium rounded-xl transition mt-2",
      infoText: "text-xs text-amber-900/80 font-normal",
      infoHeading: "text-xs font-serif font-medium text-amber-950",
    },
    zen: {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-teal-100 bg-[#f4f7f4] text-slate-800",
      badge: "text-teal-700 uppercase tracking-widest text-[10px] font-medium border-b border-teal-600/30 pb-0.5 inline-block mb-3 font-sans",
      heading: "text-xl sm:text-3xl font-light text-slate-800 tracking-wide mb-2",
      subheading: "text-slate-500 text-xs sm:text-sm font-light max-w-xl mx-auto",
      infoCard: "bg-white/80 border border-teal-100 rounded-3xl p-6 sm:p-8 space-y-5 text-slate-700 shadow-2xs",
      infoIconBg: "w-8 h-8 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center shrink-0 border border-teal-100",
      formCard: "bg-white border border-teal-100 rounded-3xl p-6 sm:p-8 space-y-4 shadow-2xs",
      input: "w-full px-4 py-2.5 text-xs bg-[#f8faf8] border border-teal-100 rounded-2xl focus:outline-none focus:border-teal-600 text-slate-800 placeholder:text-slate-400 transition font-light",
      label: "block text-[11px] font-medium text-slate-700 mb-1",
      button: "w-full py-3 bg-teal-700 hover:bg-teal-800 text-white font-medium text-xs rounded-full tracking-wider shadow-2xs transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-300 text-teal-800 hover:bg-teal-50 text-xs font-medium transition mt-2",
      infoText: "text-xs text-slate-600 font-light",
      infoHeading: "text-xs font-medium text-slate-900",
    },
    craft: {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-orange-200/80 bg-[#fff8f5] text-stone-900",
      badge: "bg-orange-100 text-orange-800 font-medium text-xs uppercase tracking-wider px-3.5 py-1 rounded-full border border-orange-200 inline-block mb-3",
      heading: "text-2xl sm:text-3xl font-medium text-stone-900 tracking-tight mb-2",
      subheading: "text-stone-600 text-xs sm:text-sm font-normal max-w-xl mx-auto",
      infoCard: "bg-white border border-orange-200/90 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xs text-stone-700",
      infoIconBg: "w-8 h-8 rounded-2xl bg-orange-100 text-orange-700 flex items-center justify-center shrink-0 border border-orange-200",
      formCard: "bg-white border border-orange-200/90 rounded-3xl p-6 sm:p-8 space-y-4 shadow-2xs",
      input: "w-full px-4 py-2.5 text-xs bg-orange-50/30 border border-orange-200 rounded-2xl focus:outline-none focus:border-orange-600 text-stone-900 placeholder:text-stone-400 transition font-normal",
      label: "block text-[11px] font-medium text-stone-800 mb-1",
      button: "w-full py-3 bg-orange-600 hover:bg-orange-700 text-white font-medium text-xs rounded-2xl shadow-2xs transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white font-medium text-xs rounded-2xl transition mt-2",
      infoText: "text-xs text-stone-600 font-normal",
      infoHeading: "text-xs font-medium text-stone-900",
    },
    urban: {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-slate-800 bg-[#090a0f] text-white",
      badge: "bg-blue-600 text-white font-medium text-[10px] uppercase tracking-widest px-3.5 py-1 rounded-md inline-block mb-3 shadow-2xs",
      heading: "text-2xl sm:text-3xl font-medium uppercase text-white tracking-tight mb-2",
      subheading: "text-slate-400 text-xs sm:text-sm font-normal max-w-xl mx-auto",
      infoCard: "bg-[#11131a] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xl text-slate-300",
      infoIconBg: "w-8 h-8 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0 border border-blue-500/30",
      formCard: "bg-[#11131a] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl",
      input: "w-full px-4 py-2.5 text-xs bg-[#090a0f] border border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 text-white placeholder:text-slate-500 transition font-normal",
      label: "block text-[11px] font-medium uppercase text-slate-300 mb-1",
      button: "w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium uppercase tracking-wider text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-medium text-xs uppercase tracking-wider rounded-xl shadow-2xs transition mt-2",
      infoText: "text-xs text-slate-300 font-normal",
      infoHeading: "text-xs font-medium uppercase text-blue-400",
    },
    prestige: {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-amber-400/20 bg-[#060a14] text-slate-200 font-serif",
      badge: "text-amber-300 uppercase tracking-[0.3em] text-[10px] font-medium border-b border-amber-400/30 pb-1 inline-block mb-3 font-sans",
      heading: "font-serif text-2xl sm:text-4xl text-amber-300 tracking-wide mb-2 font-normal",
      subheading: "text-slate-400 text-xs sm:text-sm font-light font-sans max-w-xl mx-auto",
      infoCard: "bg-[#0a1124] border border-amber-400/25 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xl text-slate-300",
      infoIconBg: "w-8 h-8 rounded-lg bg-amber-950/70 border border-amber-400/30 text-amber-300 flex items-center justify-center shrink-0",
      formCard: "bg-[#0a1124] border border-amber-400/25 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl",
      input: "w-full px-3.5 py-2.5 text-xs bg-[#060a14] border border-amber-400/20 rounded-xl focus:outline-none focus:border-amber-400 text-slate-100 placeholder:text-slate-600 transition font-sans font-normal",
      label: "block text-[10px] uppercase tracking-widest text-amber-200/90 mb-1 font-sans font-medium",
      button: "w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-sans font-medium uppercase tracking-[0.15em] text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 border border-amber-400/40 text-amber-300 hover:bg-amber-950/50 text-[10px] uppercase tracking-[0.15em] font-sans rounded-xl transition mt-2 font-medium",
      infoText: "text-xs text-slate-300 font-sans font-light",
      infoHeading: "text-xs font-serif uppercase tracking-widest text-amber-300 font-medium",
    },
    "hospitality-luxury": {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-[#C5A880]/20 bg-[#0c0d10] text-slate-200 font-serif",
      badge: "text-[#C5A880] uppercase tracking-[0.25em] text-[10px] font-medium border-b border-[#C5A880]/30 pb-1 inline-block mb-3 font-sans",
      heading: "font-serif text-2xl sm:text-3xl text-slate-100 tracking-wide mb-2 font-normal",
      subheading: "text-slate-400 text-xs sm:text-sm font-light font-sans max-w-xl mx-auto",
      infoCard: "bg-[#141418] border border-[#C5A880]/25 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xl text-slate-300",
      infoIconBg: "w-8 h-8 rounded-xl bg-[#C5A880]/10 border border-[#C5A880]/30 text-[#C5A880] flex items-center justify-center shrink-0",
      formCard: "bg-[#141418] border border-[#C5A880]/25 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl",
      input: "w-full px-3.5 py-2.5 text-xs bg-[#0c0d10] border border-[#C5A880]/25 rounded-xl focus:outline-none focus:border-[#C5A880] text-slate-100 placeholder:text-slate-600 transition font-sans font-normal",
      label: "block text-[10px] uppercase tracking-widest text-[#C5A880] mb-1 font-sans font-medium",
      button: "w-full py-3 bg-gradient-to-r from-[#C5A880] to-[#b39369] hover:from-[#d1b58f] hover:to-[#c5a880] text-slate-950 font-sans font-medium uppercase tracking-[0.15em] text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 border border-[#C5A880]/40 text-[#C5A880] hover:bg-[#C5A880]/10 text-[10px] uppercase tracking-[0.15em] font-sans rounded-xl transition mt-2 font-medium",
      infoText: "text-xs text-slate-300 font-sans font-light",
      infoHeading: "text-xs font-serif uppercase tracking-widest text-[#C5A880] font-medium",
    },
    "restaurant-cafe": {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-amber-200/80 bg-[#FDFBF7] text-stone-900",
      badge: "bg-amber-100 text-amber-800 font-medium text-xs uppercase tracking-wider px-3.5 py-1 rounded-full border border-amber-200 inline-block mb-3",
      heading: "text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight mb-2",
      subheading: "text-stone-600 text-xs sm:text-sm font-normal max-w-xl mx-auto",
      infoCard: "bg-white border border-stone-200/90 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xs text-stone-700",
      infoIconBg: "w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 border border-amber-200",
      formCard: "bg-white border border-stone-200/90 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm",
      input: "w-full px-3.5 py-2.5 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-amber-600 text-stone-900 placeholder:text-stone-400 transition font-normal",
      label: "block text-[11px] font-bold text-stone-800 mb-1",
      button: "w-full py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs rounded-xl transition mt-2",
      infoText: "text-xs text-stone-600 font-normal",
      infoHeading: "text-xs font-bold text-stone-900",
    },
    "fashion-boutique": {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-stone-200 bg-[#FAF9F6] text-stone-900",
      badge: "text-stone-500 uppercase tracking-widest text-[10px] font-medium inline-block mb-3 font-sans",
      heading: "font-serif text-2xl sm:text-4xl text-stone-900 mb-2 font-normal",
      subheading: "text-stone-600 text-xs sm:text-sm font-light max-w-xl mx-auto font-sans",
      infoCard: "bg-white border border-stone-200 rounded-none p-6 sm:p-8 space-y-5 text-stone-700",
      infoIconBg: "w-8 h-8 rounded-none bg-stone-100 text-stone-800 flex items-center justify-center shrink-0",
      formCard: "bg-white border border-stone-200 rounded-none p-6 sm:p-8 space-y-4",
      input: "w-full px-3.5 py-2.5 text-xs bg-stone-50 border border-stone-200 rounded-none focus:outline-none focus:border-stone-900 text-stone-900 placeholder:text-stone-400 transition font-normal",
      label: "block text-[10px] uppercase tracking-wider font-medium text-stone-700 mb-1",
      button: "w-full py-3 bg-stone-900 hover:bg-rose-950 text-white font-medium uppercase tracking-widest text-xs rounded-none transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 border border-stone-300 text-stone-800 hover:bg-stone-100 text-xs uppercase tracking-wider font-medium rounded-none transition mt-2",
      infoText: "text-xs text-stone-600 font-normal",
      infoHeading: "text-xs font-serif text-stone-900 font-medium",
    },
    "modern-retail": {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-slate-200 bg-[#F8FAFC]",
      badge: "bg-blue-50 text-blue-600 font-bold text-[10px] sm:text-xs uppercase tracking-widest px-3 py-1 rounded-md border border-blue-100 inline-block mb-3",
      heading: "text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-2",
      subheading: "text-slate-500 text-xs sm:text-sm font-normal max-w-xl mx-auto",
      infoCard: "bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xs text-slate-700",
      infoIconBg: "w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0",
      formCard: "bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm",
      input: "w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-600 text-slate-900 placeholder:text-slate-400 transition font-normal",
      label: "block text-[11px] font-bold text-slate-700 mb-1",
      button: "w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition mt-2",
      infoText: "text-xs text-slate-600 font-normal",
      infoHeading: "text-xs font-bold text-slate-900",
    },
    "salon-spa": {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-[#2D5A46]/20 bg-[#F6F8F6] text-slate-800",
      badge: "text-[#2D5A46] uppercase tracking-widest text-[10px] font-medium border-b border-[#2D5A46]/30 pb-0.5 inline-block mb-3 font-sans",
      heading: "font-serif text-2xl sm:text-3xl text-slate-900 tracking-wide mb-2 font-normal",
      subheading: "text-slate-500 text-xs sm:text-sm font-light max-w-xl mx-auto",
      infoCard: "bg-white border border-[#2D5A46]/15 rounded-3xl p-6 sm:p-8 space-y-5 text-slate-700 shadow-xs",
      infoIconBg: "w-8 h-8 rounded-full bg-[#2D5A46]/10 text-[#2D5A46] flex items-center justify-center shrink-0 border border-[#2D5A46]/20",
      formCard: "bg-white border border-[#2D5A46]/15 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xs",
      input: "w-full px-4 py-2.5 text-xs bg-[#F6F8F6] border border-[#2D5A46]/20 rounded-2xl focus:outline-none focus:border-[#2D5A46] text-slate-800 placeholder:text-slate-400 transition font-normal",
      label: "block text-[11px] font-medium text-slate-700 mb-1",
      button: "w-full py-3 bg-[#2D5A46] hover:bg-[#234737] text-white font-medium text-xs rounded-full tracking-wider shadow-xs transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#2D5A46]/30 text-[#2D5A46] hover:bg-[#2D5A46]/10 text-xs font-medium transition mt-2",
      infoText: "text-xs text-slate-600 font-normal",
      infoHeading: "text-xs font-serif font-medium text-slate-900",
    },
    "real-estate": {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-slate-800 bg-[#0B132B] text-slate-200",
      badge: "text-[#C8963E] border border-[#C8963E]/30 bg-[#C8963E]/10 px-3 py-1 font-bold text-[10px] uppercase tracking-widest inline-block rounded-md mb-3",
      heading: "text-2xl sm:text-3xl font-bold text-white tracking-tight uppercase mb-2",
      subheading: "text-slate-400 text-xs sm:text-sm max-w-xl mx-auto font-light",
      infoCard: "bg-[#101935] border border-slate-700/80 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xl text-slate-300",
      infoIconBg: "w-8 h-8 rounded-xl bg-[#C8963E]/15 text-[#C8963E] flex items-center justify-center shrink-0 border border-[#C8963E]/30",
      formCard: "bg-[#101935] border border-slate-700/80 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl",
      input: "w-full px-3.5 py-2.5 text-xs bg-[#0B132B] border border-slate-700 rounded-xl focus:outline-none focus:border-[#C8963E] text-white placeholder:text-slate-500 transition font-normal",
      label: "block text-[10px] uppercase tracking-wider text-slate-300 mb-1 font-bold",
      button: "w-full py-3 bg-[#C8963E] hover:bg-[#d6a54f] text-slate-950 font-bold uppercase tracking-wider text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 border border-[#C8963E]/40 text-[#C8963E] hover:bg-[#C8963E]/10 text-xs uppercase tracking-wider font-bold rounded-xl transition mt-2",
      infoText: "text-xs text-slate-300 font-light",
      infoHeading: "text-xs font-bold uppercase tracking-wider text-[#C8963E]",
    },
    "construction-architecture": {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-slate-700 bg-[#0F172A] text-slate-200",
      badge: "text-amber-400 border border-amber-500/30 px-3 py-1 font-mono text-[10px] uppercase tracking-widest inline-block rounded mb-3 bg-amber-500/10 font-bold",
      heading: "text-2xl sm:text-3xl font-bold text-white tracking-tight uppercase mb-2",
      subheading: "text-slate-400 text-xs sm:text-sm max-w-xl mx-auto",
      infoCard: "bg-[#1E293B] border border-slate-700 rounded-xl p-6 sm:p-8 space-y-5 shadow-xl text-slate-300",
      infoIconBg: "w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center shrink-0",
      formCard: "bg-[#1E293B] border border-slate-700 rounded-xl p-6 sm:p-8 space-y-4 shadow-xl",
      input: "w-full px-3.5 py-2.5 text-xs bg-[#0F172A] border border-slate-700 rounded-lg focus:outline-none focus:border-amber-400 text-white placeholder:text-slate-500 transition font-mono",
      label: "block font-mono text-[10px] uppercase tracking-wider text-amber-400 mb-1 font-bold",
      button: "w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold uppercase tracking-wider text-xs rounded-lg shadow-md transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 border border-slate-600 text-white hover:border-amber-400 text-xs font-bold rounded-lg transition mt-2",
      infoText: "text-xs text-slate-300",
      infoHeading: "text-xs font-bold uppercase tracking-wider text-amber-400 font-mono",
    },
    "fitness-gym": {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-slate-800 bg-[#090A0F] text-white",
      badge: "bg-rose-600/15 text-rose-400 border border-rose-500/30 px-3.5 py-1 uppercase tracking-widest text-[10px] font-black inline-block rounded-full mb-3",
      heading: "text-2xl sm:text-3xl font-black uppercase text-white tracking-tight mb-2",
      subheading: "text-slate-400 text-xs sm:text-sm font-normal max-w-xl mx-auto",
      infoCard: "bg-[#11131A] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xl text-slate-300",
      infoIconBg: "w-8 h-8 rounded-xl bg-rose-600/15 text-rose-400 flex items-center justify-center shrink-0 border border-rose-500/30",
      formCard: "bg-[#11131A] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl",
      input: "w-full px-3.5 py-2.5 text-xs bg-[#090A0F] border border-slate-700 rounded-xl focus:outline-none focus:border-rose-500 text-white placeholder:text-slate-500 transition font-normal",
      label: "block text-[11px] font-black uppercase text-slate-300 mb-1",
      button: "w-full py-3 bg-rose-600 hover:bg-rose-500 text-white font-black uppercase tracking-wider text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-xs transition mt-2",
      infoText: "text-xs text-slate-300 font-normal",
      infoHeading: "text-xs font-black uppercase text-rose-400",
    },
    "education-institute": {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-slate-200 bg-[#F8FAFC] text-slate-900",
      badge: "bg-blue-900 text-white font-bold text-xs uppercase tracking-wider px-3.5 py-1 rounded inline-block mb-3",
      heading: "font-serif text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2",
      subheading: "text-slate-600 text-xs sm:text-sm max-w-xl mx-auto font-normal",
      infoCard: "bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xs text-slate-700",
      infoIconBg: "w-8 h-8 rounded-lg bg-blue-50 text-blue-900 flex items-center justify-center shrink-0 border border-blue-200",
      formCard: "bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm",
      input: "w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-900 text-slate-900 placeholder:text-slate-400 transition font-normal",
      label: "block font-bold text-[11px] text-slate-700 mb-1",
      button: "w-full py-3 bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 border border-blue-900 text-blue-900 hover:bg-blue-50 text-xs font-bold rounded-xl transition mt-2",
      infoText: "text-xs text-slate-600 font-normal",
      infoHeading: "text-xs font-bold text-slate-900",
    },
    "medical-healthcare": {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-teal-100 bg-[#F0FDFA] text-slate-900",
      badge: "bg-teal-50 text-teal-700 font-bold text-xs uppercase tracking-wider px-3.5 py-1 rounded-full border border-teal-200 inline-block mb-3",
      heading: "text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2",
      subheading: "text-slate-600 text-xs sm:text-sm max-w-xl mx-auto",
      infoCard: "bg-white border border-teal-100 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xs text-slate-700",
      infoIconBg: "w-8 h-8 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0 border border-teal-200",
      formCard: "bg-white border border-teal-100 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm",
      input: "w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-teal-100 rounded-xl focus:outline-none focus:border-teal-600 text-slate-900 placeholder:text-slate-400 transition font-normal",
      label: "block font-bold text-[11px] text-slate-700 mb-1",
      button: "w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 border border-teal-600 text-teal-700 hover:bg-teal-50 text-xs font-bold rounded-xl transition mt-2",
      infoText: "text-xs text-slate-600",
      infoHeading: "text-xs font-bold text-slate-900",
    },
    "professional-services": {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-slate-200 bg-[#F8FAFC] text-slate-900",
      badge: "bg-slate-100 text-slate-800 font-bold text-xs uppercase tracking-wider px-3 py-1 rounded border border-slate-300 inline-block mb-3",
      heading: "text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2",
      subheading: "text-slate-600 text-xs sm:text-sm max-w-xl mx-auto",
      infoCard: "bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5 shadow-xs text-slate-700",
      infoIconBg: "w-8 h-8 rounded-lg bg-slate-100 text-slate-900 flex items-center justify-center shrink-0",
      formCard: "bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4 shadow-sm",
      input: "w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900 text-slate-900 placeholder:text-slate-400 transition font-normal",
      label: "block font-bold text-[11px] text-slate-700 mb-1",
      button: "w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-lg transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 border border-slate-900 text-slate-900 hover:bg-slate-100 text-xs font-bold rounded-lg transition mt-2",
      infoText: "text-xs text-slate-600",
      infoHeading: "text-xs font-bold text-slate-900",
    },
    "creative-agency": {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-violet-500/20 bg-[#0D0E15] text-slate-200",
      badge: "bg-violet-600/15 text-violet-400 border border-violet-500/30 px-3.5 py-1 uppercase tracking-widest text-[10px] font-bold inline-block rounded-full mb-3",
      heading: "text-2xl sm:text-4xl font-black text-white tracking-tight mb-2",
      subheading: "text-slate-400 text-xs sm:text-sm max-w-xl mx-auto font-normal",
      infoCard: "bg-[#141522] border border-violet-500/20 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xl text-slate-300",
      infoIconBg: "w-8 h-8 rounded-xl bg-violet-600/15 text-violet-400 flex items-center justify-center shrink-0 border border-violet-500/30",
      formCard: "bg-[#141522] border border-violet-500/20 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl",
      input: "w-full px-3.5 py-2.5 text-xs bg-[#0D0E15] border border-slate-700 rounded-xl focus:outline-none focus:border-violet-500 text-white placeholder:text-slate-500 transition font-normal",
      label: "block text-[11px] font-bold text-slate-300 mb-1",
      button: "w-full py-3 bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 border border-violet-500/40 text-violet-300 hover:bg-violet-950/40 text-xs font-bold rounded-xl transition mt-2",
      infoText: "text-xs text-slate-300 font-normal",
      infoHeading: "text-xs font-bold text-violet-400",
    },
    "portfolio-creator": {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-zinc-800 bg-[#09090B] text-zinc-200",
      badge: "border border-zinc-700 text-zinc-400 font-mono text-[10px] uppercase tracking-widest px-3 py-1 inline-block mb-3",
      heading: "font-mono text-xl sm:text-2xl text-white mb-2 uppercase tracking-wide",
      subheading: "text-zinc-400 text-xs max-w-xl mx-auto font-mono",
      infoCard: "bg-[#121215] border border-zinc-800 p-6 sm:p-8 space-y-5 text-zinc-300",
      infoIconBg: "w-8 h-8 rounded-none bg-zinc-900 border border-zinc-800 text-zinc-300 flex items-center justify-center shrink-0",
      formCard: "bg-[#121215] border border-zinc-800 p-6 sm:p-8 space-y-4",
      input: "w-full px-3.5 py-2.5 text-xs bg-[#09090B] border border-zinc-800 rounded-none focus:outline-none focus:border-zinc-500 text-white placeholder:text-zinc-600 transition font-mono",
      label: "block font-mono text-[10px] uppercase text-zinc-400 mb-1",
      button: "w-full py-3 bg-zinc-100 hover:bg-white text-zinc-950 font-mono uppercase tracking-widest text-xs rounded-none transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 border border-zinc-700 text-zinc-300 hover:bg-zinc-800 font-mono text-xs uppercase tracking-wider rounded-none transition mt-2",
      infoText: "text-xs text-zinc-400 font-mono",
      infoHeading: "text-xs font-mono uppercase text-zinc-200",
    },
    "wedding-events": {
      section: "scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-rose-200/60 bg-[#FFFDFB] text-slate-900",
      badge: "bg-rose-50 text-rose-900 font-serif text-xs uppercase tracking-widest px-3.5 py-1 rounded-full border border-rose-200 inline-block mb-3",
      heading: "font-serif text-2xl sm:text-4xl text-slate-900 tracking-tight mb-2 font-normal",
      subheading: "text-slate-500 text-xs sm:text-sm font-sans max-w-xl mx-auto font-normal",
      infoCard: "bg-white border border-rose-200/70 rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xs text-slate-700",
      infoIconBg: "w-8 h-8 rounded-full bg-rose-50 text-rose-900 flex items-center justify-center shrink-0 border border-rose-200",
      formCard: "bg-white border border-rose-200/70 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm",
      input: "w-full px-3.5 py-2.5 text-xs bg-rose-50/20 border border-rose-200 rounded-xl focus:outline-none focus:border-rose-600 text-slate-900 placeholder:text-slate-400 transition font-sans font-normal",
      label: "block font-serif text-[11px] text-slate-800 mb-1",
      button: "w-full py-3 bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-700 hover:to-rose-600 text-white font-serif text-xs rounded-xl shadow-xs transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 border border-rose-300 text-rose-900 hover:bg-rose-50 font-serif text-xs rounded-xl transition mt-2",
      infoText: "text-xs text-slate-600 font-sans font-normal",
      infoHeading: "text-xs font-serif font-medium text-slate-900",
    },
  };

  const cleanTheme = String(theme || "").toLowerCase().trim();
  const resolvedTheme = THEME_RENDER_MAP[cleanTheme] || cleanTheme || "hospitality-luxury";
  const currentTheme = styles[resolvedTheme] || styles["hospitality-luxury"] || styles.modern;

  return (
    <section id="contact" className={currentTheme.section}>
      <div className="max-w-6xl mx-auto space-y-8">
        {/* SECTION HEADER */}
        <div className="text-center space-y-1">
          <div>
            <InlineText
              as="span"
              sectionKey="footerData"
              fieldKey="contactBadge"
              value={footerData?.contactBadge}
              fallback="Get In Touch"
              placeholder="Get In Touch"
              className={currentTheme.badge}
            />
          </div>
          <InlineText
            as="h2"
            sectionKey="footerData"
            fieldKey="contactHeading"
            value={footerData?.contactHeading}
            fallback="Contact Us"
            placeholder="Contact Us"
            className={currentTheme.heading}
          />
          <InlineText
            as="p"
            sectionKey="footerData"
            fieldKey="contactSubheading"
            value={footerData?.contactSubheading}
            fallback="Have questions or want to inquire about our offerings? Send us a message and we will get back to you promptly."
            placeholder="Have questions or want to inquire about our offerings?..."
            multiline={true}
            className={currentTheme.subheading}
          />
        </div>

        {/* 2-COLUMN RESPONSIVE GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT COLUMN: BUSINESS INFO */}
          <div className={`lg:col-span-5 ${currentTheme.infoCard}`}>
            <div>
              <h3 className={`text-base sm:text-lg font-medium ${currentTheme.infoHeading}`}>
                {bizName}
              </h3>
              {bizDescription && (
                <p className="text-xs opacity-80 mt-1 leading-relaxed font-normal">
                  {bizDescription}
                </p>
              )}
            </div>

            <div className="space-y-4 pt-2 border-t border-current/10">
              {/* Phone */}
              {phone && (
                <div className="flex items-start gap-3">
                  <div className={currentTheme.infoIconBg}>
                    <Phone size={14} />
                  </div>
                  <div>
                    <p className={currentTheme.infoHeading}>Phone / WhatsApp</p>
                    <a
                      href={`tel:${phone}`}
                      className={`${currentTheme.infoText} hover:underline font-medium`}
                    >
                      {phone}
                    </a>
                  </div>
                </div>
              )}

              {/* Email */}
              {email && (
                <div className="flex items-start gap-3">
                  <div className={currentTheme.infoIconBg}>
                    <Mail size={14} />
                  </div>
                  <div>
                    <p className={currentTheme.infoHeading}>Email Address</p>
                    <a
                      href={`mailto:${email}`}
                      className={`${currentTheme.infoText} hover:underline font-medium`}
                    >
                      {email}
                    </a>
                  </div>
                </div>
              )}

              {/* Address */}
              {address && (
                <div className="flex items-start gap-3">
                  <div className={currentTheme.infoIconBg}>
                    <MapPin size={14} />
                  </div>
                  <div>
                    <p className={currentTheme.infoHeading}>Location</p>
                    <p className={currentTheme.infoText}>{address}</p>
                  </div>
                </div>
              )}

              {/* Business Hours */}
              <div className="flex items-start gap-3">
                <div className={currentTheme.infoIconBg}>
                  <Clock size={14} />
                </div>
                <div>
                  <p className={currentTheme.infoHeading}>Working Hours</p>
                  <p className={currentTheme.infoText}>{hours}</p>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Chat CTA Button */}
            {whatsappChatUrl && (
              <div className="pt-2 border-t border-current/10">
                <p className="text-[11px] opacity-75 mb-1.5 font-normal">
                  Need an instant response?
                </p>
                <a
                  href={isEditor ? undefined : whatsappChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    if (isEditor) {
                      e.preventDefault();
                      e.stopPropagation();
                    }
                  }}
                  className={currentTheme.chatButton}
                >
                  <MessageCircle size={14} />
                  <InlineText
                    as="span"
                    sectionKey="footerData"
                    fieldKey="chatButtonText"
                    value={footerData?.chatButtonText}
                    fallback="Chat on WhatsApp"
                    placeholder="Chat on WhatsApp"
                    className="inline-block"
                  />
                </a>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: CONTACT FORM */}
          <div className={`lg:col-span-7 ${currentTheme.formCard}`}>
            <div>
              <InlineText
                as="h3"
                sectionKey="footerData"
                fieldKey="formTitle"
                value={footerData?.formTitle}
                fallback="Send an Enquiry"
                placeholder="Send an Enquiry"
                className={`text-sm sm:text-base font-medium ${currentTheme.infoHeading}`}
              />
              <InlineText
                as="p"
                sectionKey="footerData"
                fieldKey="formSubtitle"
                value={footerData?.formSubtitle}
                fallback="Fill in the details below and we will respond as soon as possible."
                placeholder="Fill in the details below..."
                className="text-[11px] opacity-75 mt-0.5 font-normal"
              />
            </div>

            {/* SUCCESS BANNER */}
            {status.success && (
              <div
                role="alert"
                className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl text-xs flex items-start gap-2.5 animate-in fade-in"
              >
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-emerald-800">
                    Thank you! Your enquiry has been submitted successfully.
                  </p>
                  <p className="text-[11px] text-emerald-700 mt-0.5 font-normal">
                    Our team will contact you shortly on your WhatsApp number.
                  </p>
                </div>
              </div>
            )}

            {/* ERROR BANNER */}
            {status.error && (
              <div
                role="alert"
                className="p-3 bg-red-50 border border-red-200 text-red-800 rounded-xl text-xs flex items-center gap-2.5 animate-in fade-in"
              >
                <AlertCircle size={15} className="text-red-600 shrink-0" />
                <p className="font-medium">{status.error}</p>
              </div>
            )}

            {/* FORM */}
            <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
              {/* Name Field */}
              <div>
                <label htmlFor="contact-name" className={currentTheme.label}>
                  Your Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Rahul Patil"
                  required
                  disabled={status.loading}
                  className={currentTheme.input}
                />
              </div>

              {/* Phone & Email in 2 columns on sm+ */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* WhatsApp Number Field */}
                <div>
                  <label
                    htmlFor="contact-whatsapp"
                    className={currentTheme.label}
                  >
                    WhatsApp Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="contact-whatsapp"
                    type="tel"
                    name="whatsappNumber"
                    value={formData.whatsappNumber}
                    onChange={handleChange}
                    placeholder="e.g. 9876543210"
                    required
                    disabled={status.loading}
                    className={currentTheme.input}
                  />
                </div>

                {/* Email Field (Optional) */}
                <div>
                  <label htmlFor="contact-email" className={currentTheme.label}>
                    Email Address{" "}
                    <span className="text-[10px] opacity-60 font-normal">
                      (Optional)
                    </span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. rahul@example.com"
                    disabled={status.loading}
                    className={currentTheme.input}
                  />
                </div>
              </div>

              {/* Message Field */}
              <div>
                <label
                  htmlFor="contact-message"
                  className={currentTheme.label}
                >
                  Message / Requirements <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us what you are looking for..."
                  required
                  disabled={status.loading}
                  className={currentTheme.input}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                id="contact-submit-btn"
                disabled={status.loading}
                className={currentTheme.button}
              >
                {status.loading ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    <span>Submitting Enquiry...</span>
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    <InlineText
                      as="span"
                      sectionKey="footerData"
                      fieldKey="submitButtonText"
                      value={footerData?.submitButtonText}
                      fallback="Send Enquiry"
                    />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

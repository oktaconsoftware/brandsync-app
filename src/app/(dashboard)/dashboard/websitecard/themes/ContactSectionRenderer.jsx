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

/**
 * ContactSectionRenderer
 * A self-contained, responsive Contact Us section component.
 * Manages its own form state, validation, submission, loading, and theme-adaptive styling.
 */
export default function ContactSectionRenderer({
  business = {},
  footerData = {},
  theme = "modern",
}) {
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

      if (!res.ok || !data.success) {
        setStatus({
          loading: false,
          success: false,
          error: data.message || "Failed to submit enquiry. Please try again.",
        });
        return;
      }

      // Success: clear form and show success message
      setFormData({
        name: "",
        whatsappNumber: "",
        email: "",
        message: "",
      });

      setStatus({
        loading: false,
        success: true,
        error: null,
      });

      // Auto-dismiss success notification after 7 seconds
      setTimeout(() => {
        setStatus((prev) => ({ ...prev, success: false }));
      }, 7000);
    } catch (err) {
      console.error("[ContactSectionRenderer] Submit error:", err);
      setStatus({
        loading: false,
        success: false,
        error: "A network error occurred. Please check your connection and try again.",
      });
    }
  };

  /* =========================================================
     THEME CONFIGURATIONS
  ========================================================= */
  const styles = {
    modern: {
      section: "scroll-mt-20 px-4 sm:px-8 py-10 sm:py-16 border-t border-slate-200 bg-white",
      badge: "bg-blue-50 text-[#3956BC] font-semibold text-xs uppercase tracking-wider px-3 py-1 rounded-full border border-blue-100/80 inline-block mb-2",
      heading: "text-xl sm:text-3xl font-bold text-slate-800 tracking-tight mb-2",
      subheading: "text-slate-500 text-xs sm:text-sm max-w-xl mx-auto",
      infoCard: "bg-slate-50 border border-slate-200/90 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xs text-slate-700",
      infoIconBg: "w-8 h-8 rounded-xl bg-blue-100 text-[#3956BC] flex items-center justify-center shrink-0 shadow-2xs",
      formCard: "bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4 shadow-md",
      input: "w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#3956BC] focus:ring-2 focus:ring-blue-100 text-slate-900 placeholder:text-slate-400 transition",
      label: "block text-[11px] font-bold text-slate-700 mb-1",
      button: "w-full py-3 bg-[#3956BC] hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition mt-2",
      infoText: "text-xs text-slate-600",
      infoHeading: "text-xs font-bold text-slate-900",
    },
    minimal: {
      section: "scroll-mt-20 px-4 sm:px-8 py-10 sm:py-16 border-t border-slate-200 bg-slate-50/50",
      badge: "text-slate-400 uppercase tracking-widest text-[10px] font-bold inline-block mb-2",
      heading: "text-lg sm:text-2xl font-bold uppercase tracking-wider text-slate-900 mb-2",
      subheading: "text-slate-500 text-xs max-w-xl mx-auto",
      infoCard: "bg-white border border-slate-200 p-6 sm:p-8 space-y-5 text-slate-700",
      infoIconBg: "w-8 h-8 rounded-none bg-slate-100 text-slate-800 flex items-center justify-center shrink-0",
      formCard: "bg-white border border-slate-200 p-6 sm:p-8 space-y-4",
      input: "w-full px-3.5 py-2.5 text-xs bg-white border border-slate-300 rounded-none focus:outline-none focus:border-slate-900 text-slate-900 placeholder:text-slate-400 transition",
      label: "block text-[10px] uppercase font-bold tracking-wider text-slate-700 mb-1",
      button: "w-full py-3 bg-slate-900 hover:bg-black text-white font-bold uppercase tracking-widest text-[11px] rounded-none transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 border border-emerald-600 text-emerald-700 hover:bg-emerald-50 text-[11px] uppercase tracking-wider font-bold rounded-none transition mt-2",
      infoText: "text-xs text-slate-600",
      infoHeading: "text-xs uppercase font-bold tracking-wider text-slate-900",
    },
    bold: {
      section: "scroll-mt-20 px-4 sm:px-8 py-10 sm:py-16 border-t border-slate-800 bg-slate-950 text-white",
      badge: "bg-amber-400/10 text-amber-400 border border-amber-400/30 px-3 py-1 uppercase tracking-widest text-[10px] font-black inline-block rounded-full mb-2",
      heading: "text-xl sm:text-3xl font-black uppercase text-white tracking-tight mb-2",
      subheading: "text-slate-400 text-xs sm:text-sm max-w-xl mx-auto",
      infoCard: "bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xl text-slate-300",
      infoIconBg: "w-8 h-8 rounded-xl bg-amber-400/10 text-amber-400 flex items-center justify-center shrink-0 border border-amber-400/20",
      formCard: "bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4 shadow-2xl",
      input: "w-full px-3.5 py-2.5 text-xs bg-slate-950 border border-slate-700 rounded-xl focus:outline-none focus:border-amber-400 text-white placeholder:text-slate-500 transition",
      label: "block text-[11px] font-bold uppercase text-slate-300 mb-1",
      button: "w-full py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black uppercase tracking-wider text-xs rounded-xl shadow transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl shadow transition mt-2",
      infoText: "text-xs text-slate-300",
      infoHeading: "text-xs font-black uppercase text-amber-400",
    },
    luxury: {
      section: "scroll-mt-20 px-4 sm:px-8 py-10 sm:py-16 border-t border-emerald-900/30 bg-[#06080e] text-slate-200 font-sans",
      badge: "text-emerald-400 uppercase tracking-[0.3em] text-[10px] font-medium border-b border-emerald-500/30 pb-1 inline-block mb-3",
      heading: "font-serif text-xl sm:text-3xl text-emerald-400 tracking-wide mb-2",
      subheading: "text-slate-400 text-xs sm:text-sm font-light max-w-xl mx-auto",
      infoCard: "bg-[#0d121c] border border-emerald-900/40 rounded-xl p-6 sm:p-8 space-y-5 shadow-2xl text-slate-300",
      infoIconBg: "w-8 h-8 rounded-lg bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0",
      formCard: "bg-[#0d121c] border border-emerald-900/40 rounded-xl p-6 sm:p-8 space-y-4 shadow-2xl",
      input: "w-full px-3.5 py-2.5 text-xs bg-[#06080e] border border-emerald-900/50 rounded-lg focus:outline-none focus:border-emerald-400 text-slate-100 placeholder:text-slate-600 transition font-sans",
      label: "block text-[10px] uppercase tracking-widest text-emerald-300/90 mb-1 font-sans",
      button: "w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-medium uppercase tracking-[0.2em] text-[11px] rounded shadow transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-4 py-2 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-950/50 text-[10px] uppercase tracking-[0.2em] rounded transition mt-2",
      infoText: "text-xs text-slate-300 font-light",
      infoHeading: "text-xs font-serif uppercase tracking-widest text-emerald-400",
    },
    fashion: {
      section: "scroll-mt-20 px-4 sm:px-8 py-10 sm:py-16 border-t border-stone-200 bg-stone-50 text-stone-900",
      badge: "text-stone-500 uppercase tracking-widest text-[10px] font-medium inline-block mb-2",
      heading: "font-serif italic text-2xl sm:text-4xl text-stone-900 mb-2",
      subheading: "text-stone-600 text-xs sm:text-sm font-light max-w-xl mx-auto",
      infoCard: "bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 space-y-5 shadow-xs text-stone-700",
      infoIconBg: "w-8 h-8 rounded-full bg-stone-100 text-stone-800 flex items-center justify-center shrink-0",
      formCard: "bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xs",
      input: "w-full px-4 py-2.5 text-xs bg-stone-50 border border-stone-200 rounded-2xl focus:outline-none focus:border-stone-800 text-stone-900 placeholder:text-stone-400 transition",
      label: "block text-[11px] font-medium text-stone-700 mb-1",
      button: "w-full py-3 bg-stone-900 hover:bg-black text-white font-medium text-xs rounded-full tracking-wider shadow transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
      chatButton: "inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-stone-300 text-stone-800 hover:bg-stone-100 text-xs font-medium transition mt-2",
      infoText: "text-xs text-stone-600",
      infoHeading: "text-xs font-serif italic text-stone-900 font-semibold",
    },
  };

  const currentTheme = styles[theme] || styles.modern;

  return (
    <section id="contact" className={currentTheme.section}>
      <div className="max-w-6xl mx-auto space-y-8">
        {/* SECTION HEADER */}
        <div className="text-center space-y-1">
          <span className={currentTheme.badge}>Get In Touch</span>
          <h2 className={currentTheme.heading}>Contact Us</h2>
          <p className={currentTheme.subheading}>
            Have questions or want to inquire about our offerings? Send us a
            message and we will get back to you promptly.
          </p>
        </div>

        {/* 2-COLUMN RESPONSIVE GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT COLUMN: BUSINESS INFO */}
          <div className={`lg:col-span-5 ${currentTheme.infoCard}`}>
            <div>
              <h3 className={`text-base sm:text-lg font-bold ${currentTheme.infoHeading}`}>
                {bizName}
              </h3>
              {bizDescription && (
                <p className="text-xs opacity-80 mt-1 leading-relaxed">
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
                <p className="text-[11px] opacity-75 mb-1.5">
                  Need an instant response?
                </p>
                <a
                  href={whatsappChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={currentTheme.chatButton}
                >
                  <MessageCircle size={14} /> Chat on WhatsApp
                </a>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: CONTACT FORM */}
          <div className={`lg:col-span-7 ${currentTheme.formCard}`}>
            <div>
              <h3 className={`text-sm sm:text-base font-bold ${currentTheme.infoHeading}`}>
                Send an Enquiry
              </h3>
              <p className="text-[11px] opacity-75 mt-0.5">
                Fill in the details below and we will respond as soon as possible.
              </p>
            </div>

            {/* SUCCESS BANNER */}
            {status.success && (
              <div
                role="alert"
                className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl text-xs flex items-start gap-2.5 animate-in fade-in"
              >
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-emerald-800">
                    Thank you! Your enquiry has been submitted successfully.
                  </p>
                  <p className="text-[11px] text-emerald-700 mt-0.5">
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
                    <span>Send Enquiry</span>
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

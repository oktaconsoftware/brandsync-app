"use client";

import { Phone, Mail, Globe } from "lucide-react";

const FALLBACKS = {
  email: "contact@brandsync.com",
  phone: "+91 9119422727",
  website: "https://brandsync.com",
};

export const FOOTER_STYLES = [
  { id: "classic", name: "Classic" },
  { id: "modern", name: "Modern" },
  { id: "compact", name: "Compact" },
  { id: "premium", name: "Premium" },
  { id: "dark", name: "Dark" },
];

function getBusinessData(business) {
  const businessName = business?.businessName || business?.name || "Your Business";
  const email = business?.emailAddress || FALLBACKS.email;
  const phone = business?.businessPhone || business?.whatsappNumber || FALLBACKS.phone;
  const website = business?.websiteUrl || FALLBACKS.website;
  const logoUrl = business?.logoUrl || "";

  return { businessName, email, phone, website, logoUrl };
}

/* |--------------------------------------------------------------------------
| BRAND IDENTITY (Logo or Elegant Text - No Boxes)
|--------------------------------------------------------------------------
*/
function BrandIdentity({ data, textColor }) {
  if (data.logoUrl) {
    return (
      <img
        src={data.logoUrl}
        alt="Brand Logo"
        crossOrigin="anonymous"
        className="max-h-[55px] max-w-[320px] object-contain object-left"
      />
    );
  }

  return (
    <h2 
      className="text-[30px] font-semibold tracking-wide truncate max-w-[400px] leading-none"
      style={{ color: textColor }}
    >
      {data.businessName}
    </h2>
  );
}

/* |--------------------------------------------------------------------------
| 1. CLASSIC (Strictly Aligned Solid Ribbon)
|--------------------------------------------------------------------------
*/
function ClassicFooter({ data, brandColor }) {
  return (
    <footer
      className="w-full h-full flex items-center text-white"
      style={{ background: brandColor, padding: "0 60px" }}
    >
      {/* Left Column: Fixed Width for Logo */}
      <div className="w-[45%] flex items-center justify-start">
        <BrandIdentity data={data} textColor="#ffffff" />
      </div>
      
      {/* Right Column: Flex End for Contact Info to prevent squishing */}
      <div className="flex-1 flex items-center justify-end">
        <div className="flex items-center gap-[30px] text-[19px] font-medium tracking-wide opacity-95">
          <div className="flex items-center gap-2.5">
            <Phone size={20} strokeWidth={1.5} className="opacity-80 shrink-0" /> 
            <span className="truncate leading-none pt-1">{data.phone}</span>
          </div>
          
          {/* Subtle Vertical Divider */}
          <div className="w-[1px] h-[24px] bg-white/30 shrink-0" />
          
          <div className="flex items-center gap-2.5">
            <Globe size={20} strokeWidth={1.5} className="opacity-80 shrink-0" /> 
            <span className="truncate leading-none pt-1">{data.website}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* |--------------------------------------------------------------------------
| 2. MODERN (Editorial Hollow Chips on White)
|--------------------------------------------------------------------------
*/
function ModernFooter({ data, brandColor }) {
  return (
    <footer
      className="w-full h-full flex items-center justify-between bg-white relative"
      style={{ padding: "0 60px" }}
    >
      <div className="absolute left-0 top-0 bottom-0 w-[6px]" style={{ backgroundColor: brandColor }} />
      
      <div className="w-[45%] flex items-center justify-start">
        <BrandIdentity data={data} textColor={brandColor} />
      </div>
      
      <div className="flex-1 flex items-center justify-end gap-4">
        <div 
          className="flex items-center gap-3 px-6 py-2.5 rounded-full text-[18px] font-medium tracking-wide" 
          style={{ border: `1px solid ${brandColor}40`, color: brandColor }}
        >
          <Phone size={18} strokeWidth={1.5} className="shrink-0" /> 
          <span className="truncate leading-none pt-[2px]">{data.phone}</span>
        </div>
        <div 
          className="flex items-center gap-3 px-6 py-2.5 rounded-full text-[18px] font-medium tracking-wide" 
          style={{ border: `1px solid ${brandColor}40`, color: brandColor }}
        >
          <Globe size={18} strokeWidth={1.5} className="shrink-0" /> 
          <span className="truncate leading-none pt-[2px]">{data.website}</span>
        </div>
      </div>
    </footer>
  );
}

/* |--------------------------------------------------------------------------
| 3. COMPACT (Floating UI Capsule)
|--------------------------------------------------------------------------
*/
function CompactFooter({ data, brandColor }) {
  return (
    <div className="w-full h-full flex items-center justify-center bg-transparent">
      <footer
        className="flex items-center justify-between bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] rounded-full"
        style={{ width: "960px", height: "90px", padding: "0 40px" }}
      >
        <div className="w-[45%] flex items-center justify-start">
          <BrandIdentity data={data} textColor={brandColor} />
        </div>
        
        <div className="flex-1 flex items-center justify-end gap-[35px] text-[18px] font-medium text-slate-700 tracking-wide">
          <div className="flex items-center gap-2.5">
            <Phone size={18} strokeWidth={1.5} style={{ color: brandColor }} className="shrink-0" /> 
            <span className="truncate leading-none pt-[2px]">{data.phone}</span>
          </div>
          <div className="w-[5px] h-[5px] rounded-full bg-slate-200 shrink-0" />
          <div className="flex items-center gap-2.5">
            <Globe size={18} strokeWidth={1.5} style={{ color: brandColor }} className="shrink-0" /> 
            <span className="truncate leading-none pt-[2px]">{data.website}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* |--------------------------------------------------------------------------
| 4. PREMIUM (50/50 Dual-Tone Split)
|--------------------------------------------------------------------------
*/
function PremiumFooter({ data, brandColor }) {
  return (
    <footer className="w-full h-full flex items-center">
      <div 
        className="h-full flex items-center justify-start px-[60px] w-[50%]" 
        style={{ backgroundColor: brandColor }}
      >
        <BrandIdentity data={data} textColor="#ffffff" />
      </div>
      
      <div className="h-full flex items-center justify-end px-[60px] w-[50%] bg-slate-900 text-white">
        <div className="flex flex-col gap-[10px] text-[18px] font-normal tracking-wider opacity-90 text-right w-full">
          <div className="flex items-center justify-end gap-3 w-full">
            <span className="truncate leading-none pt-[2px]">{data.phone}</span> 
            <Phone size={18} strokeWidth={1.5} className="opacity-50 shrink-0" />
          </div>
          <div className="flex items-center justify-end gap-3 w-full">
            <span className="truncate leading-none pt-[2px]">{data.website}</span> 
            <Globe size={18} strokeWidth={1.5} className="opacity-50 shrink-0" />
          </div>
        </div>
      </div>
    </footer>
  );
}

/* |--------------------------------------------------------------------------
| 5. DARK (Minimalist Tech Gradient)
|--------------------------------------------------------------------------
*/
function DarkFooter({ data, brandColor }) {
  return (
    <footer
      className="w-full h-full flex items-center justify-between text-white relative"
      style={{ 
        background: 'linear-gradient(to right, #09090b, #18181b)',
        padding: "0 60px",
        borderTop: `1px solid ${brandColor}60`
      }}
    >
      <div className="w-[45%] flex items-center justify-start relative z-10">
         <BrandIdentity data={data} textColor="#ffffff" />
      </div>

      <div className="flex-1 flex items-center justify-end gap-[40px] text-[18px] font-normal text-slate-300 tracking-wide relative z-10">
         <div className="flex flex-col items-end">
            <span className="text-[11px] uppercase tracking-[0.2em] opacity-40 mb-1 leading-none">Inquiries</span>
            <div className="flex items-center gap-2.5 text-white">
              <span className="truncate leading-none pt-1">{data.phone}</span>
              <Phone size={16} strokeWidth={1.5} style={{ color: brandColor }} className="shrink-0" /> 
            </div>
         </div>
         <div className="w-[1px] h-[40px] bg-slate-800 shrink-0" />
         <div className="flex flex-col items-end">
            <span className="text-[11px] uppercase tracking-[0.2em] opacity-40 mb-1 leading-none">Discover More</span>
            <div className="flex items-center gap-2.5 text-white">
              <span className="truncate leading-none pt-1">{data.website}</span>
              <Globe size={16} strokeWidth={1.5} style={{ color: brandColor }} className="shrink-0" /> 
            </div>
         </div>
      </div>
    </footer>
  );
}

/* |--------------------------------------------------------------------------
| MAIN EXPORT
|--------------------------------------------------------------------------
*/
export default function FooterDesigns({
  style = "classic",
  business,
  brandColor = "#3182ce",
}) {
  const data = getBusinessData(business);

  switch (style) {
    case "modern":
      return <ModernFooter data={data} brandColor={brandColor} />;
    case "compact":
      return <CompactFooter data={data} brandColor={brandColor} />;
    case "premium":
      return <PremiumFooter data={data} brandColor={brandColor} />;
    case "dark":
      return <DarkFooter data={data} brandColor={brandColor} />;
    default:
      return <ClassicFooter data={data} brandColor={brandColor} />;
  }
}
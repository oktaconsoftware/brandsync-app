"use client";

import { Phone, Mail, Globe, MapPin } from "lucide-react";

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
| BRAND IDENTITY (Strictly Logo OR Text - No Boxes/Initials)
|--------------------------------------------------------------------------
*/
function BrandIdentity({ data, textColor }) {
  if (data.logoUrl) {
    return (
      <img
        src={data.logoUrl}
        alt="Brand Logo"
        crossOrigin="anonymous"
        className="max-h-[65px] max-w-[320px] object-contain"
      />
    );
  }

  return (
    <h2 
      className="text-[34px] font-semibold tracking-wide truncate max-w-[450px]"
      style={{ color: textColor }}
    >
      {data.businessName}
    </h2>
  );
}

/* |--------------------------------------------------------------------------
| 1. CLASSIC FOOTER (Solid Color Ribbon - Clean & Minimal)
|--------------------------------------------------------------------------
*/
function ClassicFooter({ data, brandColor }) {
  return (
    <footer
      className="w-full h-full flex items-center justify-between text-white"
      style={{ background: brandColor, padding: "0 60px" }}
    >
      <BrandIdentity data={data} textColor="#ffffff" />
      
      <div className="flex items-center gap-6 text-[22px] font-medium opacity-90">
        <span className="flex items-center gap-2">
          <Phone size={20} strokeWidth={1.5} /> {data.phone}
        </span>
        <span className="w-[5px] h-[5px] rounded-full bg-white/40" />
        <span className="flex items-center gap-2">
          <Globe size={20} strokeWidth={1.5} /> {data.website}
        </span>
      </div>
    </footer>
  );
}

/* |--------------------------------------------------------------------------
| 2. MODERN FOOTER (Canva-Style Chips with White Background)
|--------------------------------------------------------------------------
*/
function ModernFooter({ data, brandColor }) {
  return (
    <footer
      className="w-full h-full flex items-center justify-between bg-white border-t border-slate-100"
      style={{ padding: "0 60px" }}
    >
      <BrandIdentity data={data} textColor={brandColor} />
      
      <div className="flex items-center gap-4">
        {/* Soft Colored Chips for contact info */}
        <div className="flex items-center gap-3 px-6 py-3 rounded-full text-[20px] font-medium" style={{ backgroundColor: `${brandColor}15`, color: brandColor }}>
          <Phone size={20} strokeWidth={1.5} /> {data.phone}
        </div>
        <div className="flex items-center gap-3 px-6 py-3 rounded-full text-[20px] font-medium" style={{ backgroundColor: `${brandColor}15`, color: brandColor }}>
          <Globe size={20} strokeWidth={1.5} /> {data.website}
        </div>
      </div>
    </footer>
  );
}

/* |--------------------------------------------------------------------------
| 3. COMPACT FOOTER (Floating Pill - Transparent Container)
|--------------------------------------------------------------------------
*/
function CompactFooter({ data, brandColor }) {
  return (
    <div className="w-full h-full flex items-end justify-center pb-[30px] bg-transparent">
      <footer
        className="flex items-center justify-between bg-white shadow-[0_12px_35px_rgba(0,0,0,0.12)] rounded-full"
        style={{ 
          width: "1020px", 
          height: "100px", 
          padding: "0 40px",
          border: `1px solid ${brandColor}20`
        }}
      >
        <BrandIdentity data={data} textColor={brandColor} />
        
        <div className="flex items-center gap-[30px] text-[20px] font-medium text-slate-600">
          <span className="flex items-center gap-2">
            <Phone size={20} strokeWidth={1.5} style={{ color: brandColor }} /> {data.phone}
          </span>
          <span className="w-[4px] h-[4px] rounded-full bg-slate-300" />
          <span className="flex items-center gap-2">
            <Globe size={20} strokeWidth={1.5} style={{ color: brandColor }} /> {data.website}
          </span>
        </div>
      </footer>
    </div>
  );
}

/* |--------------------------------------------------------------------------
| 4. PREMIUM FOOTER (Color Block Split Design)
|--------------------------------------------------------------------------
*/
function PremiumFooter({ data, brandColor }) {
  return (
    <footer className="w-full h-full flex items-center shadow-xl">
      {/* Left Accent Block */}
      <div 
        className="h-full flex items-center justify-center px-[50px] min-w-[450px]" 
        style={{ backgroundColor: brandColor }}
      >
        <BrandIdentity data={data} textColor="#ffffff" />
      </div>
      
      {/* Right Dark Block */}
      <div className="flex-1 h-full flex items-center justify-end px-[50px] bg-slate-900 text-white">
        <div className="flex flex-col gap-[8px] text-[20px] font-medium opacity-90 text-right">
          <span className="flex items-center justify-end gap-3">
            {data.phone} <Phone size={20} strokeWidth={1.5} className="opacity-50" />
          </span>
          <span className="flex items-center justify-end gap-3">
            {data.website} <Globe size={20} strokeWidth={1.5} className="opacity-50" />
          </span>
        </div>
      </div>
    </footer>
  );
}

/* |--------------------------------------------------------------------------
| 5. DARK FOOTER (Glowing Tech Aesthetic)
|--------------------------------------------------------------------------
*/
function DarkFooter({ data, brandColor }) {
  return (
    <footer
      className="w-full h-full flex items-center justify-between bg-[#0f172a] text-white relative overflow-hidden"
      style={{ padding: "0 60px" }}
    >
      {/* Subtle background glow effect using the brand color */}
      <div 
        className="absolute left-0 bottom-0 w-[400px] h-[400px] rounded-full blur-[100px] opacity-20 pointer-events-none" 
        style={{ backgroundColor: brandColor }} 
      />
      
      <div className="relative z-10">
         <BrandIdentity data={data} textColor="#ffffff" />
      </div>

      <div className="relative z-10 flex items-center gap-[40px] text-[20px] font-medium text-slate-300">
         <div className="flex flex-col gap-1">
            <span className="text-[14px] tracking-wider opacity-50">Call Us</span>
            <span className="flex items-center gap-2 text-white">
              <Phone size={18} strokeWidth={1.5} style={{ color: brandColor }} /> {data.phone}
            </span>
         </div>
         <div className="w-[1px] h-[45px] bg-slate-700" />
         <div className="flex flex-col gap-1">
            <span className="text-[14px] tracking-wider opacity-50">Visit Website</span>
            <span className="flex items-center gap-2 text-white">
              <Globe size={18} strokeWidth={1.5} style={{ color: brandColor }} /> {data.website}
            </span>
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
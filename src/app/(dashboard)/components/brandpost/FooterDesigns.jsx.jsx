"use client";

import {
  FOOTER_CONFIG,
} from "./footerConfig";

const FALLBACKS = {
  city: "Kolhapur",
  email: "contact@brandsync.com",
  phone: "+91 9119422727",
  website: "https://brandsync.com",
};

export const FOOTER_STYLES = [
  {
    id: "classic",
    name: "Classic",
  },
  {
    id: "modern",
    name: "Modern",
  },
  {
    id: "compact",
    name: "Compact",
  },
  {
    id: "premium",
    name: "Premium",
  },
  {
    id: "dark",
    name: "Dark",
  },
];

function getBusinessData(
  business
) {
  const businessName =
    business?.businessName ||
    business?.name ||
    "Your Business";

  const city =
    business?.city ||
    FALLBACKS.city;

  const email =
    business?.emailAddress ||
    FALLBACKS.email;

  const phone =
    business?.businessPhone ||
    business?.whatsappNumber ||
    FALLBACKS.phone;

  const website =
    business?.websiteUrl ||
    FALLBACKS.website;

  const category =
    business?.category ||
    "Business";

  const logoUrl =
    business?.logoUrl ||
    "";

  const initials =
    businessName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(
        (word) =>
          word[0]
      )
      .join("")
      .toUpperCase();

  return {
    businessName,
    city,
    email,
    phone,
    website,
    category,
    logoUrl,
    initials,
  };
}

function Logo({
  data,
  brandColor,
}) {
  const size =
    FOOTER_CONFIG.logo.size;

  return (
    <div
      className="shrink-0 flex items-center justify-center bg-white"
      style={{
        width:
          size +
          FOOTER_CONFIG.logo.boxPadding *
            2,

        height:
          size +
          FOOTER_CONFIG.logo.boxPadding *
            2,

        padding:
          FOOTER_CONFIG.logo.boxPadding,

        borderRadius:
          FOOTER_CONFIG.logo.radius,
      }}
    >
      {data.logoUrl ? (
        <img
          src={data.logoUrl}
          alt=""
          crossOrigin="anonymous"
          className="w-full h-full object-contain"
        />
      ) : (
        <span
          className="font-black"
          style={{
            fontSize:
              Math.round(
                size * 0.46
              ),

            color:
              brandColor,
          }}
        >
          {data.initials}
        </span>
      )}
    </div>
  );
}

/*
|--------------------------------------------------------------------------
| COMMON LEFT SIDE
|--------------------------------------------------------------------------
*/

function LeftBusiness({
  data,
  brandColor,
  showCategory = false,
}) {
  return (
    <div
      className="flex items-center min-w-0"
      style={{
        gap:
          FOOTER_CONFIG.gap,
      }}
    >
      <Logo
        data={data}
        brandColor={brandColor}
      />

      <div className="min-w-0">
        <div
          className="font-black truncate"
          style={{
            fontSize:
              FOOTER_CONFIG.businessName
                .fontSize,

            fontWeight:
              FOOTER_CONFIG.businessName
                .fontWeight,
          }}
        >
          {data.businessName}
        </div>

        {showCategory && (
          <div
            className="mt-0.5 opacity-90 truncate"
            style={{
              fontSize:
                FOOTER_CONFIG.city
                  .fontSize,
            }}
          >
            {data.category}
          </div>
        )}

        <div
          className="mt-0.5 font-bold truncate"
          style={{
            fontSize:
              FOOTER_CONFIG.city
                .fontSize,

            fontWeight:
              FOOTER_CONFIG.city
                .fontWeight,
          }}
        >
          📍 {data.city}
        </div>
      </div>
    </div>
  );
}

/*
|--------------------------------------------------------------------------
| COMMON RIGHT SIDE
|--------------------------------------------------------------------------
*/

function RightDetails({
  data,
}) {
  return (
    <div
      className="flex flex-col min-w-0"
      style={{
        gap:
          FOOTER_CONFIG.details.gap,

        fontSize:
          FOOTER_CONFIG.details
            .fontSize,

        lineHeight:
          FOOTER_CONFIG.details
            .lineHeight,
      }}
    >
      <div className="truncate">
        ✉️ {data.email}
      </div>

      <div className="font-extrabold truncate">
        📞 {data.phone}
      </div>

      <div className="truncate">
        🌐 {data.website}
      </div>
    </div>
  );
}

/*
|--------------------------------------------------------------------------
| CLASSIC
|--------------------------------------------------------------------------
*/

function ClassicFooter({
  data,
  brandColor,
}) {
  return (
    <footer
      className="w-full h-full flex items-center text-white"
      style={{
        background:
          brandColor,

        paddingLeft:
          FOOTER_CONFIG.paddingX,

        paddingRight:
          FOOTER_CONFIG.paddingX,
      }}
    >
      <div className="w-[52%]">
        <LeftBusiness
          data={data}
          brandColor={brandColor}
        />
      </div>

      <div
        style={{
          width: 1,
          height:
            FOOTER_CONFIG.divider
              .height,

          background:
            "rgba(255,255,255,.3)",

          marginLeft:
            FOOTER_CONFIG.divider
              .margin,

          marginRight:
            FOOTER_CONFIG.divider
              .margin,
        }}
      />

      <div className="flex-1 min-w-0">
        <RightDetails
          data={data}
        />
      </div>
    </footer>
  );
}

/*
|--------------------------------------------------------------------------
| MODERN
|--------------------------------------------------------------------------
*/

function ModernFooter({
  data,
  brandColor,
}) {
  return (
    <footer
      className="w-full h-full flex items-center text-white"
      style={{
        background:
          brandColor,

        paddingLeft:
          FOOTER_CONFIG.paddingX,

        paddingRight:
          FOOTER_CONFIG.paddingX,
      }}
    >
      <div className="w-[50%]">
        <LeftBusiness
          data={data}
          brandColor={brandColor}
        />
      </div>

      <div className="flex-1">
        <div
          className="grid grid-cols-2"
          style={{
            gap:
              FOOTER_CONFIG.details
                .gap,

            fontSize:
              FOOTER_CONFIG.details
                .fontSize,
          }}
        >
          <div className="truncate">
            ✉️ {data.email}
          </div>

          <div className="font-extrabold truncate">
            📞 {data.phone}
          </div>

          <div className="col-span-2 truncate">
            🌐 {data.website}
          </div>
        </div>
      </div>
    </footer>
  );
}

/*
|--------------------------------------------------------------------------
| COMPACT
|--------------------------------------------------------------------------
*/

function CompactFooter({
  data,
  brandColor,
}) {
  return (
    <footer
      className="w-full h-full flex items-center text-white"
      style={{
        background:
          brandColor,

        paddingLeft:
          FOOTER_CONFIG.paddingX,

        paddingRight:
          FOOTER_CONFIG.paddingX,
      }}
    >
      <div className="w-[47%]">
        <LeftBusiness
          data={data}
          brandColor={brandColor}
        />
      </div>

      <div className="flex-1">
        <RightDetails
          data={data}
        />
      </div>
    </footer>
  );
}

/*
|--------------------------------------------------------------------------
| PREMIUM
|--------------------------------------------------------------------------
*/

function PremiumFooter({
  data,
  brandColor,
}) {
  return (
    <footer
      className="w-full h-full flex items-center text-white"
      style={{
        background:
          brandColor,

        paddingLeft:
          FOOTER_CONFIG.paddingX,

        paddingRight:
          FOOTER_CONFIG.paddingX,
      }}
    >
      <div className="w-[54%]">
        <LeftBusiness
          data={data}
          brandColor={brandColor}
          showCategory
        />
      </div>

      <div className="flex-1">
        <RightDetails
          data={data}
        />
      </div>
    </footer>
  );
}

/*
|--------------------------------------------------------------------------
| DARK
|--------------------------------------------------------------------------
*/

function DarkFooter({
  data,
}) {
  return (
    <footer
      className="w-full h-full flex items-center bg-slate-950 text-white"
      style={{
        paddingLeft:
          FOOTER_CONFIG.paddingX,

        paddingRight:
          FOOTER_CONFIG.paddingX,
      }}
    >
      <div className="w-[52%]">
        <LeftBusiness
          data={data}
          brandColor="#0f172a"
        />
      </div>

      <div
        style={{
          width: 1,
          height:
            FOOTER_CONFIG.divider
              .height,

          background:
            "rgba(255,255,255,.15)",

          marginLeft:
            FOOTER_CONFIG.divider
              .margin,

          marginRight:
            FOOTER_CONFIG.divider
              .margin,
        }}
      />

      <div className="flex-1">
        <RightDetails
          data={data}
        />
      </div>
    </footer>
  );
}

/*
|--------------------------------------------------------------------------
| MAIN
|--------------------------------------------------------------------------
*/

export default function FooterDesigns({
  style = "classic",
  business,
  brandColor = "#3182ce",
}) {
  const data =
    getBusinessData(
      business
    );

  switch (style) {
    case "modern":
      return (
        <ModernFooter
          data={data}
          brandColor={brandColor}
        />
      );

    case "compact":
      return (
        <CompactFooter
          data={data}
          brandColor={brandColor}
        />
      );

    case "premium":
      return (
        <PremiumFooter
          data={data}
          brandColor={brandColor}
        />
      );

    case "dark":
      return (
        <DarkFooter
          data={data}
        />
      );

    default:
      return (
        <ClassicFooter
          data={data}
          brandColor={brandColor}
        />
      );
  }
}
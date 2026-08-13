// import "./globals.css";


// // 1. Export the viewport configuration to lock down zooming
// export const viewport = {
//   width: "device-width",
//   initialScale: 1,
//   maximumScale: 1,
//   userScalable: false,
// };
// export const metadata = {
//   title: "BrandSync | Brand Growth, Simplified An Oktacon Product",
//   description: "Automate your reputation and shield your brand.",
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <body
//         className={`font-sans antialiased`}
//       >
//         {children}
//       </body>
//     </html>
//   );
// }
import "./globals.css";
import Script from "next/script";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata = {
  metadataBase: new URL("https://brandsync.oktacon.com"),

  title: {
    default: "BrandSync | AI Brand Growth & Marketing Automation Platform",
    template: "%s | BrandSync",
  },

  description:
    "BrandSync is an AI-powered brand growth and marketing automation platform that helps businesses manage Google reviews, digital business cards, WhatsApp CRM, customer engagement, AI marketing, and branded content from one platform.",

  applicationName: "BrandSync",

  keywords: [
    "BrandSync",
    "BrandSync AI",
    "BrandSync app",
    "AI brand growth platform",
    "AI marketing automation",
    "Google review management",
    "Google reviews automation",
    "AI review management",
    "reputation management software",
    "WhatsApp CRM",
    "WhatsApp marketing automation",
    "digital business card",
    "AI marketing manager",
    "AI brand studio",
    "customer engagement platform",
    "local business marketing automation",
  ],

  authors: [
    {
      name: "Oktacon Softwares",
      url: "https://oktacon.com",
    },
  ],

  creator: "Oktacon Softwares",
  publisher: "Oktacon Softwares",

  category: "Business Software",

  alternates: {
    canonical: "https://brandsync.oktacon.com/",
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,

    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://brandsync.oktacon.com/",
    siteName: "BrandSync",

    title: "BrandSync | AI Brand Growth & Marketing Automation Platform",

    description:
      "Grow your brand with AI-powered Google review management, digital business cards, WhatsApp CRM, marketing automation, and AI-generated content.",

    images: [
      {
        url: "https://brandsync.oktacon.com/og-image.jpg",
        width: 1572,
        height: 1001,
        alt: "BrandSync - AI Brand Growth & Marketing Automation Platform",
        type: "image/jpeg",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "BrandSync | AI Brand Growth & Marketing Automation Platform",

    description:
      "One AI-powered platform for Google reviews, WhatsApp CRM, digital business cards, marketing automation, and brand content.",

    images: ["https://brandsync.oktacon.com/og-image.jpg"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  manifest: "/manifest.json",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta
          name="theme-color"
          content="#050B16"
        />

        <meta
          name="format-detection"
          content="telephone=no"
        />

        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />

        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>

      <body className="font-sans antialiased">
        {children}

        <Script
          id="brandsync-structured-data"
          type="application/ld+json"
          strategy="afterInteractive"
        >
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",

            name: "BrandSync",

            alternateName: [
              "BrandSync AI",
              "BrandSync App",
            ],

            applicationCategory: "BusinessApplication",
            applicationSubCategory: "Marketing Automation",
            operatingSystem: "Web",

            url: "https://brandsync.oktacon.com/",

            image:
              "https://brandsync.oktacon.com/og-image.jpg",

            description:
              "BrandSync is an AI-powered brand growth and marketing automation platform for reputation management, Google review management, customer engagement, WhatsApp CRM, digital business cards, AI marketing, and branded content.",

            brand: {
              "@type": "Brand",
              name: "BrandSync",
              logo:
                "https://brandsync.oktacon.com/og-image.jpg",
            },

            creator: {
              "@type": "Organization",
              name: "Oktacon Softwares",
              url: "https://oktacon.com/",
            },

            publisher: {
              "@type": "Organization",
              name: "Oktacon Softwares",
              url: "https://oktacon.com/",
            },

            featureList: [
              "AI-powered Google Review Management",
              "QR and NFC Review Gateway",
              "AI Review Writer",
              "AI Review Reply Generator",
              "Multi-location Reputation Analytics",
              "AI Digital Business Card",
              "WhatsApp CRM",
              "WhatsApp Customer Automation",
              "AI Marketing Manager",
              "AI Brand Studio",
              "AI Copywriting",
              "AI Campaign Generator",
            ],
          })}
        </Script>
      </body>
    </html>
  );
}
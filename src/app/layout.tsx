import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import SplashScreen from "@/components/SplashScreen";
import LayoutWrapper from "@/components/LayoutWrapper";
import { PostHogProvider } from "@/components/PostHogProvider";

export const viewport: Viewport = {
  themeColor: "#16A34A",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://microgreens.farmhour.in"),
  title: {
    default: "FarmHour Microgreens | Fresh Superfoods Delivered in Nellore & Kavali",
    template: "%s | FarmHour Microgreens",
  },
  description: "Freshly harvested live microgreens delivered to your home within 2-4 hours of harvest in Nellore & Kavali. 100% pesticide-free, soil-free indoor hydroponics. Order Broccoli, Sunflower & Radish microgreens online!",
  keywords: [
    "Microgreens Nellore",
    "Microgreens Kavali",
    "Buy Microgreens Nellore",
    "Fresh Microgreens Nellore",
    "Broccoli Microgreens Nellore",
    "Radish Microgreens Nellore",
    "Sunflower Microgreens Nellore",
    "Healthy food delivery Nellore",
    "Organic superfoods Nellore",
    "Hydroponic microgreens Nellore",
    "FarmHour Microgreens"
  ],
  authors: [{ name: "FarmHour", url: "https://microgreens.farmhour.in" }],
  creator: "FarmHour",
  publisher: "FarmHour Microgreens",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "FarmHour Microgreens | Fresh Hydroponic Superfoods",
    description: "Freshly harvested microgreens delivered to your doorstep within hours in Nellore & Kavali. 100% pesticide-free, soil-free indoor vertical farming.",
    url: "https://microgreens.farmhour.in",
    siteName: "FarmHour Microgreens",
    images: [
      {
        url: "https://microgreens.farmhour.in/logo.png",
        width: 1200,
        height: 630,
        alt: "FarmHour Microgreens Fresh Hydroponic Produce",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FarmHour Microgreens | Fresh D2C Superfoods",
    description: "Harvested to home in 2 hours. Order fresh broccoli, radish & sunflower microgreens in Nellore & Kavali.",
    images: ["https://microgreens.farmhour.in/logo.png"],
    creator: "@farmhour",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://microgreens.farmhour.in",
  },
  verification: {
    google: "QUxuTZnQ6o2ghi6Bb0uCZSjQ4l6ln3NUqZfeA-zMDzk",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://microgreens.farmhour.in/#organization",
        "name": "FarmHour Microgreens",
        "url": "https://microgreens.farmhour.in",
        "logo": "https://microgreens.farmhour.in/logo.png",
        "sameAs": [
          "https://www.facebook.com/farmhour",
          "https://www.instagram.com/farmhour"
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+918688440114",
          "contactType": "customer service",
          "areaServed": ["IN-AP"],
          "availableLanguage": ["English", "Telugu"]
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://microgreens.farmhour.in/#website",
        "url": "https://microgreens.farmhour.in",
        "name": "FarmHour Microgreens",
        "publisher": {
          "@id": "https://microgreens.farmhour.in/#organization"
        },
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://microgreens.farmhour.in/shop?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://microgreens.farmhour.in/#localbusiness",
        "name": "FarmHour Microgreens",
        "image": "https://microgreens.farmhour.in/logo.png",
        "url": "https://microgreens.farmhour.in",
        "telephone": "+918688440114",
        "priceRange": "₹129 - ₹999",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Mini Bypass Road, GNT Road",
          "addressLocality": "Nellore, Kavali",
          "addressRegion": "Andhra Pradesh",
          "postalCode": "524003, 524201",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 14.4426,
          "longitude": 79.9865
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "06:00",
          "closes": "20:00"
        }
      }
    ]
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="google-site-verification" content="QUxuTZnQ6o2ghi6Bb0uCZSjQ4l6ln3NUqZfeA-zMDzk" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
        />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Content File" />
      </head>
      <body className="antialiased min-h-screen flex flex-col justify-between bg-brand-bg text-brand-textDark">
        <PostHogProvider>
          <CartProvider>
            <SplashScreen />
            <LayoutWrapper>{children}</LayoutWrapper>
          </CartProvider>
        </PostHogProvider>
      </body>
    </html>
  );
}

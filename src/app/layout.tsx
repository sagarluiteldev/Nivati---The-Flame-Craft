import type { Metadata, Viewport } from "next";
import { Inter, Libre_Caslon_Text, Lora } from "next/font/google";
import dynamic from "next/dynamic";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

const CartDrawer = dynamic(() => import("@/components/CartDrawer"));
const SmoothScroller = dynamic(() => import("@/components/SmoothScroller"));
const CookieConsent = dynamic(() => import("@/components/CookieConsent"));

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  preload: true,
  fallback: ["system-ui", "-apple-system", "sans-serif"],
});

const caslon = Libre_Caslon_Text({
  variable: "--font-caslon",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  preload: true,
  fallback: ["Georgia", "Cambria", "serif"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#2a3e2c",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://nivaticandles.com"),
  title: {
    default: "Nivati, The Flame Craft | Hand Poured Scented Candles & Kits",
    template: "%s | Nivati, The Flame Craft",
  },
  description:
    "Discover Nivati's artisanal hand poured soy and gel wax scented candles, concrete jar collections, mindful fragrance blends, and beginner friendly candle making DIY kits.",
  keywords: [
    "Nivati",
    "Nivati candles",
    "hand poured candles Nepal",
    "scented candles Pokhara",
    "soy wax candles",
    "candle making kit Nepal",
    "artisan candles",
    "luxury scented candles",
    "flame craft",
    "handmade soy candles",
  ],
  authors: [{ name: "Nivati, The Flame Craft", url: "https://nivaticandles.com" }],
  creator: "Nivati",
  publisher: "Nivati",
  applicationName: "Nivati",
  alternates: {
    canonical: "https://nivaticandles.com",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nivaticandles.com",
    siteName: "Nivati, The Flame Craft",
    title: "Nivati | Handcrafted Scented Candles & Crafting Kits",
    description:
      "Hand poured artisan candles made from natural soy and gel wax. Explore signature scents, concrete jars, and DIY candle making kits.",
    images: [
      {
        url: "/images/shop-banner.jpg",
        width: 2048,
        height: 876,
        alt: "Nivati Hand Poured Scented Candles",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nivati, The Flame Craft",
    description:
      "Artisanal hand poured soy scented candles and mindful candle crafting kits in Nepal.",
    images: ["/images/shop-banner.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "none",
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "none",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "any" },
      { url: "/favicon-48x48.png?v=2", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png?v=2", sizes: "96x96", type: "image/png" },
      { url: "/favicon-192x192.png?v=2", sizes: "192x192", type: "image/png" },
      { url: "/icon.png?v=2", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: [
      { url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://nivaticandles.com/#organization",
      name: "Nivati, The Flame Craft",
      url: "https://nivaticandles.com",
      logo: {
        "@type": "ImageObject",
        url: "https://nivaticandles.com/images/logo.png?v=2",
      },
      description:
        "Artisanal candle studio creating hand poured natural soy and gel wax candles, customized scents, and DIY candle making kits.",
      telephone: "+9779842003249",
      email: "nivaticandles@gmail.com",
      sameAs: [
        "https://www.instagram.com/nivati01?avpt=MWRremlkeWU2dndwcg==",
        "https://www.facebook.com/share/1AAvZH3UtR/?mibextid=wwXIfr",
        "https://www.tiktok.com/@nivati01?_r=1&_t=ZS-9C4JfO5LXoD",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Pokhara",
        addressCountry: "NP",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://nivaticandles.com/#website",
      url: "https://nivaticandles.com",
      name: "Nivati, The Flame Craft",
      publisher: {
        "@id": "https://nivaticandles.com/#organization",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${caslon.variable} ${lora.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning className="antialiased">
        <AppProvider>
          <SmoothScroller />
          {children}
          <CartDrawer />
          <CookieConsent />
        </AppProvider>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import "@ant-design/v5-patch-for-react-19";
import localFont from "next/font/local";
import "./globals.css";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { Toaster } from "sonner";
import { ConfigProvider } from "antd";
import { mainTheme } from "@/theme";
import Navbar from "@/components/shared/Navbar";
import CustomCursor from "@/components/ui/Animation/CustomCursor";
import JsonLd from "@/components/seo/JsonLd";
import { siteConfig, absoluteUrl } from "@/config/site";

const graphik = localFont({
  src: "../../public/font/graphik.otf",
  variable: "--font-graphik-sans",
  display: "swap",
});

const cagliari = localFont({
  src: "../../public/font/cagliari.otf",
  variable: "--font-cagliari-serif",
  display: "swap",
});

const defaultTitle = `${siteConfig.name} — ${siteConfig.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: defaultTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: defaultTitle,
    description: siteConfig.description,
    // og:image / twitter:image are supplied automatically by the
    // app/opengraph-image.png file convention.
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.description,
    creator: siteConfig.twitter,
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
  manifest: "/manifest.webmanifest",
  category: "beauty",
};

export const viewport: Viewport = {
  themeColor: siteConfig.themeColor,
  width: "device-width",
  initialScale: 1,
};

// Site-wide structured data: who we are + site search box in Google.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  logo: absoluteUrl("/assets/logo/logo.png"),
  description: siteConfig.description,
  email: siteConfig.contactEmail,
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  url: siteConfig.url,
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${siteConfig.url}/explore?search={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body
        className={`${graphik.variable} ${cagliari.variable} antialiased`}
        suppressHydrationWarning
      >
        <JsonLd data={[organizationJsonLd, websiteJsonLd]} />
        <Toaster position="top-center" richColors />
        <AntdRegistry>
          <CustomCursor />

          {/* <PageTransition> */}
          {/* <SmoothScroll> */}

          <ConfigProvider theme={mainTheme}>
            <div className="fixed top-0 w-full z-100!">
              <Navbar />
            </div>
            {children}
          </ConfigProvider>

          {/* </SmoothScroll> */}
          {/* </PageTransition> */}
        </AntdRegistry>
      </body>
    </html>
  );
}

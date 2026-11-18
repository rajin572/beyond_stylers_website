import type { Metadata, Viewport } from "next";
import "@ant-design/v5-patch-for-react-19";
import localFont from "next/font/local";
import "./globals.css";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { Toaster } from "sonner";
import { ConfigProvider } from "antd";
import { mainTheme } from "@/theme";
import Navbar from "@/components/shared/Navbar";
// import CustomCursor from "@/components/ui/Animation/CustomCursor";
import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { publicRobots, siteJsonLd } from "@/lib/seo";
import { getServerUrl } from "@/helpers/config/envConfig";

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
  // No root canonical on purpose: it would be inherited by every page that doesn't set
  // its own and point them all at the home page. Each page sets it via buildMetadata.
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
  // Indexable only when NEXT_PUBLIC_ALLOW_INDEXING=true (the live site).
  robots: publicRobots(),
  manifest: "/manifest.webmanifest",
  category: "beauty",
};

export const viewport: Viewport = {
  themeColor: siteConfig.themeColor,
  width: "device-width",
  initialScale: 1,
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const serverUrl = getServerUrl();

  return (
    <html lang="en-GB" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Open the connection to the image/API origin early — all stylist and
            portfolio images are served from here. */}
        {serverUrl && (
          <>
            <link rel="preconnect" href={serverUrl} crossOrigin="anonymous" />
            <link rel="dns-prefetch" href={serverUrl} />
          </>
        )}
      </head>
      <body
        className={`${graphik.variable} ${cagliari.variable} antialiased`}
        suppressHydrationWarning
      >
        <JsonLd data={siteJsonLd()} />
        <Toaster position="top-center" richColors />
        <AntdRegistry>
          {/* <CustomCursor /> */}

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

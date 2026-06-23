import "@ant-design/v5-patch-for-react-19";
import localFont from "next/font/local";
import "./globals.css";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { Toaster } from "sonner";
import { ConfigProvider } from "antd";
import { mainTheme } from "@/theme";
import Navbar from "@/components/shared/Navbar";
import CustomCursor from "@/components/ui/Animation/CustomCursor";
import Providers from "@/providers/Providers";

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

export const metadata = {
  title: "Beyond",
  template: "%s - Beyond",
  description:
    "Find skilled photographers and videographers, check their portfolios, and book your next shoot easily",
  keywords: ["Beyond"],
  openGraph: {
    title: "Beyond",
    description:
      "Find skilled photographers and videographers, check their portfolios, and book your next shoot easily",
    images: [
      {
        url: "./opengraph-image.png",
        width: 1920,
        height: 1080,
      },
    ],
    url: "",
    type: "website",
    siteName: "Beyond",
  },

  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },

  twitter: {
    card: "summary_large_image",
    title: "Beyond",
    description:
      "Find skilled photographers and videographers, check their portfolios, and book your next shoot easily.",
    images: ["./opengraph-image.png"],
    creator: "@Beyond",
  },

  robots: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },

  metadataBase: new URL("https://framer-motion-basic572.vercel.app/"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body
        className={`${graphik.variable} ${cagliari.variable} antialiased`}
        suppressHydrationWarning
      >
        <Toaster position="top-center" richColors />
        <AntdRegistry>
          <CustomCursor />

          {/* <PageTransition> */}
          {/* <SmoothScroll> */}

          <ConfigProvider theme={mainTheme}>
            <div className="fixed top-0 w-full z-[100]!">
              <Navbar />
            </div>
            <Providers>{children}</Providers>
          </ConfigProvider>

          {/* </SmoothScroll> */}
          {/* </PageTransition> */}
        </AntdRegistry>
      </body>
    </html>
  );
}

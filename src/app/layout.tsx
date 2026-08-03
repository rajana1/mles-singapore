import type { Metadata } from "next";
import { Literata, Manrope } from "next/font/google";
import { Toaster } from "sonner";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MobileRegisterBar } from "@/components/layout/mobile-register-bar";
import { AiAssistant } from "@/components/ai/ai-assistant";
import { CookieNotice } from "@/components/layout/cookie-notice";
import { Providers } from "@/components/providers";
import { siteConfig } from "@/config/site";
import "./globals.css";

const display = Literata({
  subsets: ["latin"],
  variable: "--font-display",
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.shortName} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  icons: {
    icon: "/brand/mles-logo.png",
    apple: "/brand/mles-logo.png",
  },
  openGraph: {
    title: siteConfig.shortName,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.fullName,
    locale: "en_SG",
    type: "website",
    images: [{ url: "/brand/mles-logo.png", width: 512, height: 512, alt: siteConfig.fullName }],
  },
  twitter: {
    card: "summary",
    title: siteConfig.shortName,
    description: siteConfig.description,
    images: ["/brand/mles-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} antialiased`}>
        <Providers>
          <AnnouncementBar />
          <SiteHeader />
          <main className="min-h-[70vh] pb-20 md:pb-0">{children}</main>
          <SiteFooter />
          <MobileRegisterBar />
          <AiAssistant />
          <CookieNotice />
          <Toaster richColors position="top-right" />
        </Providers>
      </body>
    </html>
  );
}

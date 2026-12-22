import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/Header";
import { SEO_COPY } from "@/lib/content";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: SEO_COPY.title,
  description: SEO_COPY.description,
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: SEO_COPY.title,
    description: SEO_COPY.description,
    type: "website",
    locale: "en_US",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: SEO_COPY.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_COPY.title,
    description: SEO_COPY.description,
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-surface text-ink antialiased`}>
        <Header />
        {children}
      </body>
    </html>
  );
}

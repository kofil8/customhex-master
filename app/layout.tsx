import type { Metadata, Viewport } from "next";
import { DM_Sans, SUSE } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const suse = SUSE({
  subsets: ["latin"],
  variable: "--font-suse",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "CustomHex - Custom Software Agency Template",
    template: "%s | CustomHex",
  },
  description:
    "Elevate your digital agency with CustomHex, a bold Webflow template that blends sleek design, smooth interactions, and effortless customization.",
  metadataBase: new URL("https://customhex.com"),
  openGraph: {
    title: "CustomHex - Custom Software Agency Template",
    description:
      "Elevate your digital agency with CustomHex, a bold Webflow template that blends sleek design, smooth interactions, and effortless customization.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${suse.variable}`}>
      <body className="min-h-screen bg-white">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
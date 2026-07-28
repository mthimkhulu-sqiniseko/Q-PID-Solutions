import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { SmoothScroll } from "@/components/animations/smooth-scroll";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://qpid.co.za"),
  title: { default: "QPID Solutions | Technology engineering", template: "%s | QPID Solutions" },
  description: "Secure, intelligent and scalable digital infrastructure for ambitious businesses in South Africa.",
  keywords: ["ICT infrastructure", "networking", "cloud computing", "cybersecurity", "software development", "South Africa"],
  openGraph: { type: "website", locale: "en_ZA", siteName: "QPID Solutions", title: "QPID Solutions", description: "Engineering infrastructure for what is next." },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-ZA" className={GeistSans.variable}><body><SmoothScroll>{children}</SmoothScroll></body></html>;
}

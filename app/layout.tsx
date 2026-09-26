import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { SmoothScroll } from "@/components/animations/smooth-scroll";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://qpidsolutions.co.za"),
  title: { default: "QPID Solutions | ICT infrastructure and connectivity", template: "%s | QPID Solutions" },
  description: "Turn connectivity, infrastructure and IT support into a business advantage with practical, scalable ICT solutions from QPID Solutions.",
  keywords: ["ICT infrastructure", "internet connectivity", "LTE", "fibre planning", "wireless networking", "VoIP", "cybersecurity", "IT support", "South Africa"],
  openGraph: { type: "website", locale: "en_ZA", siteName: "QPID Solutions", title: "QPID Solutions", description: "Practical ICT solutions that keep South African businesses and communities moving forward." },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-ZA" className={GeistSans.variable}><body><a className="skip-link" href="#main-content">Skip to main content</a><SmoothScroll>{children}</SmoothScroll></body></html>;
}

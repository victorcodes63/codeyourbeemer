import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import WhatsAppButton from "@/components/WhatsAppButton";
import StructuredDataScript from "@/components/StructuredDataScript";

export const metadata: Metadata = {
  title: "CodeYourBeemer | Premium Automotive Performance",
  description:
    "Performance. Precision. Power. ECU/TCU tuning, diagnostics, coding, and premium parts for BMW, Audi, Mercedes, and VW.",
  keywords: [
    "BMW tuning",
    "Audi performance",
    "Mercedes coding",
    "VW ECU tuning",
    "automotive performance",
    "German car tuning",
    "ECU tuning",
    "TCU tuning",
    "performance parts",
    "car diagnostics",
  ],
  authors: [{ name: "CodeYourBeemer" }],
  creator: "CodeYourBeemer",
  publisher: "CodeYourBeemer",
  icons: {
    icon: "/logos/cyb_logo.png",
    apple: "/logos/cyb_logo.png",
  },
  metadataBase: new URL('https://codeyourbeemer.com'), // Update with your actual domain
  openGraph: {
    title: "CodeYourBeemer | Premium Automotive Performance",
    description:
      "Performance. Precision. Power. ECU/TCU tuning, diagnostics, coding, and premium parts for BMW, Audi, Mercedes, and VW.",
    type: "website",
    locale: "en_US",
    siteName: "CodeYourBeemer",
    images: [
      {
        url: "/logos/cyb_logo.png",
        width: 1200,
        height: 630,
        alt: "CodeYourBeemer Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CodeYourBeemer | Premium Automotive Performance",
    description:
      "Performance. Precision. Power. ECU/TCU tuning, diagnostics, coding, and premium parts for BMW, Audi, Mercedes, and VW.",
    images: ["/logos/cyb_logo.png"],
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
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-carbon-black text-pearl-white overflow-x-hidden font-sans">
        <StructuredDataScript />
        <ScrollProgress />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}


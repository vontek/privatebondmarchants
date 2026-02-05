import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "PrivateBondMarchants | Institutional US Banking",
    template: "%s | PrivateBondMarchants"
  },
  description: "Access the US financial system with domestic FedWire, next-day ACH, and automated tax withholding. Built for institutional scale.",
  keywords: ["US Banking", "Institutional Treasury", "FedWire", "ACH Payments", "Tax Compliance", "Business Banking"],
  authors: [{ name: "PrivateBondMarchants" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://privatebondmarchants.com",
    siteName: "PrivateBondMarchants",
    title: "PrivateBondMarchants | Institutional US Banking",
    description: "The new standard for American Business Capital.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "PrivateBondMarchants"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "PrivateBondMarchants | Institutional US Banking",
    description: "Access US native rails with institutional grade security.",
    images: ["/og-image.png"]
  },
  metadataBase: new URL("https://privatebondmarchants.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "PrivateBondMarchants",
    "url": "https://privatebondmarchants.com",
    "logo": "https://privatebondmarchants.com/logo.png",
    "description": "Institutional US banking and treasury for global businesses.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "1210 Broadway",
      "addressLocality": "New York",
      "addressRegion": "NY",
      "postalCode": "10001",
      "addressCountry": "US"
    }
  };

  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.className} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

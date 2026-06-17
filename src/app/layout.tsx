import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";
import { SITE_URL, NAP } from "@/data/site";

// Display / headline face.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bricolage",
  weight: ["400", "500", "600", "700", "800"],
});

// Body face.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mobile Doctor & House Calls in San Antonio | Us To You Mobile Health",
    template: "%s | Us To You Mobile Health",
  },
  description:
    "Board-certified, in-home medical care in San Antonio, TX. Same-day sick visits, IV therapy, medical weight loss (GLP-1), sclerotherapy, physicals, and pediatric & family care — evenings until 10 PM.",
  applicationName: NAP.name,
  authors: [{ name: "The RGV Performance Marketing Team" }],
  creator: "The RGV Performance Marketing Team",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: NAP.name,
    title: "Mobile Doctor & House Calls in San Antonio | Us To You Mobile Health",
    description:
      "Board-certified in-home care for San Antonio — same-day sick visits, IV therapy, medical weight loss, and more, brought to your door.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Us To You Mobile Health — San Antonio House Calls",
    description:
      "Board-certified in-home medical care in San Antonio, TX. Same-day sick visits, IV therapy, weight loss, and more.",
  },
  robots: { index: true, follow: true },
  category: "Health",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0e7c86",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}

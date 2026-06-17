import type { Metadata } from "next";
import { Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL, NAP } from "@/lib/site";
import { PageTransition } from "@/components/PageTransition";

// Primary grotesque — variable font covers weights 300 / 400 / 500.
const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-hanken",
});

// Mono companion — clinical/product codes and annotations only.
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Us To You Mobile Health | Bilingual In-Home Medical Care in San Antonio",
    template: "%s | Us To You Mobile Health",
  },
  description:
    "Bilingual in-home medical care in San Antonio, TX. House calls and primary care, medical weight loss, IV therapy, B12, peptides, sclerotherapy, and pediatrics — from a board-certified nurse practitioner (FNP-BC).",
  applicationName: NAP.name,
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
      // {{TODO: add a dedicated Spanish route (e.g. /es) in a later pass}}
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: NAP.name,
    title:
      "Us To You Mobile Health | Bilingual In-Home Medical Care in San Antonio",
    description:
      "Concierge in-home medical care for San Antonio — primary care house calls, weight loss, IV therapy, and more, in English and Spanish.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Us To You Mobile Health",
    description:
      "Bilingual in-home medical care in San Antonio, TX from a board-certified nurse practitioner (FNP-BC).",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${hanken.variable} ${plexMono.variable} h-full`}
    >
      <body className="min-h-full">
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}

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

// CONFIGURAȚIE SEO UNIFICATĂ ȘI COMPLETĂ
export const metadata: Metadata = {
  title: "ENGINEER.IO | ELITE FULL-STACK ARCHITECTURE",
  description:
    "SCALABLE HARDCODE SOLUTIONS AND TECHNICAL SEO DOMINANCE FOR US ENTERPRISES.",
  keywords: [
    "LARAVEL",
    "NEXTJS",
    "TECHNICAL SEO",
    "ENTERPRISE ARCHITECTURE",
    "PHP HARDCODE",
  ],
  authors: [{ name: "ENGINEER.IO" }],
  viewport: "width=device-width, initial-scale=1",
  icons: {
    icon: "/favicon.ico", // ASIGURĂ-TE CĂ AI UN FAVICON ÎN PUBLIC
  },
  openGraph: {
    title: "ENGINEER.IO | SCALABLE AUTHORITY",
    description:
      "BUILDING THE DIGITAL INFRASTRUCTURE THAT CONVERTS VISION INTO PROFIT.",
    url: "https://engineer.io",
    siteName: "ENGINEER.IO",
    images: [
      {
        url: "/OG-IMAGE.PNG", // IMAGINEA CARE APARE PE LINKEDIN/WHATSAPP
        width: 1200,
        height: 630,
        alt: "ENGINEER.IO ARCHITECTURE",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ENGINEER.IO | ELITE ARCHITECTURE",
    description: "HARDCODE ENGINEERING & SEO DOMINANCE.",
    images: ["/OG-IMAGE.PNG"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#020617]`}
      >
        {children}
      </body>
    </html>
  );
}

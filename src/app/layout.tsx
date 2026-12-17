import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { profileData } from "@/data/profile";

export const metadata: Metadata = {
  metadataBase: new URL("https://amangraphics.design"),
  title: {
    default: `${profileData.brandName} | ${profileData.title}`,
    template: `%s | ${profileData.brandName}`,
  },
  description: `${profileData.tagline} Professional portfolio of ${profileData.name}, Senior Graphic Designer specializing in brand identity, logo design, packaging, editorial print, and high-impact visual campaigns.`,
  keywords: [
    "Graphic Designer",
    "Brand Identity Design",
    "Logo Design",
    "Packaging Design",
    "Poster Design",
    "Editorial Design",
    "Ethiopian Graphic Designer",
    "Addis Ababa Designer",
    "Print Design",
    "Aman Graphics",
    "Amanuel Getu",
  ],
  authors: [{ name: profileData.name, url: "https://amangraphics.design" }],
  creator: profileData.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://amangraphics.design",
    title: `${profileData.brandName} | ${profileData.title}`,
    description: profileData.bio,
    siteName: profileData.brandName,
    images: [
      {
        url: "/AG-final-portfolio-1/page-01.jpg",
        width: 1200,
        height: 630,
        alt: `${profileData.brandName} Portfolio Showcase`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profileData.brandName} | ${profileData.title}`,
    description: profileData.bio,
    images: ["/AG-final-portfolio-1/page-01.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#111111",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#F8F8F4] text-primary antialiased selection:bg-accent selection:text-white font-sans">
        <Navbar />
        <main className="flex-1 pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

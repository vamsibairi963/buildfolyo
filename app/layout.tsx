import { ClerkProvider } from '@clerk/nextjs';
import type { Metadata } from "next";
import "./globals.css";
// The provider we just created!
import { CSPostHogProvider } from "@/components/PostHogProvider";

export const metadata: Metadata = {
  title: "BuildFolyo | Premium Developer Portfolios in Seconds",
  description: "Turn your GitHub into a high-end, professional developer portfolio in seconds. Get hired faster with BuildFolyo.",
  keywords: ["developer portfolio", "github resume", "software engineer portfolio builder", "nextjs portfolio", "BuildFolyo"],
  authors: [{ name: "Vamsi Bairi" }],
  creator: "Bairi Labs",
  
  // Open Graph (For WhatsApp, LinkedIn, Discord, etc.)
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://buildfolyo.in",
    title: "BuildFolyo | Premium Developer Portfolios in Seconds",
    description: "Turn your GitHub into a high-end, professional developer portfolio in seconds.",
    siteName: "BuildFolyo",
    images: [
      {
        url: "https://buildfolyo.in/og-image.png", // This is the banner image!
        width: 1200,
        height: 630,
        alt: "BuildFolyo Dashboard Preview",
      },
    ],
  },

  // Twitter / X Cards
  twitter: {
    card: "summary_large_image",
    title: "BuildFolyo | Premium Developer Portfolios",
    description: "Turn your GitHub into a high-end developer portfolio in seconds.",
    images: ["https://buildfolyo.in/og-image.png"], 
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // ClerkProvider handles Auth
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body className="bg-black text-white antialiased">
          {/* 👇 FIX: CSPostHogProvider now wraps your entire app's content 👇 */}
          <CSPostHogProvider>
                {children}
          </CSPostHogProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
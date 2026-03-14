import { ClerkProvider } from '@clerk/nextjs';
import type { Metadata } from "next";
import "./globals.css";
// The provider we just created!
import { CSPostHogProvider } from "@/components/PostHogProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://buildfolyo.in"),
  title: {
    default: "BuildFolyo | Premium Developer Portfolios in Seconds",
    template: "%s | BuildFolyo",
  },
  description: "Turn your GitHub into a high-end, professional developer portfolio in seconds. Get hired faster with BuildFolyo.",
  keywords: ["developer portfolio", "github resume", "software engineer portfolio builder", "nextjs portfolio", "BuildFolyo", "developer portfolio template"],
  creator: "Bairi Labs",
  
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://buildfolyo.in",
    title: "BuildFolyo | Premium Developer Portfolios in Seconds",
    description: "Turn your GitHub into a high-end, professional developer portfolio in seconds.",
    siteName: "BuildFolyo",
    images: [
      {
        url: "/api/og",
        width: 1200,
        height: 630,
        alt: "BuildFolyo Dashboard Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BuildFolyo | Premium Developer Portfolios",
    description: "Turn your GitHub into a high-end developer portfolio in seconds.",
    images: ["/api/og"],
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
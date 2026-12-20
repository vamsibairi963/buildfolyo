import { ClerkProvider } from '@clerk/nextjs';
import type { Metadata } from "next";
import "./globals.css";
// The provider we just created!
import { CSPostHogProvider } from "@/components/PostHogProvider";
import FeedbackWidget from "@/components/FeedbackWidget";
import { Toaster } from "react-hot-toast";

import { headers } from "next/headers";

export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  // Get the host from headers (e.g., buildfolyo.com or buildfolyo.in)
  // Fallback to .in if not available (like during static generation over localhost)
  const host = headersList.get("host") || "buildfolyo.in";
  
  // Important: determine protocol based on whether it's localhost or production
  const protocol = host.includes("localhost") ? "http" : "https";
  const baseUrl = `${protocol}://${host}`;

  return {
    metadataBase: new URL(baseUrl),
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
      url: baseUrl,
      title: "BuildFolyo | Premium Developer Portfolios in Seconds",
      description: "Turn your GitHub into a high-end, professional developer portfolio in seconds.",
      siteName: "BuildFolyo",
      images: [
        {
          url: `${baseUrl}/og-image.png`, // Static hero screenshot from /public
          width: 1200,
          height: 630,
          alt: "BuildFolyo - Ship your identity. Zero code required.",
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "BuildFolyo | Premium Developer Portfolios",
      description: "Turn your GitHub into a high-end developer portfolio in seconds.",
      images: [`${baseUrl}/og-image.png`],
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
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // ClerkProvider handles Auth
    <ClerkProvider
      signInUrl="/sign-in"
      signUpUrl="/sign-up"
      signInFallbackRedirectUrl="/dashboard"
      signUpFallbackRedirectUrl="/dashboard"
      afterSignOutUrl="/"
    >
      <html lang="en" suppressHydrationWarning>
        <body className="bg-black text-white antialiased">
          {/* 👇 FIX: CSPostHogProvider now wraps your entire app's content 👇 */}
          <CSPostHogProvider>
                {children}
                <FeedbackWidget />
                <Toaster position="bottom-center" toastOptions={{ style: { background: '#333', color: '#fff', border: '1px solid #555' } }} />
          </CSPostHogProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
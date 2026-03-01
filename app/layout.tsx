import { ClerkProvider } from '@clerk/nextjs';
import type { Metadata } from "next";
import "./globals.css";
// The provider we just created!
import { CSPostHogProvider } from "@/components/PostHogProvider";

export const metadata: Metadata = {
  title: "DevDeck - Build Your Portfolio",
  description: "The fastest way for developers to build a portfolio.",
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

 import { ClerkProvider } from '@clerk/nextjs';
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
// The provider we just created!
import { CSPostHogProvider } from "@/components/PostHogProvider";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({ subsets: ["latin"] });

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
        <body className={`${inter.className} bg-black text-white`}>
          {/* 👇 FIX: CSPostHogProvider now wraps your entire app's content 👇 */}
          <CSPostHogProvider>
            <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
                {children}
            </ThemeProvider>
          </CSPostHogProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
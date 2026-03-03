"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Box, ChevronRight, Layout } from "lucide-react";
// 👇 FIX: Imported the correct Clerk UI components to prevent the auth flash
import { UserButton, ClerkLoading, ClerkLoaded, SignedIn, SignedOut } from "@clerk/nextjs"; 

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/85 md:bg-black/70 md:backdrop-blur-md transition-all [transform:translateZ(0)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* --- LEFT: LOGO --- */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="p-1.5 rounded-lg bg-violet-600 group-hover:bg-violet-500 transition-colors">
              <Box className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">
              Folyo
            </span>
          </Link>

          {/* --- CENTER: LINKS (Desktop Only) --- */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLink href="/">Home</NavLink>
            <NavLink href="/templates">Templates</NavLink>
            <NavLink href="/#features">Features</NavLink>
            <NavLink href="/pricing">Pricing</NavLink>
          </div>

          {/* --- RIGHT: AUTH BUTTONS (Desktop Only) --- */}
          <div className="hidden md:flex items-center gap-4">
            
            {/* THE WAITING ROOM: Smooth loading skeleton */}
            <ClerkLoading>
              <div className="w-32 h-10 bg-white/10 rounded-full animate-pulse"></div>
            </ClerkLoading>

            {/* THE REVEAL: Shows exact buttons once auth is verified */}
            <ClerkLoaded>
              
              <SignedIn>
                 <div className="flex items-center gap-4">
                    <Link 
                      href="/dashboard"
                      className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-white bg-violet-600 rounded-full hover:bg-violet-500 transition-all shadow-lg shadow-violet-500/20"
                    >
                      <Layout className="w-4 h-4" />Dashboard
                    </Link>
                    <UserButton afterSignOutUrl="/" />
                 </div>
              </SignedIn>

              <SignedOut>
                 <div className="flex items-center gap-4">
                    <Link 
                      href="/sign-in"
                      className="text-base font-medium text-gray-700 hover:text-violet-600 hover:font-bold dark:text-gray-300 dark:hover:text-white transition-all"
                    >
                      Log in
                    </Link>
                    <Link
                      href="/sign-up"
                      className="flex items-center gap-1 px-5 py-2.5 text-base font-medium text-white bg-violet-600 rounded-full hover:bg-violet-500 transition-all shadow-lg shadow-violet-500/20 hover:scale-105 active:scale-95"
                    >
                      Sign up
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                 </div>
              </SignedOut>

            </ClerkLoaded>
          </div>

          {/* --- MOBILE TOGGLE --- */}
          <div className="md:hidden flex items-center gap-4">
            
            {/* Small skeleton for mobile UserButton */}
            <ClerkLoading>
               <div className="w-8 h-8 bg-white/10 rounded-full animate-pulse"></div>
            </ClerkLoading>

            <ClerkLoaded>
              <SignedIn>
                <UserButton afterSignOutUrl="/" />
              </SignedIn>
            </ClerkLoaded>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* --- MOBILE MENU (Slide Down) --- */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-gray-950/95 backdrop-blur-xl">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <MobileLink href="/">Home</MobileLink>
            <MobileLink href="/templates">Templates</MobileLink>
            <MobileLink href="#features">Features</MobileLink>
            
            <div className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-700 flex flex-col gap-3">
              
              <ClerkLoading>
                 <div className="w-full h-12 bg-gray-200 dark:bg-zinc-800 rounded-lg animate-pulse"></div>
              </ClerkLoading>

              <ClerkLoaded>
                <SignedIn>
                   <Link
                    href="/dashboard"
                    className="w-full text-center py-3 rounded-lg bg-violet-600 text-white font-medium hover:bg-violet-500 shadow-lg shadow-violet-500/25 text-base flex items-center justify-center gap-2"
                   >
                     <Layout className="w-4 h-4" /> Dashboard
                   </Link>
                </SignedIn>

                <SignedOut>
                    <Link
                      href="/sign-in"
                      className="w-full text-center py-3 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white font-medium hover:bg-gray-50 dark:hover:bg-gray-800 text-base"
                    >
                      Log in
                    </Link>
                    <Link
                      href="/sign-up"
                      className="w-full text-center py-3 rounded-lg bg-violet-600 text-white font-medium hover:bg-violet-500 shadow-lg shadow-violet-500/25 text-base"
                    >
                      Sign up
                    </Link>
                </SignedOut>
              </ClerkLoaded>

            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

// --- HELPER COMPONENTS ---
const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link 
    href={href} 
    className="text-base font-medium text-gray-600 dark:text-gray-300 hover:text-violet-600 dark:hover:text-white hover:font-bold transition-all"
  >
    {children}
  </Link>
);

const MobileLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link
    href={href}
    className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-violet-600 hover:font-bold transition-all"
  >
    {children}
  </Link>
);

export default Navbar;

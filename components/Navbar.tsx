"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronRight, Layout, Sparkles } from "lucide-react";
import { UserButton, ClerkLoading, ClerkLoaded, SignedIn, SignedOut, useAuth } from "@clerk/nextjs"; 
import { motion } from "framer-motion";
import { getUserPortfolio } from "@/lib/actions/user.actions";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPro, setIsPro] = useState(false);
  const { isLoaded, isSignedIn } = useAuth();

  useEffect(() => {
    if (!isLoaded) return;
    if (!isSignedIn) {
      setIsPro(false);
      return;
    }

    let isMounted = true;

    const loadProStatus = async () => {
      const dbUser = await getUserPortfolio();
      if (isMounted) {
        setIsPro(Boolean(dbUser?.isPro));
      }
    };

    loadProStatus();

    return () => {
      isMounted = false;
    };
  }, [isLoaded, isSignedIn]);

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/85 md:bg-black/70 md:backdrop-blur-md transition-all [transform:translateZ(0)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* --- LEFT: SUPER EXCITING MOTION LOGO --- */}
          <Link href="/" className="flex items-center gap-2.5 group">
            {/* Animated Geometric Icon */}
            <motion.svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-white group-hover:text-violet-400 transition-colors duration-500"
            >
              <motion.path
                d="M16 2 L30 9 L16 16 L2 9 L16 2Z"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              <motion.path
                d="M2 16 L16 23 L30 16"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.5, delay: 0.25, ease: "easeInOut" }}
              />
              <motion.path
                d="M2 23 L16 30 L30 23"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
              />
            </motion.svg>

            {/* Excellent White Typography */}
            <div className="flex items-baseline overflow-hidden">
              <motion.span 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="text-2xl font-black text-white tracking-tighter"
              >
                Build
              </motion.span>
              <motion.span 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.9 }}
                className="text-2xl font-medium text-white/90 tracking-tighter"
              >
                Folyo
              </motion.span>
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 1.2 }}
                className="text-violet-500 font-black text-3xl leading-[0]"
              >
                .
              </motion.span>
            </div>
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
                      className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-white bg-violet-600 rounded-full hover:bg-violet-500 transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)]"
                    >
                      <Layout className="w-4 h-4" />Dashboard
                    </Link>
                    {isPro && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative group cursor-default flex items-center justify-center"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-fuchsia-600 blur-md opacity-40 group-hover:opacity-75 transition-opacity duration-500 rounded-full" />
                        <div className="relative flex items-center gap-1.5 px-3 py-1 bg-zinc-950/80 border border-violet-500/30 rounded-full backdrop-blur-sm">
                          <Sparkles size={14} className="text-violet-400" />
                          <span className="text-xs font-black uppercase tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">
                            PRO
                          </span>
                        </div>
                      </motion.div>
                    )}
                    <UserButton afterSignOutUrl="/" />
                 </div>
              </SignedIn>

              <SignedOut>
                 <div className="flex items-center gap-4">
                    <Link 
                      href="/sign-in"
                      className="text-sm font-bold text-white/70 hover:text-white transition-all"
                    >
                      Log in
                    </Link>
                    <Link
                      href="/sign-up"
                      className="flex items-center gap-1 px-5 py-2.5 text-sm font-bold text-black bg-white rounded-full hover:bg-gray-200 transition-all shadow-lg hover:scale-105 active:scale-95"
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
              className="p-2 rounded-md text-white/70 hover:text-white hover:bg-white/10"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* --- MOBILE MENU (Slide Down) --- */}
      {isOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#050505]/95 backdrop-blur-xl">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <MobileLink href="/">Home</MobileLink>
            <MobileLink href="/templates">Templates</MobileLink>
            <MobileLink href="#features">Features</MobileLink>
            <MobileLink href="/pricing">Pricing</MobileLink>
            
            <div className="pt-4 mt-4 border-t border-white/10 flex flex-col gap-3">
              
              <ClerkLoading>
                 <div className="w-full h-12 bg-white/10 rounded-lg animate-pulse"></div>
              </ClerkLoading>

              <ClerkLoaded>
                <SignedIn>
                   <Link
                    href="/dashboard"
                    className="w-full text-center py-3 rounded-xl bg-violet-600 text-white font-bold shadow-lg flex items-center justify-center gap-2"
                   >
                     <Layout className="w-4 h-4" /> Dashboard
                   </Link>
                </SignedIn>

                <SignedOut>
                    <Link
                      href="/sign-in"
                      className="w-full text-center py-3 rounded-xl border border-white/20 text-white font-bold hover:bg-white/5"
                    >
                      Log in
                    </Link>
                    <Link
                      href="/sign-up"
                      className="w-full text-center py-3 rounded-xl bg-white text-black font-bold hover:bg-gray-200 shadow-lg"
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
    className="text-sm font-bold text-white/70 hover:text-white transition-all"
  >
    {children}
  </Link>
);

const MobileLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link
    href={href}
    className="block px-4 py-3 rounded-xl text-base font-bold text-white/70 hover:bg-white/10 hover:text-white transition-all"
  >
    {children}
  </Link>
);

export default Navbar;

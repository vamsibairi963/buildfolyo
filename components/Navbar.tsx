"use client";
import { useMounted } from "@/lib/hooks/useMounted";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronRight, Layout, Sparkles, Zap, Code2 } from "lucide-react";
import { UserButton, SignedIn, SignedOut, useAuth } from "@clerk/nextjs"; 
import { motion, AnimatePresence } from "framer-motion";
import { getUserPortfolio } from "@/lib/actions/user.actions";
import { DOCS_PATH } from "@/lib/config/site";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  // 👇 1. Set initial state to `null` to completely eliminate the "flash" bug!
  const [account, setAccount] = useState<{ id: string; plan: string } | null>(null);
  
  const mounted = useMounted();
  const { isLoaded, isSignedIn, userId } = useAuth();
  const userPlan = !isSignedIn ? "FREE" : account?.id === userId ? account.plan : null;


  useEffect(() => {
    if (!isLoaded || !isSignedIn || !userId) return;
    let isMounted = true;

    const loadProStatus = async () => {
      const dbUser = await getUserPortfolio();
      if (isMounted) {
        setAccount({ id: userId, plan: dbUser?.plan || "FREE" });
      }
    };

    loadProStatus();

    return () => {
      isMounted = false;
    };
  }, [isLoaded, isSignedIn, userId]);

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/85 md:bg-black/70 md:backdrop-blur-md transition-all [transform:translateZ(0)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* --- LEFT: LOGO --- */}
          <Link href="/" className="flex items-center gap-2.5 group outline-none">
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

          {/* --- CENTER: LINKS --- */}
          <div className="hidden lg:flex items-center space-x-8">
            <NavLink href="/">Home</NavLink>
            <NavLink href="/templates">Templates</NavLink>
            <NavLink href="/#features">Features</NavLink>
            <NavLink href={DOCS_PATH}>Docs</NavLink>
            <NavLink href="/pricing">Pricing</NavLink>
          </div>

          {/* --- RIGHT: AUTH BUTTONS & NEW BADGES --- */}
          <div className="hidden lg:flex items-center gap-5">
            {!mounted || !isLoaded ? (
              <div className="w-32 h-10 bg-white/10 rounded-full animate-pulse"></div>
            ) : (
              <>
                <SignedIn>
                   <div className="flex items-center gap-5">
                      
                      {/* 👇 2. PERFECTED RENDER LOGIC */}
                      {userPlan === null ? (
                        /* Loading Skeleton: Prevents the flash! */
                        <div className="w-[90px] h-[32px] bg-white/5 border border-white/10 rounded-full animate-pulse"></div>
                      ) : userPlan === "DEVELOPER" ? (
                        /* TIER 1: PRO DEVELOPER BADGE (High Contrast Spinner) */
                        <div className="relative inline-flex h-[32px] overflow-hidden rounded-full p-[1.5px] cursor-default shadow-[0_0_20px_rgba(217,70,239,0.3)] hover:shadow-[0_0_30px_rgba(217,70,239,0.5)] transition-shadow duration-500 group">
                          {/* We injected #86198f (deep fuchsia) so the spin is highly visible now! */}
                          <span className="absolute inset-[-1000%] animate-[spin_2.5s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#fbcfe8_0%,#86198f_50%,#fbcfe8_100%)] group-hover:bg-[conic-gradient(from_90deg_at_50%_50%,#fbcfe8_0%,#c084fc_50%,#fbcfe8_100%)] transition-colors duration-500" />
                          <span className="inline-flex h-full w-full items-center justify-center rounded-full bg-[#050505] px-3 py-1 text-sm font-medium backdrop-blur-3xl gap-1.5 border border-white/5">
                            <Code2 size={12} className="text-[#fbcfe8]" />
                            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-white pt-px">DEV PRO</span>
                          </span>
                        </div>
                      ) : userPlan === "PRO" ? (
                        /* TIER 2: PRO ARCHITECT BADGE */
                        <div className="relative inline-flex h-[32px] overflow-hidden rounded-full p-[1.5px] cursor-default shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] transition-shadow duration-500 group">
                          <span className="absolute inset-[-1000%] animate-[spin_2.5s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)] group-hover:bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#d946ef_50%,#E2CBFF_100%)] transition-colors duration-500" />
                          <span className="inline-flex h-full w-full items-center justify-center rounded-full bg-[#050505] px-3 py-1 text-sm font-medium backdrop-blur-3xl gap-1.5 border border-white/5">
                            <Sparkles size={12} className="text-[#E2CBFF]" />
                            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-white pt-px">PRO</span>
                          </span>
                        </div>
                      ) : (
                        /* TIER 3: UPGRADE BUTTON (Now highly attractive and glowing) */
                        <Link 
                          href="/pricing" 
                          className="group relative flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border border-amber-500/20 hover:border-amber-400/50 hover:shadow-[0_0_20px_rgba(245,158,11,0.25)] transition-all duration-300"
                        >
                          <Zap size={14} className="text-amber-400 group-hover:text-amber-300 transition-colors drop-shadow-[0_0_5px_rgba(245,158,11,0.6)]" />
                          <span className="text-xs font-bold text-amber-400/90 group-hover:text-amber-300 transition-colors tracking-wide pt-px">Upgrade</span>
                        </Link>
                      )}

                      {/* --- DASHBOARD --- */}
                      <Link 
                        href="/dashboard"
                        className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-black bg-white rounded-full hover:bg-zinc-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.15)]"
                      >
                        <Layout className="w-4 h-4" />Dashboard
                      </Link>

                      {/* --- CLERK AVATAR --- */}
                      <div className="pl-3 border-l border-white/10">
                        <UserButton 
                          afterSignOutUrl="/" 
                          appearance={{
                            elements: { avatarBox: "w-8 h-8 border border-white/10 hover:border-white/30 transition-colors shadow-lg" }
                          }}
                        />
                      </div>
                   </div>
                </SignedIn>

                <SignedOut>
                   <div className="flex items-center gap-6">
                      <Link 
                        href="/sign-in"
                        className="text-sm font-bold text-zinc-400 hover:text-white transition-all"
                      >
                        Log in
                      </Link>
                      <Link
                        href="/sign-up"
                        className="flex items-center gap-1 px-5 py-2.5 text-sm font-bold text-black bg-white rounded-full hover:bg-zinc-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:scale-105 active:scale-95"
                      >
                        Sign up
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                   </div>
                </SignedOut>
              </>
            )}
          </div>

          {/* --- MOBILE TOGGLE --- */}
          <div className="lg:hidden flex items-center gap-4">
            {!mounted || !isLoaded ? (
               <div className="w-8 h-8 bg-white/10 rounded-full animate-pulse"></div>
            ) : (
              <SignedIn>
                <UserButton afterSignOutUrl="/" appearance={{ elements: { avatarBox: "w-8 h-8 border border-white/10" } }} />
              </SignedIn>
            )}
            <button
              aria-label={isOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={isOpen}
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* --- MOBILE MENU --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="lg:hidden border-t border-white/[0.08] bg-[#050505]/95 backdrop-blur-3xl absolute w-full"
          >
            <div className="px-4 pt-4 pb-8 space-y-2">
              <MobileLink href="/" onClick={() => setIsOpen(false)}>Home</MobileLink>
              <MobileLink href="/templates" onClick={() => setIsOpen(false)}>Templates</MobileLink>
              <MobileLink href="#features" onClick={() => setIsOpen(false)}>Features</MobileLink>
              <MobileLink href={DOCS_PATH} onClick={() => setIsOpen(false)}>Docs</MobileLink>
              <MobileLink href="/pricing" onClick={() => setIsOpen(false)}>Pricing</MobileLink>
              
              <div className="pt-6 mt-4 border-t border-white/10 flex flex-col gap-4">
                
                {!mounted || !isLoaded ? (
                   <div className="w-full h-12 bg-white/5 rounded-xl animate-pulse"></div>
                ) : (
                  <>
                    <SignedIn>
                      {/* Show mobile upgrade button if free (or while loading to prevent jump) */}
                      {(userPlan === "FREE" || userPlan === null) && (
                        <Link onClick={() => setIsOpen(false)} href="/pricing" className="w-full text-center py-3.5 rounded-xl border border-amber-500/30 text-amber-500 font-bold bg-amber-500/5 hover:bg-amber-500/10 flex items-center justify-center gap-2 transition-colors">
                          <Zap className="w-4 h-4" /> Upgrade to Pro
                        </Link>
                      )}
                      <Link
                        onClick={() => setIsOpen(false)}
                        href="/dashboard"
                        className="w-full text-center py-3.5 rounded-xl bg-white text-black font-bold shadow-lg flex items-center justify-center gap-2 hover:bg-zinc-200 transition-colors"
                      >
                        <Layout className="w-4 h-4" /> Go to Dashboard
                      </Link>
                    </SignedIn>

                    <SignedOut>
                      <Link
                        onClick={() => setIsOpen(false)}
                        href="/sign-up"
                        className="w-full text-center py-3.5 rounded-xl bg-white text-black font-bold hover:bg-zinc-200 shadow-lg transition-colors"
                      >
                        Create Account
                      </Link>
                      <Link
                        onClick={() => setIsOpen(false)}
                        href="/sign-in"
                        className="w-full text-center py-3.5 rounded-xl border border-white/10 text-zinc-300 font-bold hover:bg-white/5 hover:text-white transition-colors"
                      >
                        Log in
                      </Link>
                    </SignedOut>
                  </>
                )}

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => {
  const isExternal = href.startsWith("http");
  const pathname = usePathname();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // If clicking "Home" and already on the homepage, just scroll to top smoothly
    if (href === "/" && pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (isExternal) {
    return (
      <a
        href={href}
        className="text-base font-semibold text-zinc-400 hover:text-white transition-colors"
      >
        {children}
      </a>
    );
  }

  return (
    <Link 
      href={href} 
      onClick={handleClick}
      className="text-base font-semibold text-zinc-400 hover:text-white transition-colors"
    >
      {children}
    </Link>
  );
};

const MobileLink = ({ href, children, onClick }: { href: string; children: React.ReactNode; onClick?: () => void }) => {
  const isExternal = href.startsWith("http");
  const pathname = usePathname();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href === "/" && pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    if (onClick) onClick(); // Close mobile menu if clicked
  };

  if (isExternal) {
    return (
      <a
        href={href}
        onClick={onClick}
        className="block px-4 py-3 rounded-xl text-lg font-semibold text-zinc-400 hover:bg-white/5 hover:text-white transition-colors"
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      onClick={handleClick}
      className="block px-4 py-3 rounded-xl text-lg font-semibold text-zinc-400 hover:bg-white/5 hover:text-white transition-colors"
    >
      {children}
    </Link>
  );
};

export default Navbar;

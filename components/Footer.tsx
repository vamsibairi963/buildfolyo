"use client";

import Link from "next/link";
import { Box, Github, Twitter, Linkedin, Heart } from "lucide-react";
// 👇 NEW: Import Clerk's auth hook to check login status
import { useAuth } from "@clerk/nextjs"; 

const Footer = () => {
  // 👇 NEW: Grab the auth state
  const { isLoaded, isSignedIn } = useAuth();

  return (
    <footer className="bg-gray-50 dark:bg-black border-t border-gray-200 dark:border-gray-800 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        
        {/* --- 1. TOP SECTION: CTA (Call to Action) --- */}
        {/* 👇 FIX: We only render this entire box IF Clerk has loaded AND the user is NOT signed in! */}
        {isLoaded && !isSignedIn && (
          <div className="bg-violet-600 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 mb-20 shadow-2xl shadow-violet-500/20">
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-bold text-white mb-2">
                Ready to get hired?
              </h2>
              <p className="text-violet-100 text-lg max-w-md">
                Join 500+ developers building their career with DevDeck today.
              </p>
            </div>
            <Link
              href="/signup"
              className="px-8 py-4 bg-white text-violet-600 font-bold rounded-full hover:bg-gray-100 transition-all shadow-lg"
            >
              Build My Portfolio Free
            </Link>
          </div>
        )}

        {/* --- 2. MIDDLE SECTION: LINKS GRID --- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="p-1.5 rounded-lg bg-violet-600">
                <Box className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                DevDeck
              </span>
            </Link>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-6">
              The open-source portfolio builder designed for developers. 
              Turn your GitHub into a resume in seconds.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4">
              <SocialLink href="#" icon={<Twitter className="w-5 h-5" />} />
              <SocialLink href="#" icon={<Github className="w-5 h-5" />} />
              <SocialLink href="#" icon={<Linkedin className="w-5 h-5" />} />
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-6">Product</h3>
            <ul className="space-y-4 text-sm text-gray-500 dark:text-gray-400">
              <FooterLink href="/features">Features</FooterLink>
              <FooterLink href="/templates">Templates</FooterLink>
              <FooterLink href="/pricing">Pricing</FooterLink>
              <FooterLink href="/changelog">Changelog <span className="text-xs bg-violet-100 text-violet-600 px-2 py-0.5 rounded-full ml-2">New</span></FooterLink>
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-6">Resources</h3>
            <ul className="space-y-4 text-sm text-gray-500 dark:text-gray-400">
              <FooterLink href="/docs">Documentation</FooterLink>
              <FooterLink href="/guide">Career Guide</FooterLink>
              <FooterLink href="/blog">Blog</FooterLink>
              <FooterLink href="/community">Community</FooterLink>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-6">Company</h3>
            <ul className="space-y-4 text-sm text-gray-500 dark:text-gray-400">
              <FooterLink href="/about">About Us</FooterLink>
              <FooterLink href="/contact">Contact</FooterLink>
              <FooterLink href="/privacy">Privacy Policy</FooterLink>
              <FooterLink href="/terms">Terms of Service</FooterLink>
            </ul>
          </div>

        </div>

        {/* --- 3. BOTTOM BAR: COPYRIGHT --- */}
        <div className="pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            © {new Date().getFullYear()} DevDeck Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            <span>by Vamsi Bairi</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

// --- HELPER COMPONENTS ---

const FooterLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <li>
    <Link 
      href={href} 
      className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
    >
      {children}
    </Link>
  </li>
);

const SocialLink = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
  <Link
    href={href}
    className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-violet-100 hover:text-violet-600 dark:hover:bg-violet-900/30 dark:hover:text-violet-400 transition-all"
  >
    {icon}
  </Link>
);

export default Footer;
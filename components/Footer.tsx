"use client";

import Link from "next/link";
import { Github, Linkedin, MapPin, Mail, Phone } from "lucide-react";
import { useAuth } from "@clerk/nextjs"; 

const Footer = () => {
  const { isLoaded, isSignedIn } = useAuth();

  return (
    <footer className="dark bg-[#050505] border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        
        {/* --- 1. TOP SECTION: CTA (Call to Action) --- */}
        {isLoaded && !isSignedIn && (
          <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-[2rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 mb-20 shadow-[0_0_40px_rgba(139,92,246,0.15)] border border-white/10">
            <div className="text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black text-white mb-3 tracking-tight">
                Ready to get hired?
              </h2>
              <p className="text-violet-200 text-lg max-w-md font-medium">
                Join top developers building their career with BuildFolyo today.
              </p>
            </div>
            <Link
              href="/sign-up"
              className="px-8 py-4 bg-white text-violet-900 font-bold rounded-xl hover:bg-gray-100 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl whitespace-nowrap"
            >
              Build My Portfolio Free
            </Link>
          </div>
        )}

        {/* --- 2. MIDDLE SECTION: LINKS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6 hover:opacity-80 transition-opacity">
              {/* Replaced FolyoLogo with matching text logo from Navbar */}
              <span className="text-3xl font-black text-white tracking-tighter">
                Build<span className="text-violet-500">Folyo.</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 font-medium">
              The premium portfolio builder designed for developers. Turn your GitHub into a high-end resume in seconds.
            </p>
            {/* Social Icons - FIXED FOR PAYMENT GATEWAY REVIEW */}
            <div className="flex gap-3">
              {/* 👇 CHANGE THESE TO YOUR PERSONAL LINKS */}
              <SocialLink href="https://github.com/vamsibairi963" icon={<Github className="w-5 h-5" />} />
              <SocialLink href="https://linkedin.com/in/vamsibairi" icon={<Linkedin className="w-5 h-5" />} />
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="font-black text-white mb-6 uppercase tracking-widest text-xs">Platform</h3>
            <ul className="space-y-4 text-sm font-medium text-gray-400">
              <FooterLink href="/templates">Portfolio Templates</FooterLink>
              <FooterLink href="/pricing">Pro Pricing</FooterLink>
              <FooterLink href="/builder">Design Studio</FooterLink>
            </ul>
          </div>

          {/* Contact Info (MANDATORY FOR RAZORPAY/CASHFREE) */}
          <div className="lg:col-span-1">
            <h3 className="font-black text-white mb-6 uppercase tracking-widest text-xs">Contact Us</h3>
            <ul className="space-y-4 text-sm font-medium text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-violet-500 shrink-0 mt-0.5" />
                <span>
                  4-175, Manikyanagar<br />
                  Kakinada, Andhra Pradesh 533005<br />
                  India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-violet-500 shrink-0" />
                <a href="mailto:buildfolyo.support@gmail.com" className="hover:text-white transition-colors">
                  buildfolyo.support@gmail.com  
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-violet-500 shrink-0" />
                <span>+91 7032047968</span>
              </li>
            </ul>
          </div>

          {/* Legal Links (MANDATORY FOR RAZORPAY/CASHFREE) */}
          <div>
            <h3 className="font-black text-white mb-6 uppercase tracking-widest text-xs">Legal</h3>
            <ul className="space-y-4 text-sm font-medium text-gray-400">
              <FooterLink href="/terms">Terms & Conditions</FooterLink>
              <FooterLink href="/privacy">Privacy Policy</FooterLink>
              <FooterLink href="/refund-policy">Refund & Cancellation Policy</FooterLink>
            </ul>
          </div>

        </div>

        {/* --- 3. BOTTOM BAR: COPYRIGHT --- */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm font-medium text-gray-500">
            {/* 👇 THIS IS THE MOST IMPORTANT CHANGE FOR APPROVAL */}
            © {new Date().getFullYear()} Bairi Labs. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
            All systems operational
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
      className="hover:text-violet-400 transition-colors"
    >
      {children}
    </Link>
  </li>
);

const SocialLink = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 text-gray-400 hover:bg-violet-600 hover:text-white transition-all duration-300"
  >
    {icon}
  </a>
);

export default Footer;
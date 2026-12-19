"use client";
import type { PortfolioData } from "@/types/portfolio";

import { Home, User, Briefcase, Mail } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function MinimalSideNavbar({ data }: { data?: PortfolioData }) {
  return (
    <nav className="hidden md:flex fixed left-0 top-0 h-full w-24 border-r border-white/5 bg-[#050505]/40 backdrop-blur-2xl flex-col items-center justify-between py-10 z-50">
      
      {/* Top Logo / Initials */}
      <a href="#home" className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center text-black font-black text-xl shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:scale-105 transition-transform">
        {data?.name ? data.name.charAt(0).toUpperCase() : "D"}
      </a>

      {/* Middle Navigation (Smooth Scrolling Anchor Links) */}
      <div className="flex flex-col gap-8">
          <NavIcon href="#home" icon={<Home className="w-5 h-5" />} tooltip="Home" />
          <NavIcon href="#about" icon={<User className="w-5 h-5" />} tooltip="About" />
          <NavIcon href="#skills" icon={<LeetCodeIcon className="w-5 h-5" />} tooltip="Stack" />
          <NavIcon href="#projects" icon={<Briefcase className="w-5 h-5" />} tooltip="Work" />
      </div>

      {/* Bottom Contact Action */}
      <a 
        href={`mailto:${data?.email || ''}`} 
        className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-400/10 transition-all"
        title="Email Me"
      >
          <Mail className="w-5 h-5" />
      </a>
    </nav>
  );
}

// --- MICRO-COMPONENT: Icon with Hover Tooltip ---
const NavIcon = ({ 
  icon, 
  tooltip, 
  href 
}: { 
  icon: React.ReactNode; 
  tooltip: string; 
  href: string; 
}) => (
  <a href={href} className="relative group cursor-pointer block">
    <div className="p-3 rounded-xl transition-all text-gray-500 hover:text-white hover:bg-white/5 hover:shadow-inner">
      {icon}
    </div>
    
    {/* Floating Tooltip (Appears on Hover) */}
    <div className="absolute left-16 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-white text-black text-xs font-bold rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl whitespace-nowrap">
      {tooltip}
    </div>
  </a>
);
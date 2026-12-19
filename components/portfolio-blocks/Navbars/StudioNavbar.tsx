"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

export default function StudioNavbar({ data }: { data?: PortfolioData }) {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="w-full fixed top-0 left-0 z-50 px-6 py-6 md:px-12 flex items-center justify-between mix-blend-difference text-white"
    >
      {/* Brand / Name */}
      <a href="#home" className="text-xl md:text-2xl font-black uppercase tracking-tighter hover:opacity-70 transition-opacity">
        {data?.name || "Studio"}
      </a>

      {/* Center: Availability Badge (Hidden on very small screens) */}
      <div className="hidden md:flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20">
        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
        <span className="text-[10px] font-bold uppercase tracking-widest">Accepting New Clients</span>
      </div>

      {/* Right Links */}
      <div className="flex items-center gap-6 text-sm font-bold uppercase tracking-widest">
        <a href="#work" className="hidden sm:block hover:opacity-70 transition-opacity">Work</a>
        <a href="#contact" className="flex items-center gap-1 hover:opacity-70 transition-opacity">
          Contact <ArrowDownRight className="w-4 h-4 -rotate-90" />
        </a>
      </div>
    </motion.nav>
  );
}
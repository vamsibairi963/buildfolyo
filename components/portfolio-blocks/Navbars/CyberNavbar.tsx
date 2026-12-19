"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion } from "framer-motion";
import { TerminalSquare } from "lucide-react";

export default function CyberNavbar({ data }: { data?: PortfolioData }) {
  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 w-full z-50 bg-[#050505]/90 backdrop-blur-md border-b border-lime-500/30 font-mono text-xs uppercase tracking-[0.2em] text-lime-500"
    >
      <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Left: System Status */}
        <div className="flex items-center gap-4">
          <TerminalSquare className="w-5 h-5 text-lime-400" />
          <span className="hidden sm:inline-block">System._<span className="animate-pulse">Online</span></span>
        </div>

        {/* Center: Main Nav */}
        <div className="flex items-center gap-6 md:gap-10">
          <a href="#home" className="hover:text-white hover:bg-lime-500/20 px-2 py-1 transition-colors">&gt; Root</a>
          <a href="#modules" className="hover:text-white hover:bg-lime-500/20 px-2 py-1 transition-colors">&gt; Modules</a>
          <a href="#executables" className="hover:text-white hover:bg-lime-500/20 px-2 py-1 transition-colors">&gt; Exec</a>
        </div>

        {/* Right: User Connection */}
        <div className="hidden md:flex items-center gap-2">
          <span className="w-2 h-2 bg-lime-500"></span>
          <span>{data?.name ? data.name.split(" ")[0] : "Guest"}@local</span>
        </div>
        
      </div>
    </motion.nav>
  );
}
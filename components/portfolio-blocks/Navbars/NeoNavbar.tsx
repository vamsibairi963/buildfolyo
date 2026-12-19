"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";

export default function NeoNavbar({ data }: { data?: PortfolioData }) {
  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-5xl bg-white border-4 border-black rounded-2xl flex items-center justify-between px-6 py-4 shadow-[8px_8px_0px_rgba(0,0,0,1)]"
    >
      <a href="#home" className="text-2xl font-black uppercase tracking-tight text-black">
        {data?.name || "INDIE_HACKER"}
      </a>

      <div className="hidden md:flex items-center gap-8 font-bold text-black uppercase tracking-widest">
        <a href="#skills" className="hover:underline decoration-4 underline-offset-4 decoration-[#FF90E8]">Skills</a>
        <a href="#work" className="hover:underline decoration-4 underline-offset-4 decoration-[#FF90E8]">Work</a>
      </div>

      <a 
        href={`mailto:${data?.email}`} 
        className="flex items-center gap-2 px-6 py-2.5 bg-[#FF90E8] text-black font-black uppercase tracking-widest border-4 border-black rounded-xl shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-[0px_0px_0px_rgba(0,0,0,1)] transition-all active:bg-[#FF70E0]"
      >
        <Mail className="w-5 h-5" /> Say Hi
      </a>
    </motion.nav>
  );
}
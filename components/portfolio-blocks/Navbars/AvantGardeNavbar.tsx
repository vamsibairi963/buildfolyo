"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion } from "framer-motion";

export default function AvantGardeNavbar({ data }: { data?: PortfolioData }) {
  return (
    <motion.div 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-6 left-0 w-full z-50 flex justify-center px-4"
    >
      <nav className="bg-[#111111] text-[#EBE9E0] px-6 py-3 rounded-full flex items-center gap-8 shadow-2xl backdrop-blur-md">
        <div className="font-bold tracking-tighter uppercase text-sm">
          {data?.name || "STUDIO"}
        </div>
        
        <div className="w-1 h-1 bg-white/30 rounded-full hidden md:block"></div>
        
        <div className="hidden md:flex items-center gap-6 text-xs uppercase tracking-widest font-medium">
          <a href="#projects" className="hover:text-[#FF4500] transition-colors">Archive</a>
          <a href="#about" className="hover:text-[#FF4500] transition-colors">Profile</a>
        </div>

        <div className="w-1 h-1 bg-white/30 rounded-full hidden md:block"></div>

        <a 
          href={`mailto:${data?.email}`} 
          className="text-xs uppercase tracking-widest font-bold bg-[#EBE9E0] text-[#111111] px-4 py-1.5 rounded-full hover:bg-[#FF4500] hover:text-white transition-colors"
        >
          Contact
        </a>
      </nav>
    </motion.div>
  );
}
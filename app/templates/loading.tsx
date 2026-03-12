"use client";

import { motion } from "framer-motion";
import { LayoutTemplate } from "lucide-react";

export default function TemplatesLoading() {
  return (
    <div className="min-h-screen bg-[#000000] flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* --- ELITE TEXTURE BACKGROUND --- */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none mix-blend-overlay z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet-600/10 blur-[150px] rounded-full pointer-events-none z-0" />

      {/* --- GLOWING ORBITAL LOADER --- */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        
        <div className="relative flex items-center justify-center w-20 h-20">
          {/* Outer Violet Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border-2 border-white/5 border-t-violet-500 rounded-full drop-shadow-[0_0_15px_rgba(139,92,246,0.5)]"
          />
          {/* Inner White Ring (Counter-spin) */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute inset-3 border-2 border-white/5 border-b-white rounded-full opacity-70"
          />
          {/* Center Icon */}
          <LayoutTemplate className="w-6 h-6 text-zinc-300 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
        </div>

        {/* --- HIGH-END TYPOGRAPHY --- */}
        <div className="flex flex-col items-center gap-2.5">
          <h2 className="text-white font-bold tracking-[0.15em] uppercase text-sm">
            Loading Templates
          </h2>
          <div className="flex items-center gap-2 text-zinc-500 font-mono text-[10px] uppercase tracking-[0.2em]">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" />
            <span className="animate-pulse">Compiling Modules...</span>
          </div>
        </div>

      </div>
    </div>
  );
}
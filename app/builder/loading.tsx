"use client";

import { motion } from "framer-motion";
import { Wand2 } from "lucide-react";

export default function BuilderLoading() {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Background Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none mix-blend-overlay z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/10 blur-[150px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 flex flex-col items-center gap-8">
        
        {/* High-Tech Spinner */}
        <div className="relative flex items-center justify-center w-24 h-24">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border-[3px] border-transparent border-t-violet-500 border-r-violet-500/50 rounded-full drop-shadow-[0_0_20px_rgba(139,92,246,0.6)]"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-3 border-[3px] border-transparent border-b-cyan-400 border-l-cyan-400/50 rounded-full opacity-80"
          />
          <div className="bg-[#0A0A0A] p-4 rounded-full border border-white/10 shadow-inner">
             <Wand2 className="w-6 h-6 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
          </div>
        </div>

        {/* Loading Text */}
        <div className="flex flex-col items-center gap-3">
          <h2 className="text-white font-black tracking-[0.25em] uppercase text-sm drop-shadow-md">
            Initializing Studio
          </h2>
          <div className="flex items-center gap-2 text-zinc-400 font-mono text-[10px] uppercase tracking-[0.2em]">
            <span className="w-2 h-2 rounded-full bg-violet-500 animate-pulse shadow-[0_0_8px_rgba(139,92,246,0.8)]" />
            <span className="animate-pulse">Loading Core Architecture...</span>
          </div>
        </div>

      </div>
    </div>
  );
}
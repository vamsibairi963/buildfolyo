"use client";

import Link from "next/link";
import { ArrowRight, Globe, LayoutTemplate, Zap } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { useAuth } from "@clerk/nextjs"; 
import { useEffect, useState } from "react";

// --- KINETIC BEAM COMPONENT ---
const GlowingBeam = ({ 
  className, 
  vertical = false, 
  reverse = false, 
  color = "from-violet-500", 
  duration = 5, 
  delay = 0 
}: { className?: string; vertical?: boolean; reverse?: boolean; color?: string; duration?: number; delay?: number }) => {
  return (
    <div className={`absolute bg-white/5 overflow-hidden ${className} pointer-events-none`}>
      <motion.div
        animate={
          vertical 
            ? { y: reverse ? ["1000%", "-1000%"] : ["-1000%", "1000%"] }
            : { x: reverse ? ["1000%", "-1000%"] : ["-1000%", "1000%"] }
        }
        transition={{ duration, repeat: Infinity, ease: "linear", delay }}
        // 👇 FIX: Added will-change-transform to force GPU hardware acceleration
        className={`absolute ${vertical ? "w-full h-[150px]" : "h-full w-[150px]"} bg-gradient-to-${vertical ? 'b' : 'r'} from-transparent ${color} to-transparent opacity-80 shadow-none md:shadow-[0_0_15px_currentColor] will-change-transform`}
      />
    </div>
  );
};

export default function Hero() {
  const { isSignedIn, isLoaded } = useAuth();
  const [terminalStep, setTerminalStep] = useState(0);

  const terminalLogs = [
    "> Initializing Folyo Engine v1.0.4...",
    "> Establishing secure handshake",
    "> Fetching repository data & analyzing commits...",
    "> Compiling React architectures (103 modules)...",
    "> Optimizing static assets & injecting SEO context...",
    "> Deploying to global edge network...",
    "> SUCCESS: Production architecture live in 412ms."
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTerminalStep((prev) => (prev < terminalLogs.length - 1 ? prev + 1 : prev));
    }, 1200); 
    return () => clearInterval(timer);
  }, [terminalLogs.length]);

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
  };

  const scaleUp: Variants = {
    hidden: { opacity: 0, scale: 0.95, y: 50 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 200, damping: 30, delay: 0.5 } }
  };

  return (
    <section className="relative isolate h-[100dvh] min-h-[850px] w-full overflow-hidden bg-[#000] flex flex-col items-center justify-between font-sans selection:bg-violet-500/30 [contain:paint]">
      
      {/* =================================================== */}
      {/* MACRO BACKGROUND EFFECTS & KINETIC GRID             */}
      {/* =================================================== */}
      {/* 👇 FIX: Split into Desktop (Heavy) and Mobile (Light) */}
      <div className="hidden md:block absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-violet-900/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="md:hidden absolute top-[10%] left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-violet-900/30 blur-[80px] rounded-full pointer-events-none" />
      
      <div className="hidden md:block absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.08] pointer-events-none"></div>
      
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none z-0" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "64px 64px" }}></div>
      
      {/* THE ELECTRIC DATA GRID BEAMS */}
      <GlowingBeam vertical className="left-[8%] top-0 h-full w-[1px]" color="via-violet-500" duration={6} delay={0} />
      <GlowingBeam vertical className="left-[20%] top-0 h-full w-[1px]" color="via-blue-500" duration={8} delay={2} reverse />
      <GlowingBeam className="top-[25%] left-0 w-[30%] h-[1px]" color="via-indigo-500" duration={5} delay={1} />
      <GlowingBeam className="top-[60%] left-0 w-[40%] h-[1px]" color="via-fuchsia-500" duration={7} delay={3} reverse />
      
      <GlowingBeam vertical className="right-[12%] top-0 h-full w-[1px]" color="via-violet-400" duration={5} delay={1.5} />
      <GlowingBeam vertical className="right-[28%] top-0 h-full w-[1px]" color="via-cyan-400" duration={7} delay={0.5} reverse />
      <GlowingBeam className="top-[15%] right-0 w-[25%] h-[1px]" color="via-blue-400" duration={6} delay={2} reverse />
      <GlowingBeam className="top-[75%] right-0 w-[35%] h-[1px]" color="via-indigo-500" duration={4} delay={0} />

      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black to-transparent z-40 pointer-events-none"></div>

      {/* =================================================== */}
      {/* TOP SECTION: TYPOGRAPHY & CTAs                      */}
      {/* =================================================== */}
      <div className="relative z-20 w-full max-w-[1200px] mx-auto px-6 pt-32 md:pt-40 flex flex-col items-center text-center flex-shrink-0">
        
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="flex flex-col items-center will-change-transform will-change-opacity">
            
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md cursor-pointer hover:bg-white/10 transition-colors shadow-inner">
              <span className="flex items-center justify-center w-4 h-4 rounded-full bg-violet-500/20">
                  <Zap className="w-2.5 h-2.5 text-violet-400" />
              </span>
              <span className="text-[11px] font-bold text-gray-300 uppercase tracking-widest">Engine 1.0 Live</span>
            </motion.div>

            <motion.div variants={fadeUp}>
                <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-black tracking-tighter text-white mb-6 leading-[1.05]">
                  Ship your identity. <br className="hidden md:block" />
                  <span className="text-gray-500">Zero code required.</span>
                </h1>
            </motion.div>
            
            <motion.p variants={fadeUp} className="text-lg text-gray-400 mb-10 max-w-2xl font-medium leading-relaxed">
              The professional portfolio architect. Connect your data, select an elite UI framework, and deploy to your custom domain instantly.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              
              <Link
                href={isLoaded && isSignedIn ? "/dashboard" : "/sign-up"}
                className="group relative w-full sm:w-auto px-8 py-4 bg-white text-black text-sm font-black uppercase tracking-widest rounded-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.15)] will-change-transform"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-violet-500/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                <span className="relative z-10 flex items-center gap-2">
                    {isLoaded && isSignedIn ? "Enter Dashboard" : "Deploy for Free"} 
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              
              <Link
                href="/docs"
                className="w-full sm:w-auto px-8 py-4 bg-[#050505] text-gray-300 text-sm font-bold uppercase tracking-widest rounded-xl hover:bg-white/5 hover:text-white transition-colors border border-white/10 flex items-center justify-center gap-2 shadow-inner"
              >
                <LayoutTemplate className="w-4 h-4" /> Go to Documentation
              </Link>

            </motion.div>
        </motion.div>
      </div>

      {/* =================================================== */}
      {/* BOTTOM SECTION: KINETIC APP TERMINAL WINDOW         */}
      {/* =================================================== */}
      <motion.div 
        variants={scaleUp} 
        initial="hidden" 
        animate="visible"
        className="relative z-30 w-full max-w-[1100px] mx-auto mt-12 flex-1 flex items-end justify-center px-4 sm:px-8 perspective-1000 will-change-transform will-change-opacity"
      >
          {/* 👇 FIX: Disabled massive shadow and blur on mobile. Opaque on mobile, Glass on Desktop. */}
          <div className="w-full h-full max-h-[400px] bg-[#050505] md:bg-[#050505]/90 border-t border-l border-r border-white/10 rounded-t-[2rem] shadow-none md:shadow-[0_-20px_100px_rgba(139,92,246,0.15)] relative overflow-hidden flex flex-col group md:backdrop-blur-3xl">
              
              <div className="h-12 bg-[#0A0A0A] border-b border-white/5 flex items-center px-6 gap-4 shrink-0 relative z-20">
                  <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500/60 border border-red-500/50"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500/60 border border-yellow-500/50"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500/60 border border-green-500/50"></div>
                  </div>
                  <div className="mx-auto flex items-center gap-2 px-6 py-1.5 bg-[#000] border border-white/5 rounded-md shadow-inner">
                      <Globe className="w-3 h-3 text-violet-500 animate-pulse will-change-opacity" />
                      <span className="text-[10px] font-mono text-gray-400">folyo-deployment-engine</span>
                  </div>
                  <div className="w-16"></div> 
              </div>

              <div className="flex-1 flex relative bg-[#020202]">
                 
                 <div className="hidden sm:flex w-64 border-r border-white/5 p-6 flex-col gap-6 bg-[#050505] relative z-10">
                    <div className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-2">Build Tree</div>
                    <div className="flex flex-col gap-4">
                       {[1, 2, 3].map((item, index) => (
                         <div key={item} className="flex items-center gap-3">
                           <div className={`w-2 h-2 rounded-full ${terminalStep >= index * 2 ? 'bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.8)]' : 'bg-white/10'}`}></div>
                           <div className={`h-2 rounded-full flex-1 ${terminalStep >= index * 2 ? 'bg-white/60' : 'bg-white/10'}`}></div>
                         </div>
                       ))}
                    </div>
                    <div className="absolute left-[27px] top-[60px] bottom-12 w-px bg-gradient-to-b from-violet-500/50 to-transparent"></div>
                 </div>

                 <div className="flex-1 p-6 md:p-10 relative overflow-hidden flex flex-col gap-2 font-mono text-xs md:text-sm text-gray-400 z-10">
                    
                    {/* 👇 FIX: Terminal glow is hidden on mobile */}
                    <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-violet-600/5 rounded-full blur-[80px] pointer-events-none"></div>

                    {terminalLogs.map((log, index) => (
                      <motion.div 
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: terminalStep >= index ? 1 : 0, x: terminalStep >= index ? 0 : -10 }}
                        transition={{ duration: 0.3 }}
                        className={`${index === terminalLogs.length - 1 && terminalStep >= index ? 'text-green-400 font-bold' : 'text-gray-400'} will-change-transform will-change-opacity`}
                      >
                        {log}
                      </motion.div>
                    ))}

                    <motion.div 
                      animate={{ opacity: [1, 0, 1] }} 
                      transition={{ duration: 1, repeat: Infinity }}
                      className="w-2 h-4 bg-violet-400 mt-1 inline-block will-change-opacity"
                    />
                 </div>

                 {/* 👇 FIX: Hardware accelerated the laser line */}
                 <motion.div 
                    animate={{ top: ["0%", "100%", "0%"] }}
                    transition={{ duration: 6, ease: "linear", repeat: Infinity }}
                    className="absolute left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-violet-500/40 to-transparent z-30 shadow-none md:shadow-[0_0_15px_rgba(139,92,246,0.6)] will-change-transform"
                 />
              </div>
          </div>
      </motion.div>

    </section>
  );
}

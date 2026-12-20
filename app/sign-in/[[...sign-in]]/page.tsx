"use client";

import { SignIn } from "@clerk/nextjs";
import AuthStatus from "@/components/AuthStatus";
import { authAppearance } from "@/components/authAppearance";
import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, ArrowLeft } from "lucide-react";

export default function SignInPage() {
  return (
    <div className="min-h-screen pt-20 pb-10 bg-[#020203] flex flex-col items-center justify-center relative overflow-hidden selection:bg-violet-500/30">
      
      {/* --- 1. THE DEEP NEBULA (Layered Blurred Background) --- */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, -30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-10%] w-[80vw] h-[80vh] bg-violet-600/20 blur-[150px] rounded-full" 
        />
        <motion.div 
          animate={{ scale: [1, 1.3, 1], x: [0, -60, 0], y: [0, 40, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[-20%] right-[-10%] w-[70vw] h-[70vh] bg-indigo-900/30 blur-[180px] rounded-full" 
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vh] bg-purple-500/10 blur-[120px] rounded-full" />
      </div>

      {/* --- 2. HOLOGRAPHIC BACKGROUND TEXT --- */}
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-0"
      >
        <h1 className="text-[16vw] font-black text-white/[0.02] tracking-tighter uppercase italic select-none blur-[4px]">
          Welcome
        </h1>
      </motion.div>

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      {/* --- TOP NAV --- */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}
        className="absolute top-8 left-8 z-20"
      >
        <Link href="/" className="flex items-center gap-2 text-sm font-bold text-zinc-500 hover:text-white transition-colors">
          <ArrowLeft size={16} /> Back to home
        </Link>
      </motion.div>

      {/* --- 3. THE SHOWSTOPPER: EDGE-LIT GLASS CARD --- */}
      <motion.div
        initial={{ opacity: 0, y: 40, rotateX: 10, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        transition={{ type: "spring", damping: 25, stiffness: 100, duration: 0.8 }}
        className="relative z-10 w-full max-w-md px-3 sm:px-6"
        style={{ perspective: "1200px" }}
      >
        <div className="relative">
          
          <div className="relative rounded-[2.5rem] p-[2px] overflow-hidden shadow-[0_0_80px_rgba(139,92,246,0.2)]">
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }} className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent_0_300deg,#8b5cf6_360deg)]" />
            
            {/* Added min-height to prevent the collapse lag */}
            <div className="relative bg-[#080809]/90 backdrop-blur-3xl rounded-[calc(2.5rem-2px)] p-2 border border-white/5 min-h-[500px] flex flex-col justify-center">
              
              <div className="absolute top-0 inset-x-12 h-px bg-gradient-to-r from-transparent via-violet-400/40 to-transparent" />

              <AuthStatus>
                <motion.div 
                  initial={{ opacity: 0, filter: "blur(8px)" }} 
                  animate={{ opacity: 1, filter: "blur(0px)" }} 
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <SignIn appearance={authAppearance} />
                </motion.div>
              </AuthStatus>

            </div>
          </div>
        </div>

        {/* Floating Branding Badge */}
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 px-4 py-2 bg-white/5 border border-white/10 rounded-full backdrop-blur-md">
            <Sparkles size={12} className="text-violet-500" />
            Secure Authentication
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
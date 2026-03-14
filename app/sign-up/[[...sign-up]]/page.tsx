"use client";

import { SignUp, ClerkLoaded, ClerkLoading } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, ArrowLeft, Loader2 } from "lucide-react";

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-[#020203] flex flex-col items-center justify-center relative overflow-hidden selection:bg-violet-500/30">
      
      {/* --- 1. THE DEEP NEBULA --- */}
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
        <h1 className="text-[18vw] font-black text-white/[0.02] tracking-tighter uppercase italic select-none blur-[4px]">
          Create
        </h1>
      </motion.div>

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      {/* --- TOP NAV --- */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}
        className="absolute top-8 left-8 z-20"
      >
        <Link href="/" className="flex items-center gap-2 text-sm font-bold text-zinc-500 hover:text-white transition-colors">
          <ArrowLeft size={16} /> Exit to Dashboard
        </Link>
      </motion.div>

      {/* --- 3. THE SHOWSTOPPER: EDGE-LIT GLASS CARD --- */}
      <motion.div
        initial={{ opacity: 0, y: 40, rotateX: -10, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        transition={{ type: "spring", damping: 25, stiffness: 100, duration: 0.8 }}
        className="relative z-10 w-full max-w-md px-6"
        style={{ perspective: "1200px" }}
      >
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="relative">
          
          <div className="relative rounded-[2.5rem] p-[2px] overflow-hidden shadow-[0_0_80px_rgba(139,92,246,0.2)]">
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }} className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent_0_300deg,#8b5cf6_360deg)]" />
            
            {/* Added a min-height here so the card doesn't collapse while loading */}
            <div className="relative bg-[#080809]/90 backdrop-blur-3xl rounded-[calc(2.5rem-2px)] p-2 border border-white/5 min-h-[500px] flex flex-col justify-center">
              
              <div className="absolute top-0 inset-x-12 h-px bg-gradient-to-r from-transparent via-violet-400/40 to-transparent" />

              {/* --- THE FIX: CUSTOM LOADING STATE --- */}
              <ClerkLoading>
                <div className="flex flex-col items-center justify-center h-full w-full opacity-80">
                  {/* Premium glowing spinner */}
                  <div className="relative w-12 h-12 flex items-center justify-center mb-6">
                    <motion.div 
                      animate={{ rotate: 360 }} 
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 rounded-full border-2 border-violet-500/20 border-t-violet-500"
                    />
                    <Sparkles className="text-violet-500/50" size={16} />
                  </div>
                  <motion.p 
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    className="text-[10px] font-black tracking-[0.3em] text-violet-400 uppercase"
                  >
                    Establishing Connection
                  </motion.p>
                  <p className="text-[9px] text-zinc-600 font-bold uppercase tracking-widest mt-2">
                    Securing node sequence...
                  </p>
                </div>
              </ClerkLoading>

              {/* --- THE FORM (Fades in smoothly after loading) --- */}
              <ClerkLoaded>
                <motion.div 
                  initial={{ opacity: 0, filter: "blur(8px)" }} 
                  animate={{ opacity: 1, filter: "blur(0px)" }} 
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <SignUp
                    appearance={{
                      baseTheme: dark,
                      variables: {
                        colorBackground: "transparent", 
                        colorInputBackground: "rgba(255,255,255,0.03)",
                        colorInputText: "white",
                        colorPrimary: "#8b5cf6",
                        colorText: "white",
                        colorTextSecondary: "#71717a",
                      },
                      layout: { socialButtonsPlacement: "top", logoPlacement: "none" },
                      elements: {
                        rootBox: "w-full",
                        cardBox: "shadow-none",
                        card: "bg-transparent shadow-none w-full p-6 md:p-8",
                        headerTitle: "text-white font-black text-3xl tracking-tight text-center",
                        headerSubtitle: "text-zinc-500 font-medium text-center mt-1",
                        socialButtonsBlockButton: "bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-violet-500/50 transition-all rounded-2xl h-14",
                        socialButtonsBlockButtonText: "font-bold text-sm",
                        dividerLine: "bg-white/10",
                        dividerText: "text-zinc-600 font-black tracking-widest text-[10px] uppercase",
                        formFieldLabel: "text-zinc-500 font-bold text-[10px] uppercase tracking-wider",
                        formFieldInput: "bg-white/5 border border-white/10 text-white rounded-xl h-12 focus:ring-1 focus:ring-violet-500 transition-all",
                        formButtonPrimary: "bg-white text-black hover:bg-zinc-200 font-black rounded-xl h-12 transition-transform active:scale-95",
                        footerActionText: "text-zinc-500 font-medium",
                        footerActionLink: "text-violet-400 hover:text-violet-300 font-black transition-colors",
                      }
                    }}
                  />
                </motion.div>
              </ClerkLoaded>

            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 px-4 py-2 bg-white/5 border border-white/10 rounded-full backdrop-blur-md">
            <Sparkles size={12} className="text-violet-500" />
            {/* Designed by Vamsi Bairi */}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
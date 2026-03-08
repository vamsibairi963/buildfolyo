"use client";

import { SignUp } from "@clerk/nextjs";
import { Sparkles } from "lucide-react";
import Link from "next/link";

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col md:flex-row relative overflow-hidden">
      
      {/* --- BACKGROUND EFFECTS --- */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[800px] h-[800px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" />

      {/* --- LEFT SIDE: BRANDING & COPY --- */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-24 relative z-10 pt-16 md:pt-0">
         <Link href="/" className="text-2xl font-black text-white tracking-tighter mb-12 flex items-center gap-1 w-max hover:opacity-80 transition-opacity">
           Build<span className="text-violet-500">Folyo.</span>
         </Link>
         
         <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-white mb-6 tracking-tighter leading-[1.05]">
           Start building.<br/>
           <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">
             Ship faster.
           </span>
         </h1>
         
         <p className="text-zinc-400 text-lg md:text-xl max-w-md font-medium mb-10 leading-relaxed">
           Create your account in seconds. Use your GitHub profile to instantly generate a portfolio that stands out to recruiters.
         </p>
         
         <div className="flex items-center gap-3 text-sm font-bold text-zinc-500 bg-white/5 border border-white/10 w-max px-4 py-2 rounded-full">
           <Sparkles size={16} className="text-violet-400" />
           Free forever. Upgrade when you need.
         </div>
      </div>

      {/* --- RIGHT SIDE: CUSTOMIZED CLERK UI --- */}
      <div className="flex-1 flex items-center justify-center p-8 relative z-10">
        <div className="relative w-full max-w-md">
          
          {/* Subtle glowing border behind the Clerk Card */}
          <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-[2rem] blur opacity-20" />
          
          <SignUp
            appearance={{
              layout: {
                socialButtonsPlacement: "top", // Forces GitHub button to the very top
                logoPlacement: "none",
              },
              elements: {
                rootBox: "w-full relative z-10",
                card: "bg-[#0A0A0A]/80 backdrop-blur-2xl border border-white/10 shadow-2xl rounded-[2rem] w-full",
                headerTitle: "text-white font-black text-3xl tracking-tight",
                headerSubtitle: "text-zinc-400 font-medium",
                
                // GitHub Button Styling
                socialButtonsBlockButton: "bg-white text-black hover:bg-gray-200 transition-all border-none rounded-xl h-12",
                socialButtonsBlockButtonText: "font-black text-sm",
                
                // Dividers
                dividerLine: "bg-white/10",
                dividerText: "text-zinc-500 font-medium",
                
                // Email/Password Input Styling
                formFieldLabel: "text-zinc-400 font-bold text-xs uppercase tracking-wider",
                formFieldInput: "bg-black/50 border border-white/10 text-white rounded-xl h-12 focus:ring-violet-500 focus:border-violet-500 transition-all",
                formButtonPrimary: "bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-xl h-12 transition-colors",
                
                // Footer text
                footerActionText: "text-zinc-500 font-medium",
                footerActionLink: "text-violet-400 hover:text-violet-300 font-bold",
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}
"use client";

import { X, Code, Globe, Layout, Smartphone, AlertTriangle, Zap, Server, Fingerprint } from "lucide-react";
import { motion } from "framer-motion";

const Comparison = () => {
  return (
    <section className="relative isolate py-32 bg-[#000] overflow-hidden font-sans [contain:paint]">
      
      {/* 🌟 OPTIMIZED MACRO BACKGROUND EFFECTS 🌟 */}
      {/* Desktop: Full heavy blend mode */}
      <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-violet-900/10 blur-[150px] rounded-full pointer-events-none" />
      {/* Mobile: Lightweight glow, no blend mode to save GPU */}
      <div className="md:hidden absolute top-1/4 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-violet-900/20 blur-[80px] rounded-full pointer-events-none" />
      
      <div className="hidden md:block absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.08] pointer-events-none"></div>
      
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* --- HEADLINE --- */}
        <div className="text-center mb-24 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md shadow-inner">
             <span className="w-2 h-2 rounded-full bg-gray-500 animate-pulse"></span>
             <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Workflow Analysis</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter">
            Stop building from <span className="text-gray-600 line-through decoration-red-500/50 decoration-[3px]">scratch.</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl font-medium">
            Your time is too valuable for boilerplate code. See why top developers have shifted from manual engineering to the Folyo architecture.
          </p>
        </div>

        {/* --- COMPARISON GRID --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* ========================================== */}
          {/* LEFT: THE LEGACY WORKFLOW (Red/Dim Vibes)  */}
          {/* ========================================== */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="bg-[#050505] border border-white/5 rounded-[3rem] p-8 md:p-14 relative flex flex-col justify-between will-change-transform will-change-opacity"
          >
            {/* Faint Red Glow inside the card */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-900/5 rounded-full blur-[60px] md:blur-[80px] pointer-events-none"></div>

            <div>
                <div className="flex items-center justify-between mb-12 border-b border-white/5 pb-8">
                   <div>
                     <h3 className="text-2xl font-bold text-white mb-1">Legacy Engineering</h3>
                     <p className="text-sm text-gray-500 font-medium">The traditional manual approach.</p>
                   </div>
                   <div className="p-3 bg-red-500/10 rounded-2xl border border-red-500/20 text-red-500 hidden sm:block">
                     <AlertTriangle className="w-6 h-6" />
                   </div>
                </div>

                <div className="relative space-y-0 ml-4">
                  <div className="absolute top-4 bottom-4 left-[11px] w-[2px] border-l-2 border-dashed border-white/10 z-0"></div>
                  <LegacyStep icon={<Code />} title="Setup Boilerplate" desc="Configure Next.js, Tailwind, ESLint, and Prettier." />
                  <LegacyStep icon={<Layout />} title="UI & Responsive Design" desc="Write custom media queries. Fix broken flexboxes." />
                  <LegacyStep icon={<Server />} title="Domain & Hosting" desc="Buy domain, configure DNS records, wait for propagation." />
                  <LegacyStep icon={<Smartphone />} title="Ongoing Maintenance" desc="Update dependencies. Fix breaking changes over time." isLast />
                </div>
            </div>

            <div className="mt-12 pt-8 border-t border-white/5">
                <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black text-gray-500 uppercase tracking-widest">Time to Production</span>
                    <span className="text-lg font-mono text-gray-400">1-3 Weeks</span>
                </div>
            </div>
          </motion.div>


          {/* ========================================== */}
          {/* RIGHT: THE FOLYO WORKFLOW (Violet/Live)  */}
          {/* ========================================== */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-[#0A0A0A] border border-white/10 rounded-[3rem] p-8 md:p-14 relative flex flex-col justify-between shadow-none md:shadow-[0_0_80px_rgba(139,92,246,0.15)] overflow-hidden group/card will-change-transform will-change-opacity"
          >
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-violet-600/10 via-transparent to-transparent pointer-events-none opacity-50 group-hover/card:opacity-100 transition-opacity duration-700"></div>

            <div className="relative z-10">
                <div className="flex items-center justify-between mb-12 border-b border-white/10 pb-8">
                   <div>
                     <h3 className="text-2xl font-bold text-white mb-1">Folyo Architecture</h3>
                     <p className="text-sm text-violet-400 font-medium">The automated deployment pipeline.</p>
                   </div>
                   <div className="p-3 bg-white/10 rounded-2xl border border-white/20 text-white shadow-none md:shadow-[0_0_20px_rgba(255,255,255,0.2)] hidden sm:block">
                     <Zap className="w-6 h-6" />
                   </div>
                </div>

                <div className="relative space-y-0 ml-4">
                  {/* The Kinetic Laser Pipeline - Hardware Accelerated */}
                  <div className="absolute top-4 bottom-4 left-[11px] w-[2px] bg-white/10 z-0 overflow-hidden">
                      <motion.div 
                        animate={{ top: ["-10%", "110%"] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="absolute left-0 w-full h-1/3 bg-gradient-to-b from-transparent via-violet-400 to-transparent blur-[2px] will-change-transform"
                      />
                  </div>
                  
                  <SmartStep icon={<Layout />} title="Select Template" desc="Choose a premium, pre-optimized template architecture." />
                  <SmartStep icon={<Fingerprint />} title="Inject Identity Context" desc="Provide your GitHub link and developer bio." />
                  <SmartStep icon={<Globe />} title="Launch Production URL" desc="System auto-generates SEO, SSL, and live domain." isLast />
                </div>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10 relative z-10">
                <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black text-violet-400 uppercase tracking-widest">Time to Production</span>
                    <div className="flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full border border-white/10">
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse will-change-opacity"></span>
                        <span className="text-sm font-bold text-white tracking-wide">2 Minutes</span>
                    </div>
                </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

type StepProps = { icon: React.ReactNode; title: string; desc: string; isLast?: boolean };

const LegacyStep = ({ icon, title, desc, isLast }: StepProps) => (
  <div className="relative pl-10 md:pl-12 pb-10 group/step cursor-default">
    <div className="absolute left-0 top-1 w-6 h-6 -translate-x-[11px] rounded-full bg-[#050505] border-2 border-white/10 flex items-center justify-center z-10 transition-all duration-300 group-hover/step:border-red-500/50 group-hover/step:bg-red-500/10">
        <X className="w-3 h-3 text-gray-600 group-hover/step:text-red-400 group-hover/step:scale-110 transition-all duration-300" />
    </div>
    <div className={`transition-all duration-300 group-hover/step:translate-x-1.5 ${isLast ? "opacity-60 group-hover/step:opacity-100" : "opacity-100"} will-change-transform`}>
        <div className="flex items-center gap-3 mb-2">
            <div className="text-gray-500 group-hover/step:text-red-400 transition-colors duration-300">{icon}</div>
            <h4 className="text-base font-bold text-gray-300 group-hover/step:text-white transition-colors">{title}</h4>
        </div>
        <p className="text-sm text-gray-500 leading-relaxed font-medium group-hover/step:text-gray-400 transition-colors">
            {desc}
        </p>
    </div>
  </div>
);

const SmartStep = ({ icon, title, desc, isLast }: StepProps) => (
  <div className="relative pl-10 md:pl-12 pb-10 group/step cursor-default">
    <div className="absolute left-0 top-1 w-6 h-6 -translate-x-[11px] rounded-full bg-[#0A0A0A] border-2 border-violet-500/50 shadow-none md:shadow-[0_0_15px_rgba(139,92,246,0.3)] flex items-center justify-center z-10 group-hover/step:bg-violet-600 group-hover/step:border-white transition-all duration-300">
        <div className="w-2 h-2 bg-white rounded-full group-hover/step:scale-125 transition-transform duration-300 will-change-transform"></div>
    </div>
    <div className={`transition-all duration-300 group-hover/step:translate-x-1.5 ${isLast ? "opacity-100" : "opacity-100"} will-change-transform`}>
        <div className="flex items-center gap-3 mb-2">
            <div className="text-violet-400 group-hover/step:text-white group-hover/step:scale-110 transition-all duration-300 will-change-transform">{icon}</div>
            <h4 className="text-base font-bold text-white group-hover/step:text-violet-300 transition-colors">{title}</h4>
        </div>
        <p className="text-sm text-gray-400 leading-relaxed font-medium group-hover/step:text-gray-300 transition-colors">
            {desc}
        </p>
    </div>
  </div>
);

export default Comparison;

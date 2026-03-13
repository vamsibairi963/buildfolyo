"use client";

import { motion } from "framer-motion";
import { MonitorPlay, Zap, BarChart2, Search, Smartphone, Rocket, Activity, Link2 } from "lucide-react";
import { useState, useEffect } from "react";

const Features = () => {
  const [typedName, setTypedName] = useState("");
  const fullName = "your-name";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTypedName(fullName.slice(0, i));
      i++;
      if (i > fullName.length) i = 0;
    }, 300);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="features" className="py-32 bg-[#000] relative isolate overflow-hidden font-sans [contain:paint]">
      
      {/* 🌟 OPTIMIZED MACRO GLOWS 🌟 */}
      {/* Desktop only glows */}
      <div className="hidden md:block absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-violet-600/15 blur-[120px] rounded-full pointer-events-none" />
      <div className="hidden md:block absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />
      {/* Mobile safe glows */}
      <div className="md:hidden absolute top-[10%] left-0 w-[250px] h-[250px] bg-violet-600/15 blur-[60px] rounded-full pointer-events-none" />
      
      <div className="hidden md:block absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.08] pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* --- HEADER --- */}
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-20 md:mb-32 flex flex-col items-center will-change-transform will-change-opacity"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md">
             <Rocket className="w-3.5 h-3.5 text-violet-400" />
             <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Enterprise Infrastructure</span>
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tighter">
            Ship faster. <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-600">Look expensive.</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl font-medium">
            Automated SEO, edge-network routing, and real-time studio editing. We handle the dev-ops so you can focus on landing the job.
          </p>
        </motion.div>

        {/* --- THE FLAWLESS BENTO GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[300px]">
          
          {/* 1. Real-Time Studio */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
            className="col-span-1 md:col-span-2 lg:col-span-2 row-span-1 md:row-span-2 bg-[#050505] border border-white/10 rounded-[2.5rem] p-8 md:p-10 relative overflow-hidden group shadow-none md:shadow-[0_0_50px_rgba(0,0,0,0.5)] hover:border-violet-500/30 transition-colors duration-500 will-change-transform will-change-opacity"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            
            <div className="relative z-10 h-full flex flex-col">
                <div>
                    <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-inner will-change-transform">
                        <MonitorPlay className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-3">Real-Time Studio</h3>
                    <p className="text-gray-400 font-medium max-w-sm">Edit your data and watch your architecture react instantly. Zero deployment waiting times. What you see is exactly what ships.</p>
                </div>

                <div className="absolute -bottom-16 -right-16 w-[120%] h-[60%] bg-[#0A0A0A] border border-white/10 rounded-t-3xl shadow-[0_0_80px_rgba(0,0,0,0.9)] hidden sm:flex overflow-hidden transform group-hover:-translate-y-4 group-hover:-translate-x-4 transition-transform duration-700 will-change-transform">
                    <div className="w-[35%] bg-[#050505] border-r border-white/5 p-5 flex flex-col gap-3">
                        <div className="h-3 w-1/3 bg-gray-600 rounded-sm mb-2"></div>
                        <div className="h-8 w-full bg-violet-500/10 border border-violet-500/30 rounded-lg flex items-center px-3 relative overflow-hidden">
                            <div className="w-1.5 h-4 bg-violet-400 animate-pulse rounded-sm will-change-opacity"></div>
                            <motion.div animate={{ left: ["-100%", "200%"] }} transition={{ duration: 2, repeat: Infinity }} className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent will-change-transform"></motion.div>
                        </div>
                        <div className="h-8 w-full bg-white/5 rounded-lg"></div>
                        <div className="h-8 w-full bg-white/5 rounded-lg"></div>
                    </div>
                    <div className="flex-1 p-6 relative flex items-center justify-center bg-gradient-to-br from-[#0A0A0A] to-[#000]">
                         <div className="w-full max-w-[220px] bg-[#111] border border-white/10 rounded-xl p-5 shadow-2xl relative overflow-hidden">
                             <motion.div animate={{ top: ["-50%", "150%"] }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="absolute left-0 right-0 h-[2px] bg-violet-500/50 shadow-[0_0_15px_rgba(139,92,246,0.8)] z-20 will-change-transform"></motion.div>
                             <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-violet-500 to-fuchsia-500 mb-4 shadow-lg"></div>
                             <div className="h-4 w-3/4 bg-white mx-auto ml-0 rounded mb-2 shadow-[0_0_10px_rgba(255,255,255,0.2)]"></div>
                             <div className="h-2 w-1/2 bg-gray-500 rounded mb-4"></div>
                             <div className="flex gap-2">
                                <div className="h-6 w-16 bg-white/10 rounded-md"></div>
                                <div className="h-6 w-6 bg-white/10 rounded-md"></div>
                             </div>
                         </div>
                    </div>
                </div>
            </div>
          </motion.div>

          {/* 2. Free Subdomain */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.15 }}
            className="col-span-1 md:col-span-1 lg:col-span-1 row-span-1 bg-[#050505] border border-white/10 rounded-[2.5rem] p-8 relative overflow-hidden group hover:border-fuchsia-500/30 transition-colors duration-500 flex flex-col justify-between will-change-transform will-change-opacity"
          >
            <div className="relative z-10">
                <Link2 className="w-6 h-6 text-fuchsia-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Free Subdomain</h3>
                <p className="text-sm text-gray-400 font-medium">Claim your professional buildfolyo.com URL instantly.</p>
            </div>
            <div className="mt-6 flex items-center bg-[#0A0A0A] border border-white/10 rounded-xl p-3 shadow-inner transform group-hover:-translate-y-1 transition-transform duration-500 will-change-transform">
                <span className="w-2 h-2 rounded-full bg-green-500 mr-2 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse will-change-opacity"></span>
                <span className="text-xs font-mono text-white font-bold">{typedName}<span className="animate-pulse text-fuchsia-400 will-change-opacity">|</span></span>
                <span className="text-xs font-mono text-gray-500">.buildfolyo.com</span>
                
            </div>
          </motion.div>

          {/* 3. Automated SEO */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}
            className="col-span-1 md:col-span-1 lg:col-span-1 row-span-1 lg:row-span-2 bg-[#050505] border border-white/10 rounded-[2.5rem] p-8 relative overflow-hidden group hover:border-green-500/30 transition-colors duration-500 flex flex-col justify-between will-change-transform will-change-opacity"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10">
                <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center mb-6">
                    <Search className="w-5 h-5 text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Automated SEO</h3>
                <p className="text-sm text-gray-400 font-medium mb-8">We automatically generate OpenGraph tags and metadata to rank you higher.</p>
            </div>
            <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 shadow-inner transform group-hover:-translate-y-2 transition-transform duration-500 relative z-10 mt-auto will-change-transform">
                <div className="text-[10px] text-gray-500 font-mono mb-1">buildfolyo.com/{fullName}</div>
                <div className="text-sm text-blue-400 font-bold mb-2">Top Software Engineer Portfolio</div>
                <div className="space-y-1.5">
                    <motion.div initial={{ width: "0%" }} whileInView={{ width: "100%" }} transition={{ duration: 1, delay: 0.5 }} className="h-2 bg-gray-600 rounded will-change-transform"></motion.div>
                    <motion.div initial={{ width: "0%" }} whileInView={{ width: "80%" }} transition={{ duration: 1, delay: 0.7 }} className="h-2 bg-gray-700 rounded will-change-transform"></motion.div>
                </div>
            </div>
          </motion.div>

          {/* 4. Edge Routing */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.25 }}
            className="col-span-1 md:col-span-1 lg:col-span-1 row-span-1 bg-[#050505] border border-white/10 rounded-[2.5rem] p-8 relative overflow-hidden group hover:border-blue-500/30 transition-colors duration-500 will-change-transform will-change-opacity"
          >
            <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-100 transition-opacity duration-700">
                <div className="relative flex h-16 w-16 items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-20 will-change-transform will-change-opacity"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,1)]"></span>
                </div>
            </div>
            <div className="relative z-10 h-full flex flex-col justify-end">
                <Zap className="w-6 h-6 text-blue-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Edge Routing</h3>
                <p className="text-sm text-gray-400 font-medium">Deployed globally. Loads in milliseconds.</p>
            </div>
          </motion.div>

          {/* 5. Deep Analytics */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}
            className="col-span-1 md:col-span-2 lg:col-span-3 row-span-1 bg-[#050505] border border-white/10 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden group hover:border-violet-500/30 transition-colors duration-500 flex flex-col lg:flex-row items-center justify-between gap-12 will-change-transform will-change-opacity"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-violet-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            
            <div className="relative z-10 lg:w-2/5 w-full">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 mb-6">
                    <Activity className="w-3.5 h-3.5 text-violet-400" />
                    <span className="text-[10px] font-bold text-violet-400 uppercase tracking-widest">Pro Analytics</span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-3">Telemetry Data</h3>
                <p className="text-gray-400 font-medium leading-relaxed">Track unique visitors, total views, and engagement metrics in real-time. Know exactly when recruiters are looking at your architecture.</p>
            </div>

            <div className="w-full lg:w-3/5 h-40 lg:h-full relative opacity-50 group-hover:opacity-100 transition-opacity duration-500 hidden sm:block">
                <svg viewBox="0 0 600 200" className="w-full h-full drop-shadow-none md:drop-shadow-[0_0_20px_rgba(139,92,246,0.6)]" preserveAspectRatio="none">
                    <motion.path 
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        transition={{ duration: 2.5, ease: "easeOut" }}
                        d="M0 160 Q 50 80 100 120 T 250 100 T 400 140 T 500 60 T 600 40" 
                        fill="none" 
                        stroke="#A78BFA" 
                        strokeWidth="4" 
                        strokeLinecap="round" 
                        className="will-change-transform"
                    />
                    <path d="M0 200 L 0 160 Q 50 80 100 120 T 250 100 T 400 140 T 500 60 T 600 40 L 600 200 Z" fill="url(#massive-chart-grad)" opacity="0.3" />
                    <defs>
                        <linearGradient id="massive-chart-grad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#A78BFA" />
                            <stop offset="100%" stopColor="transparent" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>
          </motion.div>

          {/* 6. Liquid Mobile */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.35 }}
            className="col-span-1 md:col-span-1 lg:col-span-1 row-span-1 bg-[#050505] border border-white/10 rounded-[2.5rem] p-8 relative overflow-hidden group hover:border-pink-500/30 transition-colors duration-500 flex flex-col justify-end will-change-transform will-change-opacity"
          >
            <div className="absolute top-[-20%] right-[-10%] w-32 h-48 border-4 border-white/10 rounded-3xl bg-[#0A0A0A] shadow-2xl transform rotate-12 group-hover:rotate-0 group-hover:scale-110 transition-transform duration-500 flex flex-col p-2 gap-2 will-change-transform hidden sm:flex">
                <div className="w-1/2 h-2 bg-white/20 rounded-full mx-auto mb-2"></div>
                <div className="w-full h-8 bg-pink-500/20 rounded-lg"></div>
                <div className="w-full h-full bg-white/5 rounded-lg"></div>
            </div>
            <div className="relative z-10">
                <Smartphone className="w-6 h-6 text-pink-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Liquid Mobile</h3>
                <p className="text-sm text-gray-400 font-medium">Natively responsive.</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Features;

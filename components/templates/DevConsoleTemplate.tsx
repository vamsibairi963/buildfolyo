"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Activity, Database, Server, ShieldCheck, Terminal, Cpu, HardDrive, Wifi } from "lucide-react";

export default function DevConsoleTemplate({ data }: { data: any }) {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    // High-performance OLED black background
    <div className="min-h-screen bg-black text-green-500 font-mono selection:bg-green-500/30 selection:text-white p-4 md:p-8">
      
      {/* --- TOP SYSTEM STATUS BAR --- */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-green-900/50 pb-4 mb-8 text-[10px] md:text-xs tracking-widest uppercase">
        <div className="flex gap-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span>System: Operational</span>
          </div>
          <div className="hidden sm:block">Host: {data?.name?.toLowerCase().replace(/\s+/g, '-') || "dev-node-01"}</div>
          <div className="hidden md:block text-green-900">Uptime: 99.999%</div>
        </div>
        <div className="flex gap-6 items-center">
          <div className="flex items-center gap-2">
            <Wifi className="w-3 h-3" /> <span>LATENCY: 12ms</span>
          </div>
          <div className="font-bold border border-green-500/30 px-2 py-0.5 rounded">{time}</div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
        
        {/* --- LEFT: CORE CONFIG (Bio & Stats) --- */}
        <div className="lg:col-span-4 space-y-6">
          <motion.section 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="border border-green-900/30 bg-green-950/5 p-6 rounded-lg will-change-opacity"
          >
            <div className="flex items-center gap-2 mb-6 text-xs font-bold text-green-400/70 border-b border-green-900/30 pb-2">
               <ShieldCheck className="w-4 h-4" /> AUTH_USER_PROFILE
            </div>
            <div className="space-y-4">
              <h1 className="text-3xl font-black tracking-tighter text-white uppercase">{data?.name || "SYS_ADMIN"}</h1>
              <p className="text-sm text-green-400 font-bold bg-green-500/10 px-2 py-1 inline-block border border-green-500/20">{data?.role || "Infrastucture Engineer"}</p>
              <p className="text-xs leading-relaxed text-gray-400 mt-4 border-l-2 border-green-900/50 pl-4 italic">
                "{data?.bio || "Architecting high-availability systems and optimized data pipelines."}"
              </p>
            </div>
          </motion.section>

          {/* HARDWARE RESOURCES (Skills) */}
          <section className="border border-green-900/30 bg-green-950/5 p-6 rounded-lg">
            <div className="flex items-center gap-2 mb-6 text-xs font-bold text-green-400/70 border-b border-green-900/30 pb-2">
               <Cpu className="w-4 h-4" /> RESOURCE_UTILIZATION
            </div>
            <div className="space-y-6">
              {data?.skills?.map((skill: string, i: number) => {
                const load = 70 + ((i * 7) % 25);
                return (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-[10px] uppercase font-bold">
                      <span>{skill}</span>
                      <span className="text-green-400">{load}% LOAD</span>
                    </div>
                    <div className="h-1 bg-green-900/30 rounded-full overflow-hidden">
                       <motion.div 
                        initial={{ width: 0 }} whileInView={{ width: `${load}%` }} transition={{ duration: 1 }}
                        className="h-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)] will-change-transform"
                       />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* --- RIGHT: SYSTEM LOGS & PROJECTS --- */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* DEPLOYMENT HISTORY (Experience) */}
          {data?.experience?.length > 0 && (
            <motion.section 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              className="border border-green-900/30 bg-green-950/5 p-6 rounded-lg will-change-transform"
            >
              <div className="flex items-center gap-2 mb-6 text-xs font-bold text-green-400/70 border-b border-green-900/30 pb-2">
                 <Activity className="w-4 h-4" /> DEPLOYMENT_LOGS
              </div>
              <div className="space-y-4 font-mono text-[11px] md:text-xs">
                {data.experience.map((job: any, i: number) => (
                  <div key={i} className="flex gap-4 group">
                    <span className="text-green-900 shrink-0">[{job.duration}]</span>
                    <div>
                      <span className="text-white font-bold uppercase">{job.role}</span>
                      <span className="text-green-900 mx-2">--at</span>
                      <span className="text-green-400">{job.company}</span>
                      <p className="text-gray-500 mt-1 max-w-2xl line-clamp-2 group-hover:line-clamp-none transition-all cursor-help">{">"} {job.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {/* ACTIVE INSTANCES (Projects) */}
          {data?.projects?.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-green-400/70">
                 <Database className="w-4 h-4" /> ACTIVE_INSTANCES
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.projects.map((project: any, i: number) => (
                  <motion.div 
                    key={i} whileHover={{ scale: 1.02 }}
                    className="border border-green-900/30 bg-[#050505] p-5 rounded-lg hover:border-green-500 transition-colors will-change-transform"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-bold text-white uppercase tracking-tight">{project.title}</h3>
                      <div className="flex gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        <span className="text-[9px] text-green-500 uppercase font-black">Online</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-gray-400 mb-6 leading-relaxed h-12 line-clamp-3">
                      {project.desc}
                    </p>
                    <div className="flex justify-between items-center border-t border-green-900/30 pt-4">
                      <div className="flex gap-1">
                        {project.tech?.slice(0, 2).map((t: string, j: number) => (
                          <span key={j} className="text-[8px] bg-green-900/20 px-1.5 py-0.5 border border-green-500/20 uppercase tracking-tighter">{t}</span>
                        ))}
                      </div>
                      <div className="flex gap-4">
                        {project.link && <a href={project.link} className="text-green-500 hover:text-white transition-colors"><Server size={14} /></a>}
                        {project.github && <a href={project.github} className="text-gray-600 hover:text-white transition-colors"><HardDrive size={14} /></a>}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          )}

        </div>
      </main>

      {/* --- RECOVERY FOOTER --- */}
      <footer className="mt-12 pt-8 border-t border-green-900/50 flex flex-col md:flex-row gap-6 justify-between text-[10px] text-green-900 uppercase font-bold tracking-widest">
         <div>© {new Date().getFullYear()} devdeck-core-engine // build v4.2.0</div>
         <div className="flex gap-8">
            <span className="hover:text-green-500 cursor-pointer transition-colors">Emergency Protocol</span>
            <span className="hover:text-green-500 cursor-pointer transition-colors">Terminals: Connected</span>
         </div>
      </footer>
    </div>
  );
}
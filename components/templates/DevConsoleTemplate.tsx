"use client";
import type { PortfolioData } from "@/types/portfolio";
import { useMounted } from "@/lib/hooks/useMounted";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Activity, Database, Server, ShieldCheck, Cpu, HardDrive, Wifi, GraduationCap, Github, Linkedin, Twitter } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function DevConsoleTemplate({ data }: { data: PortfolioData }) {
  // 1. HYDRATION ERROR PREVENTION & TIME SYNC
  const mounted = useMounted();
  const [time, setTime] = useState(() => new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!mounted || !data) return null;

  // 2. STRICT EXISTENCE CHECKS
  const hasSkills = data.skills && data.skills.length > 0;
  const hasExperience = data.experience && data.experience.length > 0;
  const hasEducation = data.education && data.education.length > 0;
  const hasProjects = data.projects && data.projects.length > 0;
  const hasSocials = data.socials && (data.socials.github || data.socials.linkedin || data.socials.twitter || data.socials.leetcode);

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
          <div className="font-bold border border-green-500/30 px-2 py-0.5 rounded min-w-[90px] text-center">
            {time || "00:00:00"}
          </div>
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
              <p className="text-sm text-green-400 font-bold bg-green-500/10 px-2 py-1 inline-block border border-green-500/20">{data?.role || "Infrastructure Engineer"}</p>
              
              {data?.bio && (
                <p className="text-xs leading-relaxed text-gray-400 mt-4 border-l-2 border-green-900/50 pl-4 italic">
                  &quot;{data.bio}&quot;
                </p>
              )}

              {/* Social Nodes mapped securely */}
              {hasSocials && (
                <div className="mt-6 flex flex-wrap gap-4 border-t border-green-900/30 pt-4">
                  {data.socials.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-green-700 hover:text-green-400 transition-colors"><Github size={18} /></a>}
                  {data.socials.linkedin && <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="text-green-700 hover:text-green-400 transition-colors"><Linkedin size={18} /></a>}
                  {data.socials.twitter && <a href={data.socials.twitter} target="_blank" rel="noreferrer" className="text-green-700 hover:text-green-400 transition-colors"><Twitter size={18} /></a>}
                  {data.socials.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-green-700 hover:text-green-400 transition-colors"><LeetCodeIcon className="w-[18px] h-[18px]" /></a>}
                </div>
              )}
            </div>
          </motion.section>

          {/* HARDWARE RESOURCES (Skills) */}
          {hasSkills && (
            <section className="border border-green-900/30 bg-green-950/5 p-6 rounded-lg">
              <div className="flex items-center gap-2 mb-6 text-xs font-bold text-green-400/70 border-b border-green-900/30 pb-2">
                 <Cpu className="w-4 h-4" /> RESOURCE_UTILIZATION
              </div>
              <div className="space-y-6">
                {data.skills.map((skill: string, i: number) => {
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
          )}
        </div>

        {/* --- RIGHT: SYSTEM LOGS & PROJECTS --- */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* DEPLOYMENT HISTORY (Experience) */}
          {hasExperience && (
            <motion.section 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              className="border border-green-900/30 bg-green-950/5 p-6 rounded-lg will-change-transform"
            >
              <div className="flex items-center gap-2 mb-6 text-xs font-bold text-green-400/70 border-b border-green-900/30 pb-2">
                 <Activity className="w-4 h-4" /> DEPLOYMENT_LOGS
              </div>
              <div className="space-y-4 font-mono text-[11px] md:text-xs">
                {data.experience.map((job, i: number) => (
                  <div key={i} className="flex gap-4 group">
                    <span className="text-green-900 shrink-0">[{job.duration}]</span>
                    <div>
                      <span className="text-white font-bold uppercase">{job.role}</span>
                      <span className="text-green-900 mx-2">--at</span>
                      <span className="text-green-400">{job.company}</span>
                      {job.description && (
                        <p className="text-gray-500 mt-1 max-w-2xl line-clamp-2 group-hover:line-clamp-none transition-all cursor-help">{">"} {job.description || job.desc}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {/* ACADEMIC RECORDS (Education) */}
          {hasEducation && (
            <motion.section 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
              className="border border-green-900/30 bg-green-950/5 p-6 rounded-lg will-change-transform"
            >
              <div className="flex items-center gap-2 mb-6 text-xs font-bold text-green-400/70 border-b border-green-900/30 pb-2">
                 <GraduationCap className="w-4 h-4" /> ACADEMIC_RECORDS
              </div>
              <div className="space-y-4 font-mono text-[11px] md:text-xs">
                {data.education.map((edu, i: number) => (
                  <div key={i} className="flex gap-4">
                    <span className="text-green-900 shrink-0">[{edu.duration || edu.year}]</span>
                    <div>
                      <span className="text-white font-bold uppercase">{edu.degree}</span>
                      <span className="text-green-900 mx-2">--at</span>
                      <span className="text-green-400">{edu.school || edu.institution}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {/* ACTIVE INSTANCES (Projects) */}
          {hasProjects && (
            <section className="space-y-4 pt-2">
              <div className="flex items-center gap-2 text-xs font-bold text-green-400/70">
                 <Database className="w-4 h-4" /> ACTIVE_INSTANCES
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.projects.map((project, i: number) => (
                  <motion.div 
                    key={i} whileHover={{ scale: 1.02 }}
                    className="border border-green-900/30 bg-[#050505] p-5 rounded-lg hover:border-green-500 transition-colors flex flex-col justify-between will-change-transform min-h-[160px]"
                  >
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="font-bold text-white uppercase tracking-tight">{project.title}</h3>
                        <div className="flex gap-2 items-center">
                          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                          <span className="text-[9px] text-green-500 uppercase font-black">Online</span>
                        </div>
                      </div>
                      <p className="text-[11px] text-gray-400 mb-6 leading-relaxed line-clamp-3">
                        {project.desc}
                      </p>
                    </div>
                    <div className="flex justify-between items-center border-t border-green-900/30 pt-4 mt-auto">
                      <div className="flex flex-wrap gap-1">
                        {project.tech?.slice(0, 3).map((t: string, j: number) => (
                          <span key={j} className="text-[8px] bg-green-900/20 px-1.5 py-0.5 border border-green-500/20 uppercase tracking-tighter">{t}</span>
                        ))}
                      </div>
                      <div className="flex gap-4 shrink-0 ml-2">
                        {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="text-green-500 hover:text-white transition-colors"><Server size={14} /></a>}
                        {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="text-gray-600 hover:text-white transition-colors"><HardDrive size={14} /></a>}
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
         <div>© {new Date().getFullYear()} folyo-core-engine // build v4.2.0</div>
         <div className="flex gap-8">
            <span className="hover:text-green-500 cursor-pointer transition-colors">Emergency Protocol</span>
            <span className="hover:text-green-500 cursor-pointer transition-colors">Terminals: Connected</span>
         </div>
      </footer>
    </div>
  );
}
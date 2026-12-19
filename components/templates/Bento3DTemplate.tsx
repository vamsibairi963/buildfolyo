"use client";
import type { PortfolioData } from "@/types/portfolio";
import { useMounted } from "@/lib/hooks/useMounted";

import { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Github, ExternalLink, Cpu, Globe, ArrowUpRight, Mail, User, Briefcase, GraduationCap, X, Plus } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function Bento3DTemplate({ data }: { data: PortfolioData }) {
  const mounted = useMounted();
  const [expandedSection, setExpandedSection] = useState<string | null>(null);


  // 3D Tilt Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  if (!mounted) return null;

  const projects = data?.projects || [];

  return (
    <div 
      className="min-h-screen bg-[#050505] text-white font-sans p-4 md:p-12 selection:bg-indigo-500/30 overflow-x-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
    >
      <main className="max-w-7xl mx-auto relative">
        
        {/* Ambient Glow Background */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 blur-[150px] rounded-full" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 blur-[150px] rounded-full" />
        </div>

        <motion.div 
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[minmax(200px,auto)] grid-flow-dense"
        >
          {/* 1. IDENTITY TILE */}
          {(data?.name || data?.bio) && (
            <BentoCard className="md:col-span-2 md:row-span-2 p-8 md:p-12 flex flex-col justify-between group overflow-hidden">
               <div className="absolute -top-10 -right-10 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                  <User size={300} strokeWidth={1} />
               </div>
               <div className="relative z-10">
                  <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400 mb-6 bg-indigo-400/10 px-3 py-1 rounded-full border border-indigo-400/20">
                    <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse" /> Available for projects
                  </span>
                  <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-4">{data.name}</h1>
                  <p className="text-xl md:text-2xl text-zinc-400 font-medium">{data.role}</p>
               </div>
               <p className="text-zinc-500 leading-relaxed max-w-sm mt-8">{data.bio}</p>
            </BentoCard>
          )}

          {/* 2. SKILLS TILE */}
          {data?.skills?.length > 0 && (
            <BentoCard className="md:col-span-2 md:row-span-1 bg-indigo-600 border-none flex flex-col justify-center p-8 text-white relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:scale-110 transition-transform"><Cpu size={120} /></div>
               <h3 className="text-xl font-bold mb-4">Stack Architecture</h3>
               <div className="flex flex-wrap gap-2">
                  {data.skills.map((s: string, i: number) => (
                    <span key={i} className="px-3 py-1.5 bg-white/10 backdrop-blur-md border border-white/10 rounded-lg text-xs font-bold">{s}</span>
                  ))}
               </div>
            </BentoCard>
          )}

          {/* 3. PRIMARY PROJECT TILE */}
          {projects.length > 0 && (
            <BentoCard 
              onClick={() => setExpandedSection("projects")}
              className="md:col-span-2 md:row-span-2 p-0 flex flex-col group cursor-pointer overflow-hidden border-indigo-500/20 hover:border-indigo-500/50"
            >
               <div className="p-8 pb-4">
                  <div className="flex justify-between items-start mb-6">
                     <div className="w-12 h-12 bg-zinc-800 rounded-2xl flex items-center justify-center text-indigo-400"><Globe /></div>
                     <Plus className="text-zinc-600 group-hover:text-indigo-400 transition-colors" />
                  </div>
                  <h3 className="text-3xl font-bold tracking-tight mb-2">Selected Works</h3>
                  <p className="text-zinc-500 text-sm">Click to expand gallery (0{projects.length})</p>
               </div>
               <div className="mt-auto p-8 pt-0 grid grid-cols-1 gap-3">
                  {projects.slice(0, 2).map((p, i: number) => (
                    <div key={i} className="bg-zinc-800/50 p-4 rounded-2xl border border-zinc-700/50 flex justify-between items-center group/item">
                       <div>
                          <p className="font-bold text-sm">{p.title}</p>
                          <p className="text-[10px] text-zinc-500 uppercase font-black mt-1">{p.tech?.slice(0, 2).join(" • ")}</p>
                       </div>
                       <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover/item:text-white transition-colors" />
                    </div>
                  ))}
               </div>
            </BentoCard>
          )}

          {/* 4. EXPERIENCE TILE */}
          {data?.experience?.length > 0 && (
            <BentoCard 
              onClick={() => setExpandedSection("experience")}
              className="md:col-span-1 md:row-span-2 p-8 flex flex-col justify-between group cursor-pointer"
            >
               <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center text-zinc-400 mb-6 group-hover:text-indigo-400 transition-colors">
                  <Briefcase size={20} />
               </div>
               <div>
                  <h3 className="text-xl font-bold mb-1">Experience</h3>
                  <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest mb-6">Career Timeline</p>
                  <div className="space-y-4">
                     {data.experience.slice(0, 2).map((exp, i: number) => (
                        <div key={i} className="border-l border-zinc-800 pl-4 py-1">
                           <p className="text-xs font-bold text-white">{exp.role}</p>
                           <p className="text-[10px] text-zinc-500">{exp.company}</p>
                        </div>
                     ))}
                  </div>
               </div>
               <span className="text-[10px] font-black text-indigo-500 mt-6 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">VIEW ALL <ChevronRightSmall /></span>
            </BentoCard>
          )}

          {/* 5. EDUCATION TILE */}
          {data?.education?.length > 0 && (
            <BentoCard className="md:col-span-1 md:row-span-1 p-8 flex flex-col justify-between bg-zinc-900/50">
               <GraduationCap className="text-indigo-400 mb-4" />
               <div>
                  <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Education</p>
                  <h4 className="font-bold text-sm leading-tight">{data.education[0].degree}</h4>
                  <p className="text-[10px] text-zinc-400 mt-1">{data.education[0].school}</p>
               </div>
            </BentoCard>
          )}

          {/* 6. SOCIAL TILE */}
          <BentoCard className="md:col-span-1 md:row-span-1 p-8 flex flex-col justify-between bg-zinc-900">
             <div className="flex gap-3">
                {data?.socials?.github && <SocialIcon href={data.socials.github} icon={<Github size={18} />} />}
                {data?.socials?.leetcode && <SocialIcon href={data.socials.leetcode} icon={<LeetCodeIcon className="w-4 h-4" />} />}
             </div>
             <a href={`mailto:${data?.email}`} className="text-xs font-bold text-white flex items-center gap-2 hover:text-indigo-400 transition-colors">
                <Mail size={14} /> Contact
             </a>
          </BentoCard>

        </motion.div>
      </main>

      {/* EXPANDED OVERLAY SYSTEM */}
      <AnimatePresence>
        {expandedSection && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-12"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
              className="bg-zinc-900 border border-zinc-800 w-full max-w-5xl max-h-[90vh] rounded-[3rem] overflow-hidden flex flex-col"
            >
              <div className="p-8 border-b border-zinc-800 flex justify-between items-center">
                 <h2 className="text-3xl font-bold uppercase tracking-tighter">{expandedSection} Gallery</h2>
                 <button onClick={() => setExpandedSection(null)} className="p-3 bg-zinc-800 rounded-full hover:bg-white hover:text-black transition-all">
                    <X size={20} />
                 </button>
              </div>
              
              <div className="p-8 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-6">
                {expandedSection === "projects" && data.projects.map((p, i: number) => (
                  <div key={i} className="bg-zinc-800/50 p-8 rounded-3xl border border-zinc-700/30 group hover:border-indigo-500 transition-colors">
                    <div className="flex justify-between mb-4">
                      <span className="text-[10px] font-black text-indigo-400">PROJECT 0{i+1}</span>
                      <div className="flex gap-3">
                        {p.github && <a href={p.github} target="_blank"><Github size={18}/></a>}
                        {p.link && <a href={p.link} target="_blank"><ExternalLink size={18}/></a>}
                      </div>
                    </div>
                    <h4 className="text-2xl font-bold mb-2">{p.title}</h4>
                    <p className="text-zinc-500 text-sm leading-relaxed mb-6">{p.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {p.tech?.map((t: string, j: number) => (
                        <span key={j} className="text-[10px] font-bold bg-zinc-900 px-3 py-1 rounded-md">{t}</span>
                      ))}
                    </div>
                  </div>
                ))}

                {expandedSection === "experience" && data.experience.map((exp, i: number) => (
                  <div key={i} className="border-l-2 border-indigo-500 pl-8 py-4 bg-zinc-800/20 rounded-r-3xl pr-8">
                    <span className="text-xs font-mono text-zinc-500 mb-2 block">{exp.duration}</span>
                    <h4 className="text-2xl font-bold mb-1">{exp.role}</h4>
                    <p className="text-indigo-400 font-bold mb-4">{exp.company}</p>
                    <p className="text-zinc-400 text-sm leading-relaxed">{exp.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Sub-components for cleaner code
const BentoCard = ({ children, className, onClick }: { className?: string; children: React.ReactNode; onClick?: () => void }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    onClick={onClick}
    className={`bg-zinc-900/50 border border-zinc-800/50 rounded-[2.5rem] backdrop-blur-sm shadow-2xl relative transition-all duration-300 ${className}`}
  >
    {children}
  </motion.div>
);

const SocialIcon = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer" className="p-3 bg-zinc-800 rounded-full hover:bg-white hover:text-black transition-all">
    {icon}
  </a>
);

const ChevronRightSmall = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
);
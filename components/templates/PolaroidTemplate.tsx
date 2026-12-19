"use client";
import type { PortfolioData } from "@/types/portfolio";
import { useMounted } from "@/lib/hooks/useMounted";

import React from "react";
import { motion } from "framer-motion";
import { 
  Github, 
  ExternalLink, 
  Briefcase, 
  GraduationCap, 
  Mail, 
  Linkedin, 
  Code2, 
  TerminalSquare, 
  Layers
} from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function BentoDashboardTemplate({ data }: { data: PortfolioData }) {
  const mounted = useMounted();

  // Prevent hydration mismatch

  if (!mounted || !data) return null;

  // STRICT EXISTENCE CHECKS
  const hasData = (arr: unknown) => Array.isArray(arr) && arr.length > 0;
  
  const hasProjects = hasData(data.projects);
  const hasSkills = hasData(data.skills);
  const hasExperience = hasData(data.experience);
  const hasEducation = hasData(data.education);

  // Animation Variants
  const containerVariants= {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants: import("framer-motion").Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-300 font-sans selection:bg-indigo-500/30 overflow-x-hidden relative pb-24">
      
      {/* Dynamic Background Glows */}
      <div className="fixed top-[-20%] left-[-10%] w-[50vw] h-[50vh] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50vw] h-[50vh] bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none z-0" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-20 relative z-10">
        
        <motion.div 
          variants={containerVariants} 
          initial="hidden" 
          animate="show" 
          className="flex flex-col gap-6"
        >
          
          {/* ================= HERO BENTO CELL ================= */}
          <motion.div variants={itemVariants} className="w-full bg-zinc-900/40 backdrop-blur-xl border border-zinc-800/50 rounded-3xl p-8 md:p-12 shadow-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div className="space-y-4 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-800/50 border border-zinc-700/50 rounded-full text-xs font-mono text-zinc-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Open to work
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight">
                {data.name || "Developer"}
              </h1>
              <h2 className="text-xl md:text-2xl text-indigo-400 font-medium flex items-center gap-2">
                <TerminalSquare size={24} /> {data.role || "Software Engineer"}
              </h2>
              {data.bio && (
                <p className="text-zinc-400 leading-relaxed text-lg pt-2">
                  {data.bio}
                </p>
              )}
            </div>

            {/* Social Actions */}
            <div className="flex flex-row md:flex-col gap-3 shrink-0">
              {data.email && (
                <a href={`mailto:${data.email}`} className="flex items-center justify-center w-12 h-12 bg-zinc-800/50 hover:bg-indigo-500 hover:text-white border border-zinc-700/50 rounded-2xl transition-all duration-300 shadow-sm group">
                  <Mail size={20} className="group-hover:scale-110 transition-transform" />
                </a>
              )}
              {data.socials?.github && (
                <a href={data.socials.github} target="_blank" rel="noreferrer" className="flex items-center justify-center w-12 h-12 bg-zinc-800/50 hover:bg-white hover:text-black border border-zinc-700/50 rounded-2xl transition-all duration-300 shadow-sm group">
                  <Github size={20} className="group-hover:scale-110 transition-transform" />
                </a>
              )}
              {data.socials?.linkedin && (
                <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="flex items-center justify-center w-12 h-12 bg-zinc-800/50 hover:bg-[#0A66C2] hover:text-white border border-zinc-700/50 rounded-2xl transition-all duration-300 shadow-sm group">
                  <Linkedin size={20} className="group-hover:scale-110 transition-transform" />
                </a>
              )}
              {data.socials?.leetcode && (
                <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="flex items-center justify-center w-12 h-12 bg-zinc-800/50 hover:bg-[#FFA116] hover:text-white border border-zinc-700/50 rounded-2xl transition-all duration-300 shadow-sm group">
                  <LeetCodeIcon className="w-[20px] h-[20px] group-hover:scale-110 transition-transform" />
                </a>
              )}
            </div>
          </motion.div>

          {/* ================= MIDDLE BENTO ROW (FLEX ADAPTIVE) ================= */}
          {/* This container uses flex-wrap. The children use flex-1 and min-w. 
              If one section is missing, the others stretch automatically! */}
          <div className="flex flex-wrap gap-6 w-full">
            
            {/* EXPERIENCE BENTO CELL */}
            {hasExperience && (
              <motion.div variants={itemVariants} className="flex-1 min-w-[100%] lg:min-w-[400px] bg-zinc-900/40 backdrop-blur-xl border border-zinc-800/50 rounded-3xl p-8 shadow-xl">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl"><Briefcase size={24} /></div>
                  <h3 className="text-2xl font-bold text-white">Experience</h3>
                </div>
                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zinc-700/50 before:to-transparent">
                  {data.experience.map((exp, i: number) => (
                    <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                      <div className="flex items-center justify-center w-5 h-5 rounded-full border border-indigo-500 bg-zinc-900 group-hover:bg-indigo-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute left-0 md:left-1/2 -translate-x-1/2 transition-colors" />
                      <div className="w-[calc(100%-2rem)] md:w-[calc(50%-2rem)] p-4 rounded-2xl bg-zinc-800/30 border border-zinc-700/50 group-hover:border-indigo-500/50 transition-colors ml-8 md:ml-0">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                          <h4 className="font-bold text-white text-lg">{exp.role}</h4>
                          <span className="text-xs font-mono text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded-md">{exp.duration}</span>
                        </div>
                        <p className="text-sm font-medium text-zinc-400 mb-2">{exp.company}</p>
                        <p className="text-sm text-zinc-500 leading-relaxed">{(exp.description || exp.desc)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* EDUCATION BENTO CELL */}
            {hasEducation && (
              <motion.div variants={itemVariants} className="flex-1 min-w-[100%] lg:min-w-[400px] bg-zinc-900/40 backdrop-blur-xl border border-zinc-800/50 rounded-3xl p-8 shadow-xl flex flex-col">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl"><GraduationCap size={24} /></div>
                  <h3 className="text-2xl font-bold text-white">Education</h3>
                </div>
                <div className="flex flex-col gap-4 flex-1">
                  {data.education.map((edu, i: number) => (
                    <div key={i} className="p-5 rounded-2xl bg-zinc-800/30 border border-zinc-700/50 hover:border-emerald-500/50 transition-colors flex-1 flex flex-col justify-center">
                      <div className="flex justify-between items-start gap-4 mb-2">
                        <h4 className="font-bold text-white text-lg">{edu.degree}</h4>
                        <span className="text-xs font-mono text-emerald-400 shrink-0">{(edu.duration || edu.year)}</span>
                      </div>
                      <p className="text-sm text-zinc-400">{(edu.school || edu.institution)}</p>
                      {edu.grade && <p className="text-xs font-mono text-zinc-500 mt-3 bg-zinc-800 inline-block w-fit px-2 py-1 rounded">Grade: {edu.grade}</p>}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* SKILLS BENTO CELL */}
            {hasSkills && (
              <motion.div variants={itemVariants} className="flex-1 min-w-[100%] lg:min-w-[300px] bg-zinc-900/40 backdrop-blur-xl border border-zinc-800/50 rounded-3xl p-8 shadow-xl">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 bg-fuchsia-500/10 text-fuchsia-400 rounded-xl"><Layers size={24} /></div>
                  <h3 className="text-2xl font-bold text-white">Tech Stack</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {data.skills.map((skill: string, i: number) => (
                    <span 
                      key={i} 
                      className="px-4 py-2 bg-zinc-800/50 border border-zinc-700/50 hover:border-fuchsia-500/50 hover:bg-fuchsia-500/10 hover:text-white rounded-xl text-sm text-zinc-300 transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
            
          </div>

          {/* ================= BOTTOM ROW: PROJECTS ================= */}
          {hasProjects && (
            <motion.div variants={itemVariants} className="w-full bg-zinc-900/40 backdrop-blur-xl border border-zinc-800/50 rounded-3xl p-8 md:p-12 shadow-2xl">
              <div className="flex items-center gap-3 mb-10">
                <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl"><Code2 size={24} /></div>
                <h3 className="text-3xl font-bold text-white">Featured Projects</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {data.projects.map((project, i: number) => (
                  <div 
                    key={i} 
                    className="group relative flex flex-col justify-between bg-zinc-800/30 border border-zinc-700/50 hover:border-cyan-500/50 rounded-2xl p-6 transition-all hover:-translate-y-1 overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-[50px] -translate-y-1/2 translate-x-1/2 group-hover:bg-cyan-500/20 transition-colors pointer-events-none" />
                    
                    <div className="relative z-10 space-y-4">
                      <div className="flex justify-between items-start gap-4">
                        <h4 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">{project.title}</h4>
                        <div className="flex gap-2 shrink-0">
                          {project.github && (
                            <a href={project.github} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors"><Github size={18} /></a>
                          )}
                          {project.link && (
                            <a href={project.link} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-cyan-400 transition-colors"><ExternalLink size={18} /></a>
                          )}
                        </div>
                      </div>
                      <p className="text-sm text-zinc-400 leading-relaxed">{project.desc}</p>
                    </div>

                    {project.tech && project.tech.length > 0 && (
                      <div className="relative z-10 flex flex-wrap gap-2 pt-6 mt-auto">
                        {project.tech.map((t: string, idx: number) => (
                          <span key={idx} className="text-[10px] font-mono uppercase tracking-wider text-cyan-300/80 bg-cyan-500/10 px-2 py-1 rounded">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

        </motion.div>
      </div>
    </div>
  );
}
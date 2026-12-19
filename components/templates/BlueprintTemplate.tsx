"use client";
import type { PortfolioData } from "@/types/portfolio";
import { useMounted } from "@/lib/hooks/useMounted";

import { motion } from "framer-motion";
import { Hexagon, Box, Layers, PenTool, ExternalLink, Github, BookOpen } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon"; // Imported your custom icon

export default function BlueprintTemplate({ data }: { data: PortfolioData }) {
  const mounted = useMounted();
  
  // Prevent Hydration Errors

  // Classic architectural drafting date format
  const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\//g, '.');

  if (!mounted) return null;

  return (
    // Deep blueprint blue with hardware-accelerated CSS math grid
    <div className="min-h-screen bg-[#0A192F] text-[#E0E1DD] font-mono selection:bg-[#E0E1DD] selection:text-[#0A192F] relative overflow-hidden pb-32">
      
      {/* --- PURE CSS BLUEPRINT GRID (Zero GPU Cost) --- */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px),
            linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px, 100px 100px, 20px 20px, 20px 20px',
          backgroundPosition: '-1px -1px, -1px -1px, -1px -1px, -1px -1px'
        }}
      />

      {/* --- OUTER DRAFTING BORDER --- */}
      <div className="absolute inset-4 md:inset-8 border-2 border-[#E0E1DD] pointer-events-none z-10 opacity-50"></div>
      
      <main className="relative z-20 max-w-6xl mx-auto px-8 md:px-16 pt-20">
        
        {/* --- HEADER: PROJECT ELEVATION --- */}
        {(data?.name || data?.role || data?.bio) && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="border-2 border-[#E0E1DD] p-6 md:p-10 mb-12 bg-[#0A192F]/80 backdrop-blur-sm will-change-transform"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b-2 border-[#E0E1DD] pb-6 mb-6">
              <div>
                <div className="flex items-center gap-3 text-xs tracking-[0.3em] uppercase mb-4 text-[#8D99AE]">
                  <PenTool className="w-4 h-4" />
                  <span>Elevation A: Main Profile</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-2">
                  {data?.name || "ARCHITECT"}
                </h1>
                <p className="text-xl tracking-widest text-[#8D99AE] uppercase">
                  {data?.role || "Software Engineer"}
                </p>
              </div>
              
              {/* Fake Measurement Lines */}
              <div className="hidden md:flex flex-col items-end gap-2 text-xs text-[#8D99AE]">
                <div className="flex items-center gap-2">
                  <span>|</span><span className="w-24 h-px bg-[#8D99AE]"></span><span>SCALE: 1:100</span><span className="w-24 h-px bg-[#8D99AE]"></span><span>|</span>
                </div>
                <div>DIMENSIONS: RESPONSIVE</div>
              </div>
            </div>

            <p className="text-sm md:text-base leading-relaxed max-w-3xl uppercase tracking-wide text-[#E0E1DD]/80">
              {data?.bio || "ENGINEERING ROBUST DIGITAL STRUCTURES AND SCALABLE FRONTEND ARCHITECTURES."}
            </p>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* --- LEFT COLUMN --- */}
          <div className="lg:col-span-4 space-y-12">
            
            {/* SKILLS / MATERIALS (Strict Conditional) */}
            {data?.skills?.length > 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="will-change-opacity">
                <div className="flex items-center gap-3 text-xs tracking-[0.3em] uppercase mb-6 border-b border-[#E0E1DD]/30 pb-2">
                  <Box className="w-4 h-4" /> Structural Materials
                </div>
                <div className="flex flex-col gap-3">
                  {data.skills.map((skill: string, i: number) => (
                    <div key={i} className="flex items-center gap-4">
                      <span className="text-[#8D99AE] text-xs w-6">{(i + 1).toString().padStart(2, '0')}</span>
                      <div className="h-px bg-[#E0E1DD]/30 flex-1"></div>
                      <span className="uppercase text-sm tracking-widest bg-[#0A192F] px-2 border border-[#E0E1DD]/30">{skill}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* CONTACT LOG (Strict Conditional) */}
            {(data?.email || data?.socials) && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="will-change-opacity">
                <div className="flex items-center gap-3 text-xs tracking-[0.3em] uppercase mb-6 border-b border-[#E0E1DD]/30 pb-2">
                    <Hexagon className="w-4 h-4" /> Comms Relay
                  </div>
                  <div className="space-y-4 text-sm tracking-widest uppercase">
                    {data?.email && (
                      <div className="flex justify-between items-center border border-[#E0E1DD]/30 p-3 hover:bg-[#E0E1DD] hover:text-[#0A192F] transition-colors cursor-pointer group">
                        <span>EMAIL</span>
                        <a href={`mailto:${data.email}`} className="font-bold">INITIATE</a>
                      </div>
                    )}
                    {data?.socials?.github && (
                      <div className="flex justify-between items-center border border-[#E0E1DD]/30 p-3 hover:bg-[#E0E1DD] hover:text-[#0A192F] transition-colors cursor-pointer group">
                        <span className="flex items-center gap-2"><Github className="w-4 h-4" /> GITHUB</span>
                        <a href={data.socials.github} target="_blank" rel="noreferrer" className="font-bold">SOURCE</a>
                      </div>
                    )}
                    {data?.socials?.linkedin && (
                      <div className="flex justify-between items-center border border-[#E0E1DD]/30 p-3 hover:bg-[#E0E1DD] hover:text-[#0A192F] transition-colors cursor-pointer group">
                        <span>LINKEDIN</span>
                        <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="font-bold">NETWORK</a>
                      </div>
                    )}
                    {data?.socials?.leetcode && (
                      <div className="flex justify-between items-center border border-[#E0E1DD]/30 p-3 hover:bg-[#E0E1DD] hover:text-[#0A192F] transition-colors cursor-pointer group">
                        <span className="flex items-center gap-2"><LeetCodeIcon className="w-4 h-4 group-hover:fill-[#0A192F] transition-colors" /> LEETCODE</span>
                        <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="font-bold">ALGORITHMS</a>
                      </div>
                    )}
                  </div>
              </motion.div>
            )}

          </div>

          {/* --- RIGHT COLUMN --- */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* PROJECTS / SCHEMATICS (Strict Conditional) */}
            {data?.projects?.length > 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="will-change-opacity">
                <div className="flex items-center gap-3 text-xs tracking-[0.3em] uppercase mb-6 border-b border-[#E0E1DD]/30 pb-2">
                  <Layers className="w-4 h-4" /> Deployed Schematics
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {data.projects.map((project, i: number) => (
                    <div key={i} className="border-2 border-[#E0E1DD] p-6 relative group hover:bg-[#E0E1DD]/5 transition-colors">
                      {/* Architectural corner markers */}
                      <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#0A192F] bg-[#E0E1DD] -translate-x-[2px] -translate-y-[2px]"></div>
                      <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#0A192F] bg-[#E0E1DD] translate-x-[2px] -translate-y-[2px]"></div>
                      <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#0A192F] bg-[#E0E1DD] -translate-x-[2px] translate-y-[2px]"></div>
                      <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#0A192F] bg-[#E0E1DD] translate-x-[2px] translate-y-[2px]"></div>

                      <div className="text-[10px] text-[#8D99AE] tracking-[0.2em] mb-2">FIG {i + 1}.0</div>
                      <h3 className="text-xl font-bold uppercase tracking-widest mb-3">{project.title}</h3>
                      <p className="text-xs text-[#E0E1DD]/70 leading-relaxed uppercase mb-6 border-l-2 border-[#E0E1DD]/30 pl-3">
                        {project.desc}
                      </p>
                      
                      {project.tech && project.tech.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.tech.map((t: string, j: number) => (
                            <span key={j} className="text-[9px] uppercase tracking-widest border border-[#E0E1DD]/40 px-2 py-1">
                              {t}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="flex gap-4 text-xs font-bold tracking-widest border-t border-[#E0E1DD]/30 pt-4">
                        {project.link && (
                          <a href={project.link} target="_blank" rel="noreferrer" className="hover:text-white flex items-center gap-1">
                            [ LIVE_DEPLOY ] <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        {project.github && (
                          <a href={project.github} target="_blank" rel="noreferrer" className="hover:text-white flex items-center gap-1 text-[#8D99AE]">
                            [ REPO ] <Github className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* EXPERIENCE / CONSTRUCTION HISTORY (Strict Conditional) */}
            {data?.experience?.length > 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="will-change-opacity pt-6">
                <div className="flex items-center gap-3 text-xs tracking-[0.3em] uppercase mb-6 border-b border-[#E0E1DD]/30 pb-2">
                  <Hexagon className="w-4 h-4" /> Construction History
                </div>
                <div className="space-y-8 border-l-2 border-dashed border-[#E0E1DD]/30 pl-6 ml-2 relative">
                  {data.experience.map((job, i: number) => (
                    <div key={i} className="relative">
                      {/* Node indicator */}
                      <div className="absolute w-3 h-3 bg-[#E0E1DD] -left-[31px] top-1 rounded-sm rotate-45"></div>
                      
                      <h4 className="text-lg font-bold uppercase tracking-widest">{job.role}</h4>
                      <div className="text-xs tracking-[0.2em] text-[#8D99AE] mb-3">ORG: {job.company} {"//"} T: {job.duration}</div>
                      {job.description && (
                        <p className="text-xs uppercase leading-relaxed text-[#E0E1DD]/80">
                          {job.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* EDUCATION / ACADEMIC SCHEMATICS (Strict Conditional) */}
            {data?.education?.length > 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="will-change-opacity pt-6">
                <div className="flex items-center gap-3 text-xs tracking-[0.3em] uppercase mb-6 border-b border-[#E0E1DD]/30 pb-2">
                  <BookOpen className="w-4 h-4" /> Academic Schematics
                </div>
                <div className="space-y-6 border-l-2 border-[#E0E1DD]/30 pl-6 ml-2 relative">
                  {data.education.map((edu, i: number) => (
                    <div key={i} className="relative">
                      {/* Node indicator */}
                      <div className="absolute w-3 h-3 bg-[#E0E1DD] -left-[31px] top-1 rounded-full"></div>
                      
                      <h4 className="text-base font-bold uppercase tracking-widest">{edu.degree}</h4>
                      <div className="text-xs tracking-[0.2em] text-[#8D99AE]">INST: {edu.school} {(edu.duration || edu.year) && `// Y: ${(edu.duration || edu.year)}`}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

          </div>
        </div>
      </main>

      {/* --- CLASSIC ARCHITECTURAL TITLE BLOCK (Footer) --- */}
      <div className="absolute bottom-4 md:bottom-8 right-4 md:right-8 z-30">
         <div className="border-2 border-[#E0E1DD] bg-[#0A192F] flex flex-col text-[10px] md:text-xs tracking-widest uppercase shadow-2xl">
            <div className="flex border-b-2 border-[#E0E1DD]">
               <div className="p-2 border-r-2 border-[#E0E1DD] text-[#8D99AE]">DRAWN BY</div>
               <div className="p-2 font-bold">{data?.name || "ENGINEER"}</div>
            </div>
            <div className="flex border-b-2 border-[#E0E1DD]">
               <div className="p-2 border-r-2 border-[#E0E1DD] text-[#8D99AE]">DATE</div>
               <div className="p-2 font-bold">{dateStr}</div>
            </div>
            <div className="flex border-b-2 border-[#E0E1DD]">
               <div className="p-2 border-r-2 border-[#E0E1DD] text-[#8D99AE]">PROJECT</div>
               <div className="p-2 font-bold">PORTFOLIO.V1</div>
            </div>
            <div className="flex bg-[#E0E1DD] text-[#0A192F] font-black p-2">
               APPROVED FOR PRODUCTION
            </div>
         </div>
      </div>

    </div>
  );
}
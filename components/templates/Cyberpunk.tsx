"use client";

import { motion } from "framer-motion";
import CyberNavbar from "@/components/portfolio-blocks/Navbars/CyberNavbar";
import CyberFooter from "@/components/portfolio-blocks/Footers/CyberFooter";
import { Terminal, Database, Cpu, ExternalLink, Code, Briefcase } from "lucide-react";

export default function CyberpunkTemplate({ data }: any) {
  return (
    <div className="min-h-screen bg-[#020202] text-lime-500 font-mono selection:bg-lime-500 selection:text-black relative overflow-hidden">
      
      {/* --- CYBER GRID BACKGROUND --- */}
      {/* OPTIMIZED: Hardware accelerated the 3D perspective transform */}
      <div className="fixed inset-0 opacity-20 pointer-events-none z-0 will-change-transform" 
           style={{ 
             backgroundImage: "linear-gradient(#84cc16 1px, transparent 1px), linear-gradient(90deg, #84cc16 1px, transparent 1px)", 
             backgroundSize: "50px 50px",
             transform: "perspective(500px) rotateX(60deg) translateY(-100px) translateZ(-200px)"
           }}>
      </div>
      <div className="fixed inset-0 bg-gradient-to-t from-[#020202] via-[#020202]/80 to-transparent pointer-events-none z-0"></div>

      {/* 1. IMPORTED CYBER NAVBAR */}
      <CyberNavbar data={data} />

      <main className="relative z-10 max-w-[1200px] mx-auto px-6 pt-32 pb-24">
        
        {/* 🌟 HERO: TERMINAL INTERFACE 🌟 */}
        <section id="home" className="min-h-[70vh] flex flex-col justify-center">
           {/* OPTIMIZED: Solid background on mobile instead of backdrop-blur, removed heavy mobile shadow */}
           <motion.div 
             initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}
             className="border border-lime-500/30 bg-[#050505]/95 md:bg-[#050505]/80 md:backdrop-blur-md p-6 md:p-12 shadow-none md:shadow-[0_0_30px_rgba(132,204,22,0.1)] relative will-change-transform will-change-opacity"
           >
              {/* Fake Window Controls */}
              <div className="absolute top-0 left-0 w-full h-8 bg-lime-500/10 border-b border-lime-500/30 flex items-center px-4 gap-2">
                 <div className="w-3 h-3 bg-red-500/80"></div>
                 <div className="w-3 h-3 bg-yellow-500/80"></div>
                 <div className="w-3 h-3 bg-lime-500/80"></div>
                 <span className="ml-4 text-[10px] text-lime-500/50 uppercase tracking-widest">root_access.exe</span>
              </div>

              <div className="mt-8">
                 <p className="text-gray-500 mb-4">&gt; Initiating user protocol...</p>
                 {/* OPTIMIZED: Drop-shadow disabled on mobile */}
                 <h1 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter mb-4 drop-shadow-none md:drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
                   {data?.name || "SYS_ADMIN"}
                 </h1>
                 <div className="flex flex-wrap items-center gap-4 text-xl md:text-3xl text-lime-400 font-bold mb-8">
                    <span className="animate-pulse">&gt;</span> 
                    <span>{data?.role || "Full Stack Engineer"}</span>
                    <span className="w-4 h-8 bg-lime-400 animate-pulse inline-block will-change-opacity"></span>
                 </div>
                 
                 <p className="text-gray-400 max-w-2xl text-sm leading-loose">
                   {data?.bio || "// Documentation missing. Engineer focuses on building scalable backend systems, Web3 protocols, and high-performance applications."}
                 </p>
                 
                 <div className="mt-10 flex flex-wrap gap-4 md:gap-6">
                    {data?.email && (
                      <a href={`mailto:${data.email}`} className="px-6 py-3 bg-lime-500 text-black font-bold uppercase tracking-widest text-xs hover:bg-white transition-colors flex items-center gap-2 will-change-transform">
                        <Terminal className="w-4 h-4" /> Execute Connect
                      </a>
                    )}
                    {data?.socials?.resume && (
                      <a href={data.socials.resume} target="_blank" rel="noreferrer" className="px-6 py-3 border border-lime-500 text-lime-500 font-bold uppercase tracking-widest text-xs hover:bg-lime-500/10 transition-colors flex items-center gap-2 will-change-transform">
                        <Database className="w-4 h-4" /> Pull Resume
                      </a>
                    )}
                 </div>
              </div>
           </motion.div>
        </section>

        {/* 🌟 MODULES (SKILLS) 🌟 */}
        {data?.skills?.length > 0 && (
          <section id="modules" className="py-20">
             <div className="flex items-center gap-4 mb-10 text-xl font-bold text-white uppercase tracking-widest">
               <Cpu className="text-lime-500 shrink-0" /> <span className="shrink-0">Loaded Modules</span>
               <div className="flex-1 h-px bg-lime-500/30"></div>
             </div>
             
             <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
               {data.skills.map((skill: string, i: number) => (
                 <motion.div 
                   key={i}
                   initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
                   className="border border-lime-500/20 bg-[#050505] md:bg-lime-500/5 p-4 text-center hover:bg-lime-500 hover:text-black transition-colors cursor-crosshair group relative overflow-hidden will-change-transform will-change-opacity"
                 >
                   <div className="absolute top-0 left-0 w-2 h-2 bg-lime-500 group-hover:bg-black transition-colors"></div>
                   <span className="text-sm font-bold">{skill}</span>
                 </motion.div>
               ))}
             </div>
          </section>
        )}

        {/* 🌟 NEW: SYSTEM LOGS (EXPERIENCE & EDUCATION) 🌟 */}
        {(data?.experience?.length > 0 || data?.education?.length > 0) && (
          <section id="logs" className="py-20">
             <div className="flex items-center gap-4 mb-10 text-xl font-bold text-white uppercase tracking-widest">
               <Briefcase className="text-lime-500 shrink-0" /> <span className="shrink-0">System Logs</span>
               <div className="flex-1 h-px bg-lime-500/30"></div>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Experience */}
                {data?.experience?.length > 0 && (
                  <div>
                    <p className="text-gray-500 mb-6 font-bold">&gt; grep -r "experience" /history/</p>
                    <div className="space-y-8">
                      {data.experience.map((job: any, i: number) => (
                        <div key={i} className="border-l-2 border-lime-500 pl-4 relative">
                          <div className="absolute top-0 -left-[5px] w-2 h-2 bg-lime-500"></div>
                          <h4 className="text-lg font-bold text-white">{job.role}</h4>
                          <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-widest text-lime-400 mt-1 mb-3">
                             <span>@ {job.company}</span>
                             <span className="text-gray-500">[{job.duration}]</span>
                          </div>
                          <p className="text-sm text-gray-400 leading-relaxed">{job.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Education */}
                {data?.education?.length > 0 && (
                  <div>
                    <p className="text-gray-500 mb-6 font-bold">&gt; grep -r "education" /history/</p>
                    <div className="space-y-8">
                      {data.education.map((edu: any, i: number) => (
                        <div key={i} className="border-l-2 border-gray-700 pl-4 relative">
                          <div className="absolute top-0 -left-[5px] w-2 h-2 bg-gray-700"></div>
                          <h4 className="text-lg font-bold text-white">{edu.school}</h4>
                          <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-widest text-lime-400 mt-1 mb-3">
                             <span>{edu.degree}</span>
                             <span className="text-gray-500">[{edu.duration}]</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
             </div>
          </section>
        )}

        {/* 🌟 EXECUTABLES (PROJECTS) 🌟 */}
        {data?.projects?.length > 0 && (
          <section id="executables" className="py-20">
             <div className="flex items-center gap-4 mb-10 text-xl font-bold text-white uppercase tracking-widest">
               <Code className="text-lime-500 shrink-0" /> <span className="shrink-0">Active Executables</span>
               <div className="flex-1 h-px bg-lime-500/30"></div>
             </div>

             <div className="flex flex-col gap-6">
                {data.projects.map((project: any, i: number) => {
                  const fakePID = 4000 + ((i * 123) % 5000);

                  return (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
                      className="border border-lime-500/20 bg-[#050505] p-6 hover:border-lime-500 transition-colors group flex flex-col md:flex-row gap-6 justify-between items-start md:items-center relative will-change-transform will-change-opacity"
                    >
                      {/* OPTIMIZED: The laser scan line hidden on mobile, active on desktop */}
                      <div className="hidden md:block absolute top-0 left-0 w-1 h-full bg-lime-500 scale-y-0 group-hover:scale-y-100 transition-transform origin-top will-change-transform"></div>

                      <div className="flex-1 pl-0 md:pl-4">
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                           <span suppressHydrationWarning className="text-[10px] text-gray-500 uppercase tracking-widest bg-white/5 border border-white/10 px-2 py-1">PID: {fakePID}</span>
                           {project.tech?.map((t: string, j: number) => (
                             <span key={j} className="text-[10px] uppercase tracking-widest bg-lime-500/10 text-lime-400 px-2 py-1">
                               {t}
                             </span>
                           ))}
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{project.title}</h3>
                        <p className="text-sm text-gray-400 leading-relaxed">{project.desc}</p>
                      </div>

                      <div className="flex flex-col sm:flex-row md:flex-col gap-3 w-full md:w-auto mt-4 md:mt-0 shrink-0">
                          {project.link && (
                            <a href={project.link} target="_blank" rel="noreferrer" className="w-full md:w-40 text-center py-2.5 bg-lime-500/10 border border-lime-500/30 text-lime-400 text-xs uppercase tracking-widest hover:bg-lime-500 hover:text-black transition-colors flex items-center justify-center gap-2 will-change-transform">
                              <ExternalLink className="w-3 h-3" /> Run App
                            </a>
                          )}
                          {project.github && (
                            <a href={project.github} target="_blank" rel="noreferrer" className="w-full md:w-40 text-center py-2.5 border border-gray-700 text-gray-400 text-xs uppercase tracking-widest hover:border-white hover:text-white transition-colors flex items-center justify-center gap-2 will-change-transform">
                              &lt;/&gt; Source
                            </a>
                          )}
                      </div>
                    </motion.div>
                  );
                })}
             </div>
          </section>
        )}

      </main>

      {/* 3. IMPORTED CYBER FOOTER */}
      <CyberFooter data={data} />
      
    </div>
  );
}
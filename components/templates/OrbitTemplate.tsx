"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Mail, Globe, Cpu, Briefcase, Zap, ChevronDown } from "lucide-react";

export default function OrbitTemplate({ data }: { data: any }) {
  const projects = data?.projects || [];
  const skills = data?.skills || [];

  return (
    <div className="min-h-screen bg-[#020202] text-white font-sans selection:bg-cyan-500/30 overflow-x-hidden">
      
      {/* --- HERO ORBITAL SECTOR --- */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden border-b border-white/5">
        
        {/* Background Ambient Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 scale-75 md:scale-100 flex items-center justify-center">
          
          {/* CENTER: THE IDENTITY CORE */}
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative z-50 w-40 h-40 md:w-56 md:h-56 rounded-full bg-gradient-to-tr from-cyan-600 to-blue-600 p-[2px] shadow-[0_0_50px_rgba(6,182,212,0.2)]"
          >
            <div className="w-full h-full bg-[#050505] rounded-full flex flex-col items-center justify-center text-center p-6">
               <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tighter leading-none mb-2">
                 {data?.name || "IDENTITY"}
               </h1>
               <div className="h-px w-12 bg-cyan-500 mb-2" />
               <p className="text-[10px] font-bold text-cyan-400 uppercase tracking-[0.2em]">
                 {data?.role || "ENGINEER"}
               </p>
            </div>
          </motion.div>

          {/* INNER RING: SKILLS (Slow Rotation) */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute w-[350px] h-[350px] md:w-[450px] md:h-[450px] border border-white/10 rounded-full pointer-events-none"
          >
            {skills.slice(0, 8).map((skill: string, i: number) => {
              const angle = (i / 8) * 360;
              return (
                <div 
                  key={i}
                  className="absolute top-1/2 left-1/2"
                  style={{ transform: `rotate(${angle}deg) translate(225px) rotate(-${angle}deg)` }}
                >
                  <span className="text-[9px] font-black uppercase tracking-widest text-zinc-500 bg-[#020202] px-2 py-1 border border-white/5 whitespace-nowrap">
                    {skill}
                  </span>
                </div>
              );
            })}
          </motion.div>

          {/* OUTER RING: PROJECTS (Interactive Planets) */}
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute w-[600px] h-[600px] md:w-[800px] md:h-[800px] border border-white/5 rounded-full pointer-events-none"
          >
            {projects.slice(0, 6).map((project: any, i: number) => {
              const angle = (i / 6) * 360;
              return (
                <div 
                  key={i}
                  className="absolute top-1/2 left-1/2 pointer-events-auto"
                  style={{ transform: `rotate(${angle}deg) translate(400px) rotate(-${angle}deg)` }}
                >
                  <motion.div 
                    whileHover={{ scale: 1.2 }}
                    className="group relative w-12 h-12 md:w-16 md:h-16 bg-zinc-900 border border-white/10 rounded-full flex items-center justify-center hover:border-cyan-500 transition-all cursor-pointer shadow-xl"
                  >
                    <Globe className="w-5 h-5 md:w-6 md:h-6 text-zinc-600 group-hover:text-cyan-400" />
                    <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white text-black text-[9px] font-black uppercase px-2 py-1 rounded whitespace-nowrap">
                       {project.title}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500 animate-bounce">
           <span className="text-[10px] font-black uppercase tracking-widest">Dossier Below</span>
           <ChevronDown size={16} />
        </div>
      </section>

      {/* --- CONTENT DOSSIER (Bio, Skills, Experience) --- */}
      <main className="max-w-5xl mx-auto px-6 py-32 space-y-40">
        
        {/* BIO SECTION */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
           <div className="md:col-span-4">
              <h2 className="text-xs font-black uppercase tracking-[0.4em] text-cyan-500 mb-2">01 // Brief</h2>
              <p className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest">Identity Summary</p>
           </div>
           <div className="md:col-span-8">
              <p className="text-3xl md:text-5xl font-light leading-tight tracking-tighter">
                {data?.bio || "Architecting digital systems through a lens of spatial harmony and technical rigor."}
              </p>
           </div>
        </section>

        {/* EXPERIENCE SECTION */}
        {data?.experience?.length > 0 && (
          <section className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
               <h2 className="text-xs font-black uppercase tracking-[0.4em] text-cyan-500 mb-2">02 // History</h2>
               <p className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest">Career Trajectory</p>
            </div>
            <div className="md:col-span-8 space-y-16">
               {data.experience.map((job: any, i: number) => (
                 <div key={i} className="group border-l border-zinc-800 pl-8 relative">
                    <div className="absolute left-[-4px] top-0 w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]" />
                    <div className="flex justify-between items-start mb-4">
                       <div>
                          <h3 className="text-xl font-bold uppercase tracking-tight">{job.role}</h3>
                          <p className="text-cyan-500 text-sm font-medium">{job.company}</p>
                       </div>
                       <span className="text-[10px] font-black text-zinc-500 uppercase">{job.duration}</span>
                    </div>
                    <p className="text-zinc-400 text-sm leading-relaxed max-w-2xl">{job.description}</p>
                 </div>
               ))}
            </div>
          </section>
        )}

        {/* FULL SKILLS RECAP */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-12">
           <div className="md:col-span-4">
              <h2 className="text-xs font-black uppercase tracking-[0.4em] text-cyan-500 mb-2">03 // Tech</h2>
              <p className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest">Full Capabilities</p>
           </div>
           <div className="md:col-span-8 flex flex-wrap gap-3">
              {skills.map((skill: string, i: number) => (
                <span key={i} className="px-5 py-2 bg-zinc-900/50 border border-white/5 text-xs font-bold uppercase tracking-widest hover:border-cyan-500 transition-colors">
                  {skill}
                </span>
              ))}
           </div>
        </section>

      </main>

      {/* --- FOOTER --- */}
      <footer className="border-t border-white/5 py-20 px-6 bg-[#050505]">
         <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="text-left">
               <p className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-600 mb-4">Transmission End</p>
               <a href={`mailto:${data.email}`} className="text-4xl md:text-6xl font-black uppercase tracking-tighter hover:text-cyan-400 transition-colors">
                  Contact.
               </a>
            </div>
            <div className="flex gap-8">
               {data?.socials?.github && <a href={data.socials.github} className="text-zinc-500 hover:text-white transition-colors"><Github /></a>}
               <p className="text-[9px] font-black uppercase tracking-[0.3em] text-zinc-700">© {new Date().getFullYear()} ORBIT_NODE_V2</p>
            </div>
         </div>
      </footer>
    </div>
  );
}
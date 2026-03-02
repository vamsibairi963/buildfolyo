"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Mail, ArrowRight, Zap, Code, Command } from "lucide-react";

export default function SkewDivideTemplate({ data }: { data: any }) {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white font-sans overflow-x-hidden selection:bg-yellow-400 selection:text-black">
      
      {/* --- SECTION 1: THE SKEWED HERO --- */}
      <section className="relative min-h-[80vh] flex items-center bg-zinc-900 text-white overflow-hidden">
        {/* The Skewed Background Element */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-white dark:bg-black origin-left -skew-y-6 translate-y-16 z-10" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-20 w-full">
          <motion.div 
            initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-400 text-black text-[10px] font-black uppercase tracking-[0.3em] mb-8"
          >
            <Zap size={12} fill="currentColor" /> Active Instance
          </motion.div>
          
          <h1 className="text-6xl md:text-[10rem] font-black uppercase tracking-tighter leading-[0.8] mb-8">
            {data?.name?.split(' ')[0] || "LEAD"}<br/>
            <span className="text-transparent" style={{ WebkitTextStroke: "2px white" }}>
               {data?.name?.split(' ')[1] || "DEV"}
            </span>
          </h1>
          
          <p className="text-xl md:text-3xl font-light max-w-2xl opacity-70 italic">
            {data?.bio || "Breaking the grid. Architecting high-performance digital experiences."}
          </p>
        </div>
      </section>

      {/* --- SECTION 2: THE DIAGONAL CONTENT --- */}
      <section className="relative z-20 pt-32 pb-40">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* LEFT: SKILLS (The Skewed List) */}
          <div className="lg:col-span-4">
             <div className="sticky top-24">
                <h2 className="text-sm font-black uppercase tracking-[0.5em] mb-12 flex items-center gap-4">
                   <Code className="text-yellow-500" /> Technology
                </h2>
                <div className="flex flex-wrap gap-3">
                   {data?.skills?.map((skill: string, i: number) => (
                     <motion.div 
                       key={i} whileHover={{ x: 10 }}
                       className="px-6 py-3 border-2 border-black dark:border-white font-black uppercase text-sm -skew-x-12 hover:bg-yellow-400 hover:text-black hover:border-yellow-400 transition-all cursor-default will-change-transform"
                     >
                        {skill}
                     </motion.div>
                   ))}
                </div>
             </div>
          </div>

          {/* RIGHT: PROJECTS (The Stack) */}
          <div className="lg:col-span-8 space-y-24">
             {data?.projects?.map((project: any, i: number) => (
               <motion.div 
                 key={i} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }}
                 className="group relative"
               >
                  <div className="flex items-center gap-4 mb-4 text-xs font-bold text-zinc-400">
                     <span>PROJECT_0{i+1}</span>
                     <div className="flex-1 h-px bg-zinc-200 dark:bg-zinc-800" />
                  </div>
                  <h3 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 group-hover:text-yellow-500 transition-colors">
                     {project.title}
                  </h3>
                  <p className="text-lg md:text-xl text-zinc-500 dark:text-zinc-400 mb-8 max-w-2xl">
                     {project.desc}
                  </p>
                  <div className="flex gap-6">
                     {project.link && (
                       <a href={project.link} target="_blank" className="flex items-center gap-2 font-black uppercase text-sm border-b-4 border-yellow-400 pb-1 hover:text-yellow-500 transition-colors">
                          Execute app <ArrowRight size={16} />
                       </a>
                     )}
                     {project.github && (
                       <a href={project.github} target="_blank" className="flex items-center gap-2 font-black uppercase text-sm opacity-50 hover:opacity-100 transition-opacity">
                          View source
                       </a>
                     )}
                  </div>
               </motion.div>
             ))}
          </div>

        </div>
      </section>

      {/* --- SECTION 3: THE SKEWED FOOTER --- */}
      <footer className="relative bg-yellow-400 text-black py-24 overflow-hidden">
        {/* The Skewed Top Entry */}
        <div className="absolute top-0 left-0 w-full h-32 bg-white dark:bg-black origin-right skew-y-6 -translate-y-16" />
        
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center relative z-10">
           <Command className="mb-6 w-12 h-12" />
           <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8">
             Initialize Connection?
           </h2>
           <div className="flex flex-wrap justify-center gap-8">
              {data?.email && (
                <a href={`mailto:${data.email}`} className="text-2xl font-black border-b-4 border-black pb-1 hover:translate-x-2 transition-transform will-change-transform">
                  {data.email}
                </a>
              )}
           </div>
           <p className="mt-20 text-[10px] font-black uppercase tracking-[0.5em] opacity-40">
             © {new Date().getFullYear()} {data?.name} // DEPLOYED_BY_DEVDECK
           </p>
        </div>
      </footer>

    </div>
  );
}
"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import OSMenuBar from "@/components/portfolio-blocks/Navbars/OSMenuBar";
import OSDock from "@/components/portfolio-blocks/Footers/OSDock";
import { Layers, Globe } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function VisionOSTemplate({ data }: any) {
  const constraintsRef = useRef(null);
  const [zIndexes, setZIndexes] = useState({ about: 10, skills: 11, projects: 12 });
  const [maxZ, setMaxZ] = useState(12);

  const bringToFront = (windowName: string) => {
    setMaxZ(prev => prev + 1);
    setZIndexes(prev => ({ ...prev, [windowName]: maxZ + 1 }));
  };

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    // Deep Space / Spatial Background
    <div className="min-h-screen bg-[#000000] text-white font-sans overflow-hidden relative selection:bg-white/30">
      
      {/* Immersive Glowing Orbs */}
      {/* Desktop */}
      <div className="hidden md:block absolute top-[10%] left-[20%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-indigo-600/30 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-pulse will-change-opacity" style={{ animationDuration: '8s' }} />
      <div className="hidden md:block absolute bottom-[10%] right-[10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-fuchsia-600/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-pulse will-change-opacity" style={{ animationDuration: '12s' }} />

      {/* Mobile */}
      <div className="md:hidden absolute top-[10%] left-[10%] w-[300px] h-[300px] bg-indigo-600/20 rounded-full blur-[60px] pointer-events-none animate-pulse will-change-opacity" style={{ animationDuration: '8s' }} />
      <div className="md:hidden absolute bottom-[10%] right-[10%] w-[250px] h-[250px] bg-fuchsia-600/20 rounded-full blur-[60px] pointer-events-none animate-pulse will-change-opacity" style={{ animationDuration: '12s' }} />

      {/* 1. IMPORTED MENU BAR */}
      <OSMenuBar data={data} />

      <main ref={constraintsRef} className="absolute inset-0 pt-16 pb-32 px-4 overflow-hidden perspective-1000">
        
        {/* 🪟 SPATIAL WINDOW 1: IDENTITY */}
        <motion.div 
          id="about" drag dragConstraints={constraintsRef} dragMomentum={false} onMouseDown={() => bringToFront("about")} style={{ zIndex: zIndexes.about }}
          initial={{ opacity: 0, scale: 0.8, rotateX: 10 }} animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          whileHover={{ scale: 1.02 }} // Gentle spatial float
          // OPTIMIZED: Downgraded blur on mobile, added will-change-transform for smooth dragging
          className="absolute w-[90%] max-w-[500px] top-[10%] left-[5%] md:left-[10%] bg-white/[0.05] md:bg-white/[0.03] backdrop-blur-xl md:backdrop-blur-3xl border border-white/10 rounded-[2.5rem] shadow-lg md:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden cursor-grab active:cursor-grabbing p-8 will-change-transform"
        >
          <div className="flex flex-col items-center text-center">
            <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-white/20 to-white/5 border border-white/20 flex items-center justify-center text-5xl font-extralight mb-6 shadow-2xl backdrop-blur-md">
              {data?.name ? data.name.charAt(0).toUpperCase() : "V"}
            </div>
            <h1 className="text-3xl font-light tracking-wide mb-2">{data?.name || "Developer"}</h1>
            <div className="px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-xs tracking-widest uppercase mb-6 border border-white/5">
              {data?.role || "Spatial Engineer"}
            </div>
            <p className="text-white/60 leading-relaxed font-light text-sm">
              {data?.bio || "Designing interfaces for the next dimension of human-computer interaction."}
            </p>
          </div>
        </motion.div>

        {/* 🪟 SPATIAL WINDOW 2: STACK */}
        {data?.skills?.length > 0 && (
          <motion.div 
            id="skills" drag dragConstraints={constraintsRef} dragMomentum={false} onMouseDown={() => bringToFront("skills")} style={{ zIndex: zIndexes.skills }}
            initial={{ opacity: 0, scale: 0.8, rotateY: -10 }} animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            whileHover={{ scale: 1.02 }}
            className="absolute w-[90%] max-w-[400px] bottom-[20%] right-[5%] md:right-[15%] bg-white/[0.05] md:bg-white/[0.03] backdrop-blur-xl md:backdrop-blur-3xl border border-white/10 rounded-[2.5rem] shadow-lg md:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden cursor-grab active:cursor-grabbing p-8 will-change-transform"
          >
            <div className="flex items-center gap-3 mb-8 text-white/80">
               <LeetCodeIcon className="w-6 h-6" />
               <h2 className="text-sm font-medium tracking-widest uppercase">System Stack</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {data.skills.map((skill: string, i: number) => (
                <div key={i} className="px-4 py-2 bg-white/5 border border-white/10 rounded-2xl text-sm font-light text-white/90 backdrop-blur-md">
                  {skill}
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* 🪟 SPATIAL WINDOW 3: PROJECTS */}
        {data?.projects?.length > 0 && (
          <motion.div 
            id="projects" drag dragConstraints={constraintsRef} dragMomentum={false} onMouseDown={() => bringToFront("projects")} style={{ zIndex: zIndexes.projects }}
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.02 }}
            className="absolute w-[90%] max-w-[700px] top-[30%] left-[5%] md:left-[30%] bg-white/[0.05] md:bg-white/[0.03] backdrop-blur-xl md:backdrop-blur-3xl border border-white/10 rounded-[2.5rem] shadow-lg md:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden cursor-grab active:cursor-grabbing flex flex-col h-[500px] will-change-transform"
          >
            <div className="p-6 border-b border-white/10 flex items-center gap-3 text-white/80">
               <Layers className="w-5 h-5" />
               <h2 className="text-sm font-medium tracking-widest uppercase">Environment Instances</h2>
            </div>
            
            <div className="flex-1 p-6 overflow-y-auto space-y-4">
               {data.projects.map((project: any, i: number) => (
                 <div key={i} className="p-5 rounded-[1.5rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex flex-col md:flex-row gap-6 items-start md:items-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/20 to-transparent flex items-center justify-center border border-white/10 flex-shrink-0">
                       <Globe className="w-8 h-8 text-white/70" />
                    </div>
                    <div className="flex-1">
                       <h3 className="text-lg font-medium mb-1">{project.title}</h3>
                       <p className="text-sm text-white/50 font-light mb-3 line-clamp-2">{project.desc}</p>
                       <div className="flex gap-2">
                          {project.tech?.slice(0, 3).map((t: string, j: number) => (
                            <span key={j} className="text-[10px] uppercase tracking-widest text-white/40 bg-white/5 px-2 py-1 rounded-lg">
                              {t}
                            </span>
                          ))}
                       </div>
                    </div>
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noreferrer" className="px-5 py-2 rounded-full bg-white text-black text-xs font-bold hover:scale-105 transition-transform will-change-transform">
                        Enter
                      </a>
                    )}
                 </div>
               ))}
            </div>
          </motion.div>
        )}
      </main>

      {/* 2. IMPORTED DOCK */}
      <OSDock data={data} />
    </div>
  );
}
"use client";
import type { PortfolioData } from "@/types/portfolio";
import { useMounted } from "@/lib/hooks/useMounted";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import OSMenuBar from "@/components/portfolio-blocks/Navbars/OSMenuBar";
import OSDock from "@/components/portfolio-blocks/Footers/OSDock";
import { Layers, Globe, Briefcase, GraduationCap, X } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function VisionOSTemplate({ data }: { data: PortfolioData }) {
  const constraintsRef = useRef(null);
  
  // 1. Manage Z-Indices for spatial layering
  const [zIndexes, setZIndexes] = useState({ 
    about: 10, 
    skills: 11, 
    projects: 12,
    experience: 13,
    education: 14
  });

  const bringToFront = (windowName: string) => {
    setZIndexes(prev => ({ ...prev, [windowName]: Math.max(...Object.values(prev)) + 1 }));
  };

  // 2. Window Visibility State (For closing and re-opening from Dock)
  const [openWindows, setOpenWindows] = useState({
    about: true,
    skills: true,
    projects: true,
    experience: true,
    education: true
  });

  const closeWindow = (windowName: string) => {
    setOpenWindows(prev => ({ ...prev, [windowName]: false }));
  };

  // 3. Hydration & Dock Listener
  const mounted = useMounted();
  
  useEffect(() => {

    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (['about', 'skills', 'projects', 'experience', 'education'].includes(hash)) {
         setOpenWindows(prev => ({ ...prev, [hash]: true }));
         bringToFront(hash);
      }
    };
    
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (!mounted || !data) return null;

  // 4. Strict Existence Checks
  const hasSkills = data.skills && data.skills.length > 0;
  const hasProjects = data.projects && data.projects.length > 0;
  const hasExperience = data.experience && data.experience.length > 0;
  const hasEducation = data.education && data.education.length > 0;

  return (
    // Deep Space / Spatial Background
    <div className="min-h-screen bg-[#000000] text-white font-sans overflow-hidden relative selection:bg-white/30">
      
      {/* Immersive Glowing Orbs */}
      <div className="hidden md:block absolute top-[10%] left-[20%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-indigo-600/30 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-pulse will-change-opacity" style={{ animationDuration: '8s' }} />
      <div className="hidden md:block absolute bottom-[10%] right-[10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-fuchsia-600/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-pulse will-change-opacity" style={{ animationDuration: '12s' }} />

      <div className="md:hidden absolute top-[10%] left-[10%] w-[300px] h-[300px] bg-indigo-600/20 rounded-full blur-[60px] pointer-events-none animate-pulse will-change-opacity" style={{ animationDuration: '8s' }} />
      <div className="md:hidden absolute bottom-[10%] right-[10%] w-[250px] h-[250px] bg-fuchsia-600/20 rounded-full blur-[60px] pointer-events-none animate-pulse will-change-opacity" style={{ animationDuration: '12s' }} />

      {/* 1. IMPORTED MENU BAR */}
      <OSMenuBar data={data} />

      <main ref={constraintsRef} className="absolute inset-0 pt-16 pb-32 px-4 overflow-hidden perspective-1000">
        
        {/* 🪟 SPATIAL WINDOW 1: IDENTITY */}
        <AnimatePresence>
          {openWindows.about && (
            <motion.div 
              id="about" drag dragConstraints={constraintsRef} dragMomentum={false} onMouseDown={() => bringToFront("about")} style={{ zIndex: zIndexes.about }}
              initial={{ opacity: 0, scale: 0.8, rotateX: 10 }} animate={{ opacity: 1, scale: 1, rotateX: 0 }} exit={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
              whileHover={{ scale: 1.02 }}
              className="absolute w-[90%] max-w-[500px] top-[10%] left-[5%] md:left-[10%] bg-white/[0.05] md:bg-white/[0.03] backdrop-blur-xl md:backdrop-blur-3xl border border-white/10 rounded-[2.5rem] shadow-lg md:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden cursor-grab active:cursor-grabbing p-8 will-change-transform"
            >
              <CloseButton onClick={() => closeWindow("about")} />
              <div className="flex flex-col items-center text-center mt-4">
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
          )}
        </AnimatePresence>

        {/* 🪟 SPATIAL WINDOW 2: STACK */}
        <AnimatePresence>
          {hasSkills && openWindows.skills && (
            <motion.div 
              id="skills" drag dragConstraints={constraintsRef} dragMomentum={false} onMouseDown={() => bringToFront("skills")} style={{ zIndex: zIndexes.skills }}
              initial={{ opacity: 0, scale: 0.8, rotateY: -10 }} animate={{ opacity: 1, scale: 1, rotateY: 0 }} exit={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
              whileHover={{ scale: 1.02 }}
              className="absolute w-[90%] max-w-[400px] bottom-[20%] right-[5%] md:right-[15%] bg-white/[0.05] md:bg-white/[0.03] backdrop-blur-xl md:backdrop-blur-3xl border border-white/10 rounded-[2.5rem] shadow-lg md:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden cursor-grab active:cursor-grabbing p-8 will-change-transform"
            >
              <CloseButton onClick={() => closeWindow("skills")} />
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
        </AnimatePresence>

        {/* 🪟 SPATIAL WINDOW 3: PROJECTS */}
        <AnimatePresence>
          {hasProjects && openWindows.projects && (
            <motion.div 
              id="projects" drag dragConstraints={constraintsRef} dragMomentum={false} onMouseDown={() => bringToFront("projects")} style={{ zIndex: zIndexes.projects }}
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
              whileHover={{ scale: 1.02 }}
              className="absolute w-[90%] max-w-[700px] top-[30%] left-[5%] md:left-[30%] bg-white/[0.05] md:bg-white/[0.03] backdrop-blur-xl md:backdrop-blur-3xl border border-white/10 rounded-[2.5rem] shadow-lg md:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden cursor-grab active:cursor-grabbing flex flex-col h-[500px] will-change-transform"
            >
              <div className="p-6 border-b border-white/10 flex items-center justify-between text-white/80">
                 <div className="flex items-center gap-3">
                    <Layers className="w-5 h-5" />
                    <h2 className="text-sm font-medium tracking-widest uppercase">Environment Instances</h2>
                 </div>
                 <button onClick={() => closeWindow("projects")} className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                    <X className="w-4 h-4 text-white/70" />
                 </button>
              </div>
              
              <div className="flex-1 p-6 overflow-y-auto space-y-4">
                 {data.projects.map((project, i: number) => (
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
        </AnimatePresence>

        {/* 🪟 SPATIAL WINDOW 4: EXPERIENCE */}
        <AnimatePresence>
          {hasExperience && openWindows.experience && (
            <motion.div 
              id="experience" drag dragConstraints={constraintsRef} dragMomentum={false} onMouseDown={() => bringToFront("experience")} style={{ zIndex: zIndexes.experience }}
              initial={{ opacity: 0, scale: 0.8, rotateX: -5, rotateY: 10 }} animate={{ opacity: 1, scale: 1, rotateX: 0, rotateY: 0 }} exit={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
              whileHover={{ scale: 1.02 }}
              className="absolute w-[90%] max-w-[500px] top-[15%] right-[5%] md:right-[20%] bg-white/[0.05] md:bg-white/[0.03] backdrop-blur-xl md:backdrop-blur-3xl border border-white/10 rounded-[2.5rem] shadow-lg md:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden cursor-grab active:cursor-grabbing flex flex-col max-h-[450px] will-change-transform"
            >
              <div className="p-6 border-b border-white/10 flex items-center justify-between text-white/80">
                 <div className="flex items-center gap-3">
                    <Briefcase className="w-5 h-5" />
                    <h2 className="text-sm font-medium tracking-widest uppercase">Career Timeline</h2>
                 </div>
                 <button onClick={() => closeWindow("experience")} className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                    <X className="w-4 h-4 text-white/70" />
                 </button>
              </div>
              
              <div className="flex-1 p-6 overflow-y-auto space-y-6">
                 {data.experience.map((exp, i: number) => (
                   <div key={i} className="pl-4 border-l border-white/20 relative">
                      <div className="absolute top-1.5 -left-[5px] w-2 h-2 bg-white/50 rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
                      <h3 className="text-lg font-medium mb-1">{exp.role}</h3>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm text-fuchsia-300/80 font-light">{exp.company}</span>
                        <span className="text-white/30 text-xs">•</span>
                        <span className="text-xs text-white/40 tracking-widest uppercase">{exp.duration}</span>
                      </div>
                      <p className="text-sm text-white/60 font-light leading-relaxed">{exp.description || exp.desc}</p>
                   </div>
                 ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 🪟 SPATIAL WINDOW 5: EDUCATION */}
        <AnimatePresence>
          {hasEducation && openWindows.education && (
            <motion.div 
              id="education" drag dragConstraints={constraintsRef} dragMomentum={false} onMouseDown={() => bringToFront("education")} style={{ zIndex: zIndexes.education }}
              initial={{ opacity: 0, scale: 0.8, rotateX: 5, rotateY: -5 }} animate={{ opacity: 1, scale: 1, rotateX: 0, rotateY: 0 }} exit={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
              whileHover={{ scale: 1.02 }}
              className="absolute w-[90%] max-w-[450px] bottom-[10%] left-[5%] md:left-[20%] bg-white/[0.05] md:bg-white/[0.03] backdrop-blur-xl md:backdrop-blur-3xl border border-white/10 rounded-[2.5rem] shadow-lg md:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden cursor-grab active:cursor-grabbing p-8 will-change-transform"
            >
              <CloseButton onClick={() => closeWindow("education")} />
              <div className="flex items-center gap-3 mb-6 text-white/80">
                 <GraduationCap className="w-6 h-6" />
                 <h2 className="text-sm font-medium tracking-widest uppercase">Academic Matrix</h2>
              </div>
              <div className="space-y-4 max-h-[250px] overflow-y-auto pr-2">
                {data.education.map((edu, i: number) => (
                  <div key={i} className="p-4 bg-white/5 border border-white/10 rounded-[1.5rem] backdrop-blur-md">
                    <h3 className="text-md font-medium text-white mb-1">{edu.degree}</h3>
                    <p className="text-sm text-white/60 font-light mb-2">{edu.school || edu.institution}</p>
                    <span className="px-3 py-1 bg-white/10 rounded-full text-[10px] text-white/70 tracking-widest uppercase">
                      {edu.duration || edu.year}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </main>

      {/* 2. IMPORTED DOCK */}
      <OSDock data={data} />
    </div>
  );
}

// Reusable Spatial Close Button Component
const CloseButton = ({ onClick }: { onClick: () => void }) => (
  <button 
    onClick={onClick} 
    className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors z-50"
  >
    <X className="w-4 h-4 text-white/70" />
  </button>
);
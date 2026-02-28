"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import OSMenuBar from "@/components/portfolio-blocks/Navbars/OSMenuBar";
import OSDock from "@/components/portfolio-blocks/Footers/OSDock";
import { Folder, ExternalLink } from "lucide-react";

export default function DesktopOSTemplate({ data }: any) {
  // 1. Reference for the drag boundaries (so windows can't be dragged off screen)
  const constraintsRef = useRef(null);

  // 2. State to manage which window is on top (Z-Index)
  const [zIndexes, setZIndexes] = useState({ about: 10, skills: 11, projects: 12 });
  const [maxZ, setMaxZ] = useState(12);

  const bringToFront = (windowName: string) => {
    setMaxZ(prev => prev + 1);
    setZIndexes(prev => ({ ...prev, [windowName]: maxZ + 1 }));
  };

  // Only animate in on mount
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white font-sans overflow-hidden relative selection:bg-white/30">
      
      {/* 1. TOP MENU BAR */}
      <OSMenuBar data={data} />

      {/* --- MAIN WORKSPACE AREA (Drag boundaries) --- */}
      <main ref={constraintsRef} className="absolute inset-0 pt-12 pb-24 px-4 overflow-hidden">
        
        {/* 🪟 WINDOW 1: ABOUT ME */}
        <motion.div 
          id="about"
          drag 
          dragConstraints={constraintsRef} 
          dragMomentum={false}
          onMouseDown={() => bringToFront("about")}
          style={{ zIndex: zIndexes.about }}
          initial={{ opacity: 0, scale: 0.9, x: 20, y: 20 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="absolute w-[90%] max-w-[450px] bg-white/10 dark:bg-[#1C1C1E]/90 backdrop-blur-3xl border border-white/20 rounded-xl shadow-2xl overflow-hidden cursor-grab active:cursor-grabbing"
        >
          <WindowHeader title="About This Developer" />
          <div className="p-6 flex flex-col md:flex-row items-center md:items-start gap-6 cursor-auto">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex-shrink-0 border-2 border-white/20 flex items-center justify-center text-4xl font-black shadow-lg">
              {data?.name ? data.name.charAt(0).toUpperCase() : "D"}
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-2xl font-bold mb-1">{data?.name || "Developer"}</h1>
              <p className="text-sm font-medium text-white/70 mb-4">{data?.role || "Software Engineer"}</p>
              <p className="text-sm text-white/80 leading-relaxed mb-4">
                {data?.bio || "A creative engineer building seamless digital experiences."}
              </p>
              <div className="text-xs text-white/50 font-mono text-left">
                Location: {data?.location || "127.0.0.1"}<br/>
                Memory: 64 GB Unified<br/>
                Startup Disk: Macintosh HD
              </div>
            </div>
          </div>
        </motion.div>

        {/* 🪟 WINDOW 2: TERMINAL (Skills) */}
        {data?.skills?.length > 0 && (
          <motion.div 
            id="skills"
            drag 
            dragConstraints={constraintsRef} 
            dragMomentum={false}
            onMouseDown={() => bringToFront("skills")}
            style={{ zIndex: zIndexes.skills }}
            initial={{ opacity: 0, scale: 0.9, x: 60, y: 350 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 24, delay: 0.1 }}
            className="absolute w-[90%] max-w-[400px] bg-[#1E1E1E]/95 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl overflow-hidden cursor-grab active:cursor-grabbing"
          >
            <WindowHeader title="bash — devdeck" dark />
            <div className="p-4 font-mono text-sm cursor-text h-[250px] overflow-y-auto">
              <p className="text-green-400 mb-2">Last login: {new Date().toDateString()} on ttys001</p>
              <p className="text-white mb-4"><span className="text-blue-400">~/Developer</span> $ cat skills.json</p>
              <div className="text-yellow-300">
                {`{`}
                <div className="pl-4">
                  {data.skills.map((skill: string, i: number) => (
                    <div key={i}>"{skill}"{i < data.skills.length - 1 ? "," : ""}</div>
                  ))}
                </div>
                {`}`}
              </div>
              <p className="text-white mt-4 flex items-center"><span className="text-blue-400 mr-2">~/Developer</span> $ <span className="w-2 h-4 bg-white/70 animate-pulse ml-1 inline-block"></span></p>
            </div>
          </motion.div>
        )}

        {/* 🪟 WINDOW 3: FINDER (Projects) */}
        {data?.projects?.length > 0 && (
          <motion.div 
            id="projects"
            drag 
            dragConstraints={constraintsRef} 
            dragMomentum={false}
            onMouseDown={() => bringToFront("projects")}
            style={{ zIndex: zIndexes.projects }}
            initial={{ opacity: 0, scale: 0.9, x: 250, y: 80 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 24, delay: 0.2 }}
            className="absolute w-[90%] max-w-[650px] bg-[#1E1E1E]/95 backdrop-blur-3xl border border-white/20 rounded-xl shadow-2xl overflow-hidden cursor-grab active:cursor-grabbing"
          >
            <WindowHeader title="Recent Projects" dark />
            
            {/* Functional, Clean Project Grid (Removed useless sidebar) */}
            <div className="p-6 h-[400px] overflow-y-auto cursor-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {data.projects.map((project: any, i: number) => (
                  <div key={i} className="bg-white/5 p-4 rounded-lg border border-white/10 hover:bg-blue-600 transition-colors group shadow-sm flex flex-col justify-between">
                    <div>
                      <Folder className="w-8 h-8 text-blue-400 fill-blue-400/20 mb-3 group-hover:text-white group-hover:fill-white/30" />
                      <h4 className="font-bold text-white text-sm mb-1">{project.title}</h4>
                      <p className="text-xs text-white/60 group-hover:text-white/90 line-clamp-2 mb-4">{project.desc}</p>
                    </div>
                    
                    <div className="flex gap-2 mt-auto">
                        {project.link && (
                          <a href={project.link} target="_blank" rel="noreferrer" className="text-[10px] font-bold bg-white/10 px-3 py-1.5 rounded hover:bg-white/30 transition-colors flex items-center gap-1 text-white">
                            Launch <ExternalLink className="w-3 h-3"/>
                          </a>
                        )}
                        {project.github && (
                          <a href={project.github} target="_blank" rel="noreferrer" className="text-[10px] font-bold bg-white/5 px-3 py-1.5 rounded hover:bg-white/30 transition-colors text-white">
                            Source
                          </a>
                        )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

      </main>

      {/* 2. BOTTOM DOCK */}
      <OSDock data={data} />
      
    </div>
  );
}

// Micro-component for the Top Drag Bar of the Window
const WindowHeader = ({ title, dark = false }: { title: string, dark?: boolean }) => (
  <div className={`h-10 flex items-center justify-center relative border-b ${dark ? 'border-white/10 bg-white/5' : 'border-white/20 bg-black/10'}`}>
    {/* Traffic Lights */}
    <div className="absolute left-4 flex gap-2">
      <div className="w-3 h-3 rounded-full bg-[#FF5F56] border border-black/20 shadow-inner"></div>
      <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-black/20 shadow-inner"></div>
      <div className="w-3 h-3 rounded-full bg-[#27C93F] border border-black/20 shadow-inner"></div>
    </div>
    {/* Title */}
    <span className={`text-xs font-bold ${dark ? 'text-white/50' : 'text-white/80'}`}>{title}</span>
  </div>
);
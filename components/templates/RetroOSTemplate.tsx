"use client";
import type { PortfolioData } from "@/types/portfolio";
import { useMounted } from "@/lib/hooks/useMounted";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import OSMenuBar from "@/components/portfolio-blocks/Navbars/OSMenuBar";
import OSDock from "@/components/portfolio-blocks/Footers/OSDock";
import { HardDrive, Folder, FileText, TerminalSquare, Briefcase, GraduationCap } from "lucide-react";

export default function RetroOSTemplate({ data }: { data: PortfolioData }) {
  const constraintsRef = useRef(null);
  
  // 1. Manage Z-Indices for window layering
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

    // Listen to hash changes triggered by the OSDock to re-open closed windows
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

  // Prevent Hydration Errors
  if (!mounted || !data) return null;

  return (
    <div className="min-h-screen bg-[#008080] text-black font-sans overflow-hidden relative selection:bg-[#000080] selection:text-white">
      
      <OSMenuBar data={data} />

      {/* DESKTOP ICONS */}
      <div className="absolute top-16 left-6 flex flex-col gap-8 items-center z-0">
        <div className="flex flex-col items-center gap-2 cursor-pointer">
          <HardDrive className="w-10 h-10 text-gray-200 fill-gray-300" />
          <span className="text-white text-xs font-bold px-1 bg-[#000080] border border-dotted border-white">My Computer</span>
        </div>
        <div className="flex flex-col items-center gap-2 cursor-pointer">
          <Folder className="w-10 h-10 text-yellow-400 fill-yellow-200" />
          <span className="text-white text-xs px-1">Recycle Bin</span>
        </div>
      </div>

      <main ref={constraintsRef} className="absolute inset-0 pt-12 pb-24 px-4 overflow-hidden font-[VT323,monospace] md:font-sans">
        
        {/* ABOUT WINDOW (Conditional) */}
        <AnimatePresence>
          {data?.bio && openWindows.about && (
            <motion.div 
              id="about" drag dragConstraints={constraintsRef} dragMomentum={false} onMouseDown={() => bringToFront("about")} style={{ zIndex: zIndexes.about }}
              initial={{ opacity: 0, scale: 0.9, x: 20, y: 50 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
              className="absolute w-[90%] max-w-[400px] bg-[#c0c0c0] border-t-2 border-l-2 border-t-white border-l-white border-b-2 border-r-2 border-b-black border-r-black p-[2px] shadow-[2px_2px_0px_rgba(0,0,0,0.5)] cursor-default will-change-transform"
            >
              <RetroHeader title="System_Profile.exe" onClose={() => closeWindow("about")} />
              <div className="p-4 bg-[#c0c0c0]">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 border-2 border-b-white border-r-white border-t-gray-500 border-l-gray-500 bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center text-white font-bold text-2xl">
                    {data?.name ? data.name.charAt(0).toUpperCase() : "U"}
                  </div>
                  <div>
                      <h1 className="font-bold text-lg leading-tight">{data?.name || "User"}</h1>
                      <p className="text-sm">{data?.role || "Developer"}</p>
                  </div>
                </div>
                <p className="text-sm bg-white p-2 border-2 border-t-gray-500 border-l-gray-500 border-b-white border-r-white h-24 overflow-y-auto">
                  {data.bio}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* EXPERIENCE WINDOW (Conditional) */}
        <AnimatePresence>
          {data?.experience?.length > 0 && openWindows.experience && (
            <motion.div 
              id="experience" drag dragConstraints={constraintsRef} dragMomentum={false} onMouseDown={() => bringToFront("experience")} style={{ zIndex: zIndexes.experience }}
              initial={{ opacity: 0, scale: 0.9, x: 350, y: 80 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
              className="absolute w-[90%] max-w-[450px] bg-[#c0c0c0] border-t-2 border-l-2 border-t-white border-l-white border-b-2 border-r-2 border-b-black border-r-black p-[2px] shadow-[2px_2px_0px_rgba(0,0,0,0.5)] cursor-default will-change-transform"
            >
              <RetroHeader title="Career_History.log" icon={<Briefcase className="w-4 h-4 text-white" />} onClose={() => closeWindow("experience")} />
              <div className="p-4 bg-[#c0c0c0]">
                <div className="bg-white p-2 border-2 border-t-gray-500 border-l-gray-500 border-b-white border-r-white max-h-[250px] overflow-y-auto">
                  {data.experience.map((exp, i: number) => (
                    <div key={i} className="mb-4 last:mb-0 border-b border-gray-300 pb-2 last:border-0">
                      <h3 className="font-bold text-sm text-[#000080]">{exp.role}</h3>
                      <p className="text-xs font-bold">{exp.company} | {exp.duration}</p>
                      <p className="text-xs mt-1 text-gray-700">{exp.description || exp.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* EDUCATION WINDOW (Conditional) */}
        <AnimatePresence>
          {data?.education?.length > 0 && openWindows.education && (
            <motion.div 
              id="education" drag dragConstraints={constraintsRef} dragMomentum={false} onMouseDown={() => bringToFront("education")} style={{ zIndex: zIndexes.education }}
              initial={{ opacity: 0, scale: 0.9, x: 400, y: 380 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
              className="absolute w-[90%] max-w-[400px] bg-[#c0c0c0] border-t-2 border-l-2 border-t-white border-l-white border-b-2 border-r-2 border-b-black border-r-black p-[2px] shadow-[2px_2px_0px_rgba(0,0,0,0.5)] cursor-default will-change-transform"
            >
              <RetroHeader title="Academic_Records.txt" icon={<GraduationCap className="w-4 h-4 text-white" />} onClose={() => closeWindow("education")} />
              <div className="p-4 bg-[#c0c0c0]">
                <div className="bg-white p-3 border-2 border-t-gray-500 border-l-gray-500 border-b-white border-r-white">
                  {data.education.map((edu, i: number) => (
                    <div key={i} className="mb-2">
                      <p className="font-bold text-sm">🎓 {edu.degree}</p>
                      <p className="text-xs pl-5">{edu.school || edu.institution}</p>
                      <p className="text-[10px] pl-5 text-gray-500">{edu.duration || edu.year}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* SKILLS WINDOW (Conditional) */}
        <AnimatePresence>
          {data?.skills?.length > 0 && openWindows.skills && (
            <motion.div 
              id="skills" drag dragConstraints={constraintsRef} dragMomentum={false} onMouseDown={() => bringToFront("skills")} style={{ zIndex: zIndexes.skills }}
              initial={{ opacity: 0, scale: 0.9, x: 10, y: 350 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
              className="absolute w-[90%] max-w-[400px] bg-[#c0c0c0] border-t-2 border-l-2 border-t-white border-l-white border-b-2 border-r-2 border-b-black border-r-black p-[2px] shadow-[2px_2px_0px_rgba(0,0,0,0.5)] cursor-default will-change-transform"
            >
              <RetroHeader title="MS-DOS Prompt - Skills" onClose={() => closeWindow("skills")} />
              <div className="p-1 bg-[#c0c0c0]">
                <div className="bg-black text-gray-300 font-mono text-sm p-2 h-[180px] overflow-y-auto">
                    <p>Microsoft(R) Windows DOS</p>
                    <p>(C)Copyright Microsoft Corp 1990-2001.</p>
                    <br/>
                    <p>C:\WINDOWS&gt; dir skills.exe</p>
                    <div className="mt-2 text-white">
                      {data.skills.map((skill: string, i: number) => (
                        <div key={i} className="flex gap-4"><span>[FILE]</span> <span>{skill.toUpperCase()}</span></div>
                      ))}
                    </div>
                    <p className="mt-4 animate-pulse">C:\WINDOWS&gt; _</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* PROJECTS WINDOW (Conditional) */}
        <AnimatePresence>
          {data?.projects?.length > 0 && openWindows.projects && (
            <motion.div 
              id="projects" drag dragConstraints={constraintsRef} dragMomentum={false} onMouseDown={() => bringToFront("projects")} style={{ zIndex: zIndexes.projects }}
              initial={{ opacity: 0, scale: 0.9, x: 100, y: 150 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
              className="absolute w-[90%] md:w-auto md:max-w-[600px] bg-[#c0c0c0] border-t-2 border-l-2 border-t-white border-l-white border-b-2 border-r-2 border-b-black border-r-black p-[2px] shadow-[2px_2px_0px_rgba(0,0,0,0.5)] cursor-default will-change-transform"
            >
              <RetroHeader title="C:\Projects" onClose={() => closeWindow("projects")} />
              <div className="flex gap-2 p-1 border-b-2 border-white mb-1">
                <span className="text-xs hover:bg-[#000080] hover:text-white px-1 cursor-default">File</span>
                <span className="text-xs hover:bg-[#000080] hover:text-white px-1 cursor-default">Edit</span>
              </div>
              <div className="bg-white p-4 h-[250px] overflow-y-auto border-2 border-t-gray-500 border-l-gray-500 border-b-white border-r-white">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {data.projects.map((project, i: number) => (
                      <div key={i} className="flex items-start gap-3 p-2 hover:bg-[#000080] hover:text-white border border-transparent hover:border-dotted group cursor-pointer">
                        <FileText className="w-8 h-8 text-yellow-500 fill-yellow-200 flex-shrink-0" />
                        <div>
                            <p className="font-bold text-sm leading-tight group-hover:underline">{project.title}</p>
                            <p className="text-xs text-gray-500 group-hover:text-gray-300 line-clamp-2 mt-1">{project.desc}</p>
                        </div>
                      </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Dock successfully handles changing the hash, bringing windows back up */}
      <OSDock data={data} />
    </div>
  );
}

// Micro-component for the title bar
const RetroHeader = ({ title, icon, onClose }: { title: string, icon?: React.ReactNode, onClose?: () => void }) => (
  <div className="h-6 bg-gradient-to-r from-[#000080] to-[#1084d0] flex items-center justify-between px-1 cursor-grab active:cursor-grabbing">
    <div className="flex items-center gap-1">
       {icon || <TerminalSquare className="w-4 h-4 text-white" />}
       <span className="text-white font-bold text-xs tracking-wide truncate">{title}</span>
    </div>
    <div className="flex gap-[2px] shrink-0">
      <div className="w-4 h-4 bg-[#c0c0c0] border-t-white border-l-white border-b-black border-r-black border shadow-sm flex items-center justify-center text-[10px] font-black">_</div>
      <div className="w-4 h-4 bg-[#c0c0c0] border-t-white border-l-white border-b-black border-r-black border shadow-sm flex items-center justify-center text-[10px] font-black">□</div>
      {/* Functional Close Button with press-down styling */}
      <button 
        onClick={onClose}
        className="w-4 h-4 bg-[#c0c0c0] border-t-white border-l-white border-b-black border-r-black border shadow-sm flex items-center justify-center text-[10px] font-black text-red-700 active:border-t-black active:border-l-black active:border-b-white active:border-r-white cursor-pointer"
      >
        X
      </button>
    </div>
  </div>
);
"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import OSMenuBar from "@/components/portfolio-blocks/Navbars/OSMenuBar";
import OSDock from "@/components/portfolio-blocks/Footers/OSDock";
import { HardDrive, Folder, FileText, TerminalSquare } from "lucide-react";

export default function RetroOSTemplate({ data }: any) {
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
    // Classic Win95 Teal Background
    <div className="min-h-screen bg-[#008080] text-black font-sans overflow-hidden relative selection:bg-[#000080] selection:text-white">
      
      {/* 1. IMPORTED MENU BAR */}
      <OSMenuBar data={data} />

      {/* --- DESKTOP ICONS (Retro Style) --- */}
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
        
        {/* 🪟 RETRO WINDOW 1: ABOUT */}
        {/* OPTIMIZED: Added will-change-transform to offload drag calculation to the GPU */}
        <motion.div 
          id="about" drag dragConstraints={constraintsRef} dragMomentum={false} onMouseDown={() => bringToFront("about")} style={{ zIndex: zIndexes.about }}
          initial={{ opacity: 0, scale: 0.9, x: 20, y: 50 }} animate={{ opacity: 1, scale: 1 }}
          className="absolute w-[90%] max-w-[400px] bg-[#c0c0c0] border-t-2 border-l-2 border-t-white border-l-white border-b-2 border-r-2 border-b-black border-r-black p-[2px] shadow-[2px_2px_0px_rgba(0,0,0,0.5)] cursor-default will-change-transform"
        >
          <RetroHeader title="System_Profile.exe" />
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
              {data?.bio || "Loading user bio data... Please wait."}
            </p>
            <div className="mt-4 flex justify-center gap-4">
               <button className="px-6 py-1 bg-[#c0c0c0] border-2 border-t-white border-l-white border-b-black border-r-black font-bold active:border-t-black active:border-l-black active:border-b-white active:border-r-white outline-none">
                 OK
               </button>
            </div>
          </div>
        </motion.div>

        {/* 🪟 RETRO WINDOW 2: MS-DOS SKILLS */}
        {data?.skills?.length > 0 && (
          <motion.div 
            id="skills" drag dragConstraints={constraintsRef} dragMomentum={false} onMouseDown={() => bringToFront("skills")} style={{ zIndex: zIndexes.skills }}
            initial={{ opacity: 0, scale: 0.9, x: 10, y: 350 }} animate={{ opacity: 1, scale: 1 }}
            className="absolute w-[90%] max-w-[450px] bg-[#c0c0c0] border-t-2 border-l-2 border-t-white border-l-white border-b-2 border-r-2 border-b-black border-r-black p-[2px] shadow-[2px_2px_0px_rgba(0,0,0,0.5)] cursor-default will-change-transform"
          >
            <RetroHeader title="MS-DOS Prompt - Skills" />
            <div className="p-1 bg-[#c0c0c0]">
               <div className="bg-black text-gray-300 font-mono text-sm p-2 h-[200px] overflow-y-auto">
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

        {/* 🪟 RETRO WINDOW 3: FILE EXPLORER PROJECTS */}
        {data?.projects?.length > 0 && (
          <motion.div 
            id="projects" drag dragConstraints={constraintsRef} dragMomentum={false} onMouseDown={() => bringToFront("projects")} style={{ zIndex: zIndexes.projects }}
            initial={{ opacity: 0, scale: 0.9, x: 40, y: 150 }} animate={{ opacity: 1, scale: 1 }}
            className="absolute w-[90%] md:w-auto md:max-w-[600px] bg-[#c0c0c0] border-t-2 border-l-2 border-t-white border-l-white border-b-2 border-r-2 border-b-black border-r-black p-[2px] shadow-[2px_2px_0px_rgba(0,0,0,0.5)] cursor-default will-change-transform"
          >
            <RetroHeader title="C:\Projects" />
            
            {/* Fake Toolbar */}
            <div className="flex gap-2 p-1 border-b-2 border-white mb-1">
              <span className="text-xs hover:bg-[#000080] hover:text-white px-1 cursor-default">File</span>
              <span className="text-xs hover:bg-[#000080] hover:text-white px-1 cursor-default">Edit</span>
              <span className="text-xs hover:bg-[#000080] hover:text-white px-1 cursor-default">View</span>
            </div>

            <div className="bg-white p-4 h-[300px] overflow-y-auto border-2 border-t-gray-500 border-l-gray-500 border-b-white border-r-white">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {data.projects.map((project: any, i: number) => (
                    <div key={i} className="flex items-start gap-3 p-2 hover:bg-[#000080] hover:text-white border border-transparent hover:border-dotted group cursor-pointer">
                       <FileText className="w-8 h-8 text-yellow-500 fill-yellow-200 flex-shrink-0" />
                       <div>
                          <p className="font-bold text-sm leading-tight group-hover:underline">{project.title}</p>
                          <p className="text-xs text-gray-500 group-hover:text-gray-300 line-clamp-2 mt-1">{project.desc}</p>
                          {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="text-[10px] text-blue-600 group-hover:text-cyan-300 mt-1 block">Open Link</a>}
                       </div>
                    </div>
                 ))}
               </div>
            </div>
          </motion.div>
        )}
      </main>

      {/* 2. IMPORTED DOCK */}
      <OSDock data={data} />
    </div>
  );
}

// Micro-component for the classic blue drag bar
const RetroHeader = ({ title }: { title: string }) => (
  <div className="h-6 bg-gradient-to-r from-[#000080] to-[#1084d0] flex items-center justify-between px-1 cursor-grab active:cursor-grabbing">
    <div className="flex items-center gap-1">
       <TerminalSquare className="w-4 h-4 text-white" />
       <span className="text-white font-bold text-xs tracking-wide truncate">{title}</span>
    </div>
    <div className="flex gap-[2px] shrink-0">
      <div className="w-4 h-4 bg-[#c0c0c0] border-t-white border-l-white border-b-black border-r-black border shadow-sm flex items-center justify-center text-[10px] font-black leading-none">_</div>
      <div className="w-4 h-4 bg-[#c0c0c0] border-t-white border-l-white border-b-black border-r-black border shadow-sm flex items-center justify-center text-[10px] font-black leading-none">□</div>
      <div className="w-4 h-4 bg-[#c0c0c0] border-t-white border-l-white border-b-black border-r-black border shadow-sm flex items-center justify-center text-[10px] font-black leading-none">X</div>
    </div>
  </div>
);
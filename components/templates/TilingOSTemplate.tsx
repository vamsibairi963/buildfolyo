"use client";

import OSMenuBar from "@/components/portfolio-blocks/Navbars/OSMenuBar";
import OSDock from "@/components/portfolio-blocks/Footers/OSDock";
import { TerminalSquare, Cpu, Terminal, ArrowRight } from "lucide-react";

export default function TilingOSTemplate({ data }: any) {
  // Ultra-modern Cyber-Glass Palette
  // OPTIMIZED: Removed backdrop blur on mobile and downgraded shadow to save GPU
  const tileBg = "bg-[#0A0A0A]/95 md:bg-[#0A0A0A]/60 md:backdrop-blur-2xl";
  const tileBorder = "border border-white/10 hover:border-cyan-500/50 shadow-md md:shadow-[0_8px_32px_0_rgba(0,0,0,0.36)] md:hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] transition-all duration-500";

  return (
    <div className="min-h-screen bg-[#020202] text-gray-300 font-mono overflow-hidden relative selection:bg-cyan-500/30">
      
      {/* --- AMBIENT NEON GLOWS --- */}
      {/* Desktop */}
      <div className="hidden md:block absolute top-0 left-[10%] w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
      <div className="hidden md:block absolute bottom-[-10%] right-[10%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />
      
      {/* Mobile */}
      <div className="md:hidden absolute top-[5%] left-[5%] w-[250px] h-[250px] bg-cyan-600/10 rounded-full blur-[60px] pointer-events-none" />
      <div className="md:hidden absolute bottom-[5%] right-[5%] w-[250px] h-[250px] bg-purple-600/10 rounded-full blur-[60px] pointer-events-none" />
      
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>

      {/* 1. IMPORTED MENU BAR */}
      <OSMenuBar data={data} />

      {/* --- TILING WORKSPACE --- */}
      <main className="absolute inset-0 pt-16 pb-32 px-4 md:px-8 flex items-center justify-center">
        <div className="w-full h-full max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 md:grid-rows-8 gap-4 md:gap-6">

          {/* 🪟 TILE 1: SYSTEM PROFILE (Col 1-4) */}
          <div id="profile" className={`md:col-span-4 md:row-span-8 ${tileBg} ${tileBorder} rounded-2xl flex flex-col overflow-hidden`}>
            <TileHeader title="neofetch --user" icon={<TerminalSquare className="w-4 h-4 text-cyan-400" />} />
            <div className="p-6 overflow-y-auto h-full flex flex-col">
              
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-500 p-[2px] mb-6 shadow-none md:shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                 <div className="w-full h-full bg-[#0A0A0A] rounded-[14px] flex items-center justify-center text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 to-purple-500">
                    {data?.name ? data.name.charAt(0).toUpperCase() : "U"}
                 </div>
              </div>

              <div className="mb-6 space-y-2 text-sm">
                <p className="font-bold text-cyan-400 text-lg mb-2">{data?.name?.toLowerCase().replace(" ", "_") || "user"}@devdeck</p>
                <div className="grid grid-cols-[80px_1fr] gap-2 items-center">
                  <span className="text-purple-400 font-bold">OS</span> <span className="text-white">Cyber_Tiling_WM</span>
                  <span className="text-purple-400 font-bold">Host</span> <span className="text-white">{data?.location || "127.0.0.1"}</span>
                  <span className="text-purple-400 font-bold">Uptime</span> <span className="text-white">99.99%</span>
                  <span className="text-purple-400 font-bold">Shell</span> <span className="text-white">zsh 5.8</span>
                  <span className="text-purple-400 font-bold">Role</span> <span className="text-white">{data?.role || "Engineer"}</span>
                </div>
              </div>

              <div className="p-4 bg-white/5 border border-white/10 rounded-xl text-sm leading-relaxed text-gray-400 mt-auto">
                <span className="text-green-400">/* BIO */</span><br/>
                {data?.bio || "A highly optimized engineer building scalable systems and immersive interfaces."}
              </div>
            </div>
          </div>

          {/* 🪟 TILE 2: SYSTEM RESOURCES / SKILLS */}
          <div id="skills" className={`md:col-span-8 md:row-span-2 ${tileBg} ${tileBorder} rounded-2xl flex flex-col overflow-hidden`}>
            <TileHeader title="htop - dependencies" icon={<Cpu className="w-4 h-4 text-purple-400" />} />
            <div className="p-6 overflow-y-auto grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-4 items-center h-full">
              {data?.skills?.map((skill: any, i: number) => {
                const skillName = typeof skill === "string" ? skill : skill.name;
                const usage = typeof skill === "object" && skill.level ? skill.level : 80 + ((i * 13) % 19); 

                return (
                  <div key={i} className="text-xs">
                    <div className="flex justify-between mb-2">
                      <span className="font-bold text-white line-clamp-1">{skillName}</span>
                      <span suppressHydrationWarning className="text-cyan-400 font-bold">{usage}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/10">
                      <div 
                        suppressHydrationWarning
                        className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 shadow-none md:shadow-[0_0_10px_rgba(6,182,212,0.8)]" 
                        style={{ width: `${usage}%` }}
                      ></div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* 🪟 TILE 3: CAREER LOGS (Experience & Education) */}
          {(data?.experience?.length > 0 || data?.education?.length > 0) && (
            <div id="experience" className={`md:col-span-8 md:row-span-2 ${tileBg} ${tileBorder} rounded-2xl flex flex-col overflow-hidden`}>
              <TileHeader title="cat /var/log/career.log" icon={<Terminal className="w-4 h-4 text-yellow-400" />} />
              <div className="p-6 overflow-y-auto h-full flex flex-col md:flex-row gap-8">
                
                {data?.experience?.length > 0 && (
                  <div className="flex-1">
                    <p className="text-yellow-400 font-bold mb-4 text-xs">root@devdeck:~# ./print_experience.sh</p>
                    {data.experience.map((job: any, i: number) => (
                      <div key={i} className="mb-4 border-l-2 border-cyan-500/30 pl-4">
                        <p className="font-bold text-white text-sm">{job.role} <span className="text-purple-400">@ {job.company}</span></p>
                        <p className="text-xs text-cyan-400 mb-1">[{job.duration}]</p>
                        <p className="text-xs text-gray-400">{job.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                {data?.education?.length > 0 && (
                  <div className="flex-1 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-8">
                    <p className="text-yellow-400 font-bold mb-4 text-xs">root@devdeck:~# ./print_education.sh</p>
                    {data.education.map((edu: any, i: number) => (
                      <div key={i} className="mb-4 border-l-2 border-green-500/30 pl-4">
                        <p className="font-bold text-white text-sm">{edu.school}</p>
                        <p className="text-xs text-gray-300">{edu.degree}</p>
                        <p className="text-xs text-green-400">[{edu.duration}]</p>
                      </div>
                    ))}
                  </div>
                )}

              </div>
            </div>
          )}

          {/* 🪟 TILE 4: CODE EXPLORER / PROJECTS */}
          <div id="projects" className={`md:col-span-8 md:row-span-4 ${tileBg} ${tileBorder} rounded-2xl flex flex-col overflow-hidden`}>
            <TileHeader title="nvim ~/projects.tsx" icon={<Terminal className="w-4 h-4 text-green-400" />} />
            <div className="flex h-full overflow-hidden">
              <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-6">
                {data?.projects?.map((project: any, i: number) => (
                  <div key={i} className="shrink-0 bg-[#050505]/50 border-y border-r border-l-4 border-white/5 border-l-transparent hover:border-l-cyan-400 hover:bg-white/5 transition-all group p-6 rounded-r-xl">
                    <div className="pl-0 md:pl-2">
                      <h3 className="font-bold text-lg mb-2 tracking-tight">
                        <span className="text-pink-500">const</span> <span className="text-cyan-400">{project.title.replace(/\s+/g, '')}</span> <span className="text-pink-500">=</span> <span className="text-yellow-300">()</span> <span className="text-pink-500">=&gt;</span> <span className="text-yellow-300">{`{`}</span>
                      </h3>
                      <p className="text-sm text-gray-400 mb-4 ml-2 md:ml-4 leading-relaxed border-l border-white/10 pl-4">
                        <span className="text-green-400">{"//"} {project.desc}</span>
                      </p>
                      <div className="flex flex-wrap gap-2 mb-6 ml-2 md:ml-4">
                        {project.tech?.map((t: string, j: number) => (
                          <span key={j} className="text-[10px] bg-white/5 border border-white/10 text-cyan-300 px-2 py-1 rounded-md uppercase tracking-widest font-bold shadow-inner">
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-4 border-t border-white/10 pt-4 ml-2 md:ml-4">
                        {project.link && (
                          <a href={project.link} target="_blank" rel="noreferrer" className="text-xs font-bold text-black bg-cyan-400 px-4 py-1.5 rounded-md hover:bg-white transition-colors flex items-center gap-2 shadow-none md:shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                            [ EXECUTE ] <ArrowRight className="w-3 h-3" />
                          </a>
                        )}
                        {project.github && (
                          <a href={project.github} target="_blank" rel="noreferrer" className="text-xs text-gray-400 hover:text-white px-4 py-1.5 border border-white/10 rounded-md hover:bg-white/10 transition-colors flex items-center gap-1">
                            [ SOURCE ]
                          </a>
                        )}
                      </div>
                      <h3 className="font-bold text-lg mt-4 text-yellow-300 tracking-tight">
                        <span className="text-yellow-300">{`}`}</span>
                      </h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Vim Statusbar */}
            <div className="bg-cyan-500/10 border-t border-cyan-500/30 text-cyan-400 px-4 md:px-6 py-2 text-xs font-bold flex justify-between tracking-widest">
              <span className="uppercase">NORMAL</span>
              <span className="hidden sm:inline-block">~/projects.tsx</span>
              <span>utf-8 [unix]</span>
            </div>
          </div>

        </div>
      </main>

      {/* 2. IMPORTED DOCK */}
      <OSDock data={data} />
    </div>
  );
}

// Beautiful Glassmorphic Window Header
const TileHeader = ({ title, icon }: { title: string, icon: any }) => (
  <div className="bg-white/5 border-b border-white/10 px-4 py-3 flex items-center justify-between select-none">
    <div className="flex items-center gap-3">
       <div className="flex gap-1.5">
         <div className="w-3 h-3 rounded-full bg-red-500/80 shadow-[0_0_8px_rgba(239,68,68,0.8)] border border-white/20"></div>
         <div className="w-3 h-3 rounded-full bg-yellow-500/80 shadow-[0_0_8px_rgba(234,179,8,0.8)] border border-white/20"></div>
         <div className="w-3 h-3 rounded-full bg-green-500/80 shadow-[0_0_8px_rgba(34,197,94,0.8)] border border-white/20"></div>
       </div>
    </div>
    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-300">
      {icon} {title}
    </div>
    <div className="w-12"></div>
  </div>
);
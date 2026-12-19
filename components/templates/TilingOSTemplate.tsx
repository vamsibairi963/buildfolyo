"use client";
import type { PortfolioData } from "@/types/portfolio";
import { useMounted } from "@/lib/hooks/useMounted";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import OSMenuBar from "@/components/portfolio-blocks/Navbars/OSMenuBar";
import { TerminalSquare, Cpu, Terminal, ArrowRight, Code, Maximize2, Mail, Github, Linkedin, Twitter } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function TilingOSTemplate({ data }: { data: PortfolioData }) {
  const mounted = useMounted();
  const [activeTile, setActiveTile] = useState<string | null>(null);


  if (!mounted || !data) return null;

  // STRICT EXISTENCE CHECKS
  const hasSkills = data.skills && data.skills.length > 0;
  const hasExperience = data.experience && data.experience.length > 0;
  const hasEducation = data.education && data.education.length > 0;
  const hasProjects = data.projects && data.projects.length > 0;

  // Ultra-modern Cyber-Glass Palette
  const tileBg = "bg-[#0A0A0A]/95 md:bg-[#0A0A0A]/60 md:backdrop-blur-2xl";
  const tileBorder = "border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]";

  return (
    <div className="min-h-screen bg-[#020202] text-gray-300 font-mono overflow-hidden relative selection:bg-cyan-500/30 flex flex-col">
      
      {/* --- AMBIENT NEON GLOWS --- */}
      <div className="hidden md:block absolute top-0 left-[10%] w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
      <div className="hidden md:block absolute bottom-[-10%] right-[10%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>

      {/* 1. TOP MENU BAR */}
      <OSMenuBar data={data} />

      {/* --- TILING WORKSPACE (No Scrollbars, Hover to Expand) --- */}
      <main className="flex-1 relative pt-12 pb-24 px-4 md:px-8 flex items-center justify-center">
        <div className="w-full h-full max-w-[1400px] mx-auto flex flex-col md:flex-row gap-4 md:gap-6">

          {/* 🪟 LEFT COL: PROFILE (Always 1/3 width, full height) */}
          <div 
            className={`w-full md:w-1/3 flex flex-col group cursor-pointer ${tileBg} ${tileBorder} rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300 relative`} 
            onClick={() => setActiveTile('profile')}
          >
            <TileHeader title="neofetch --user" icon={<TerminalSquare className="w-4 h-4 text-cyan-400" />} />
            <div className="relative flex-1 overflow-hidden">
               <div className="p-6 h-full"><ProfileContent data={data} /></div>
               <ExpandOverlay />
            </div>
          </div>

          {/* 🪟 RIGHT COL: DYNAMIC CONTENT (2/3 width, flex col distributes height dynamically) */}
          <div className="w-full md:w-2/3 h-full flex flex-col gap-4 md:gap-6 overflow-hidden">
            
            {hasSkills && (
              <div 
                className={`flex-[1] flex flex-col group cursor-pointer ${tileBg} ${tileBorder} rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 relative`} 
                onClick={() => setActiveTile('skills')}
              >
                <TileHeader title="htop - dependencies" icon={<Cpu className="w-4 h-4 text-purple-400" />} />
                <div className="relative flex-1 overflow-hidden">
                   <div className="p-6 h-full"><SkillsContent data={data} /></div>
                   <ExpandOverlay />
                </div>
              </div>
            )}

            {(hasExperience || hasEducation) && (
              <div 
                className={`flex-[1.5] flex flex-col group cursor-pointer ${tileBg} ${tileBorder} rounded-2xl overflow-hidden hover:border-yellow-500/50 transition-all duration-300 relative`} 
                onClick={() => setActiveTile('career')}
              >
                <TileHeader title="cat /var/log/career.log" icon={<Terminal className="w-4 h-4 text-yellow-400" />} />
                <div className="relative flex-1 overflow-hidden">
                   <div className="p-6 h-full"><CareerContent data={data} /></div>
                   <ExpandOverlay />
                </div>
              </div>
            )}

            {hasProjects && (
              <div 
                className={`flex-[2] flex flex-col group cursor-pointer ${tileBg} ${tileBorder} rounded-2xl overflow-hidden hover:border-green-500/50 transition-all duration-300 relative`} 
                onClick={() => setActiveTile('projects')}
              >
                <TileHeader title="nvim ~/projects.tsx" icon={<Code className="w-4 h-4 text-green-400" />} />
                <div className="relative flex-1 overflow-hidden flex flex-col">
                   <div className="p-0 flex-1"><ProjectsContent data={data} /></div>
                   <div className="bg-cyan-500/10 border-t border-cyan-500/30 text-cyan-400 px-6 py-2 text-xs font-bold flex justify-between tracking-widest shrink-0">
                     <span className="uppercase">NORMAL</span><span className="hidden sm:inline-block">~/projects.tsx</span><span>utf-8 [unix]</span>
                   </div>
                   <ExpandOverlay />
                </div>
              </div>
            )}

          </div>
        </div>
      </main>



      {/* --- POPUP MODAL (Active Expanded Tile) --- */}
      <AnimatePresence>
        {activeTile && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-[200] p-4 md:p-12 flex items-center justify-center bg-black/80 backdrop-blur-md"
            onClick={() => setActiveTile(null)}
          >
            <motion.div
              className={`w-full max-w-5xl max-h-full flex flex-col ${tileBg} border border-cyan-500/50 rounded-2xl shadow-[0_0_50px_rgba(6,182,212,0.3)] overflow-hidden cursor-default`}
              onClick={(e) => e.stopPropagation()} // Prevent clicking inside modal from closing it
            >
              {activeTile === 'profile' && <TileHeader title="neofetch --user" icon={<TerminalSquare className="w-4 h-4 text-cyan-400" />} isModal onClose={() => setActiveTile(null)} />}
              {activeTile === 'skills' && <TileHeader title="htop - dependencies" icon={<Cpu className="w-4 h-4 text-purple-400" />} isModal onClose={() => setActiveTile(null)} />}
              {activeTile === 'career' && <TileHeader title="cat /var/log/career.log" icon={<Terminal className="w-4 h-4 text-yellow-400" />} isModal onClose={() => setActiveTile(null)} />}
              {activeTile === 'projects' && <TileHeader title="nvim ~/projects.tsx" icon={<Code className="w-4 h-4 text-green-400" />} isModal onClose={() => setActiveTile(null)} />}
              
              {/* Invisible scrollbars, but totally scrollable! */}
              <div className="overflow-y-auto flex-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                <div className="p-6 md:p-10 h-full">
                  {activeTile === 'profile' && <ProfileContent data={data} />}
                  {activeTile === 'skills' && <SkillsContent data={data} />}
                  {activeTile === 'career' && <CareerContent data={data} />}
                  {activeTile === 'projects' && <ProjectsContent data={data} isModal />}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

// --- HELPER UI COMPONENTS ---

const ExpandOverlay = () => (
  <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
    <span className="bg-cyan-500 text-black px-5 py-2.5 rounded-full font-black text-xs uppercase tracking-widest flex items-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.5)]">
       <Maximize2 className="w-4 h-4" /> Expand
    </span>
  </div>
);

const TileHeader = ({ title, icon, isModal = false, onClose }: { title: string; icon: React.ReactNode; isModal?: boolean; onClose?: () => void }) => (
  <div className="bg-white/5 border-b border-white/10 px-4 py-3 flex items-center justify-between select-none shrink-0">
    <div className="flex items-center gap-3">
       <div className="flex gap-1.5">
         <button onClick={onClose} className={`w-3 h-3 rounded-full ${isModal ? 'bg-red-500 hover:bg-red-400 shadow-[0_0_8px_rgba(239,68,68,0.8)] cursor-pointer' : 'bg-red-500/50'} border border-white/20 transition-colors`}></button>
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

// --- CONTENT RENDERERS (Reused for Grid & Modal) ---

const ProfileContent = ({ data }: { data: PortfolioData }) => (
  <div className="flex flex-col h-full">
    <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-500 p-[2px] mb-6 shadow-[0_0_20px_rgba(6,182,212,0.3)] shrink-0">
       <div className="w-full h-full bg-[#0A0A0A] rounded-[14px] flex items-center justify-center text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 to-purple-500">
          {data?.name ? data.name.charAt(0).toUpperCase() : "U"}
       </div>
    </div>
    <div className="mb-6 space-y-2 text-sm">
      <p className="font-bold text-cyan-400 text-lg mb-4">{data?.name?.toLowerCase().replace(" ", "_") || "user"}@folyo</p>
      <div className="grid grid-cols-[80px_1fr] gap-3 items-center">
        <span className="text-purple-400 font-bold">OS</span> <span className="text-white">Cyber_Tiling_WM</span>
        <span className="text-purple-400 font-bold">Host</span> <span className="text-white">{data?.location || "127.0.0.1"}</span>
        <span className="text-purple-400 font-bold">Uptime</span> <span className="text-white">99.99%</span>
        <span className="text-purple-400 font-bold">Role</span> <span className="text-white">{data?.role || "Engineer"}</span>
      </div>
    </div>

    <div className="p-4 bg-white/5 border border-white/10 rounded-xl text-sm leading-relaxed text-gray-400">
      <span className="text-green-400">{"/* BIO */"}</span><br/>
      {data?.bio || "A highly optimized engineer building scalable systems and immersive interfaces."}
    </div>

    {/* Contact Information & Socials */}
    <div className="mt-auto pt-6 flex flex-col gap-3">
      <span className="text-green-400 text-xs font-bold mb-1">{"/* CONTACT & LINKS */"}</span>
      {data?.email && (
        <a href={`mailto:${data.email}`} className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-cyan-500 hover:text-white transition-colors">
          <Mail className="w-4 h-4" /> {data.email}
        </a>
      )}
      <div className="flex flex-wrap gap-4 mt-2">
        {data?.socials?.github && (
          <a href={data.socials.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors">
            <Github className="w-5 h-5" />
          </a>
        )}
        {data?.socials?.linkedin && (
          <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500 hover:text-white transition-colors">
            <Linkedin className="w-5 h-5" />
          </a>
        )}
        {data?.socials?.twitter && (
          <a href={data.socials.twitter} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-400 hover:text-white transition-colors">
            <Twitter className="w-5 h-5" />
          </a>
        )}
        {data.socials?.leetcode && (
          <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-yellow-500 hover:text-white transition-colors">
            <LeetCodeIcon className="w-5 h-5" />
          </a>
        )}
      </div>
    </div>
  </div>
);

const SkillsContent = ({ data }: { data: PortfolioData }) => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-6 items-start h-full">
    {data?.skills?.map((skill: string | { name: string; level?: number }, i: number) => {
      const skillName = typeof skill === "string" ? skill : skill.name;
      const usage = typeof skill === "object" && skill.level ? skill.level : 75 + ((i * 17) % 25); 
      return (
        <div key={i} className="text-xs">
          <div className="flex justify-between mb-2">
            <span className="font-bold text-white line-clamp-1">{skillName}</span>
            <span className="text-cyan-400 font-bold">{usage}%</span>
          </div>
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/10">
            <div className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]" style={{ width: `${usage}%` }}></div>
          </div>
        </div>
      )
    })}
  </div>
);

const CareerContent = ({ data }: { data: PortfolioData }) => (
  <div className="flex flex-col md:flex-row gap-8 h-full">
    {data?.experience?.length > 0 && (
      <div className="flex-1">
        <p className="text-yellow-400 font-bold mb-6 text-xs bg-yellow-500/10 px-3 py-1.5 inline-block rounded border border-yellow-500/20">root@folyo:~# ./print_experience.sh</p>
        <div className="space-y-6">
          {data.experience.map((job, i: number) => (
            <div key={i} className="border-l-2 border-cyan-500/30 pl-4 relative">
              <div className="absolute top-0 -left-[5px] w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
              <p className="font-bold text-white text-base leading-tight mb-1">{job.role}</p>
              <p className="text-sm text-purple-400 font-bold mb-1">@ {job.company} <span className="text-cyan-400 text-xs ml-2 font-normal">[{job.duration}]</span></p>
              <p className="text-sm text-gray-400 leading-relaxed mt-2">{job.description || job.desc}</p>
            </div>
          ))}
        </div>
      </div>
    )}
    {data?.education?.length > 0 && (
      <div className="flex-1 border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
        <p className="text-green-400 font-bold mb-6 text-xs bg-green-500/10 px-3 py-1.5 inline-block rounded border border-green-500/20">root@folyo:~# ./print_education.sh</p>
        <div className="space-y-6">
          {data.education.map((edu, i: number) => (
            <div key={i} className="border-l-2 border-green-500/30 pl-4 relative">
              <div className="absolute top-0 -left-[5px] w-2 h-2 bg-green-400 rounded-full shadow-[0_0_10px_rgba(74,222,128,0.8)]"></div>
              <p className="font-bold text-white text-base leading-tight mb-1">{edu.school || edu.institution}</p>
              <p className="text-sm text-gray-300 font-bold">{edu.degree}</p>
              <p className="text-xs text-green-400 mt-1">[{edu.duration || edu.year}]</p>
            </div>
          ))}
        </div>
      </div>
    )}
  </div>
);

const ProjectsContent = ({ data, isModal = false }: { data: PortfolioData, isModal?: boolean }) => (
  <div className="flex flex-col gap-0 h-full">
    {data?.projects?.map((project, i: number) => (
      <div key={i} className="shrink-0 bg-[#050505]/50 border-b border-white/5 hover:bg-white/5 transition-all p-6 md:px-8">
        <div>
          <h3 className="font-bold text-lg mb-2 tracking-tight">
            <span className="text-pink-500">const</span> <span className="text-cyan-400">{project.title.replace(/\s+/g, '')}</span> <span className="text-pink-500">=</span> <span className="text-yellow-300">()</span> <span className="text-pink-500">=&gt;</span> <span className="text-yellow-300">{`{`}</span>
          </h3>
          <p className="text-sm text-gray-400 mb-4 ml-4 leading-relaxed border-l border-white/10 pl-4 py-1">
            <span className="text-green-400">{"//"} {project.desc}</span>
          </p>
          <div className="flex flex-wrap gap-2 mb-6 ml-4">
            {project.tech?.map((t: string, j: number) => (
              <span key={j} className="text-[10px] bg-white/5 border border-white/10 text-cyan-300 px-2 py-1 rounded-md uppercase tracking-widest font-bold shadow-inner">
                {t}
              </span>
            ))}
          </div>
          {/* Action Buttons: Only functional if in Modal view to prevent overlay conflicts */}
          <div className="flex flex-wrap gap-4 border-t border-white/10 pt-4 ml-4">
            {project.link && (
              <a href={project.link} target="_blank" rel="noreferrer" className={`text-xs font-bold text-black bg-cyan-400 px-4 py-2 rounded-md transition-colors flex items-center gap-2 ${isModal ? 'hover:bg-white cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.4)]' : 'opacity-80 pointer-events-none'}`}>
                [ EXECUTE LIVE ] <ArrowRight className="w-3 h-3" />
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className={`text-xs text-gray-400 px-4 py-2 border border-white/10 rounded-md transition-colors flex items-center gap-1 ${isModal ? 'hover:text-white hover:bg-white/10 cursor-pointer' : 'opacity-80 pointer-events-none'}`}>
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
);
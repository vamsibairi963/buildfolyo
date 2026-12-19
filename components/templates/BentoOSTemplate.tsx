"use client";
import type { PortfolioData } from "@/types/portfolio";
import { useMounted } from "@/lib/hooks/useMounted";

import OSMenuBar from "@/components/portfolio-blocks/Navbars/OSMenuBar";
import OSDock from "@/components/portfolio-blocks/Footers/OSDock";
import { CloudRain, Music, MapPin, ArrowUpRight, Zap, Briefcase, GraduationCap } from "lucide-react";

export default function BentoOSTemplate({ data }: { data: PortfolioData }) {
  const mounted = useMounted();

  // Prevent hydration errors by ensuring the component only renders after mounting

  if (!mounted) return null;

  // Static heights for the "Now Playing" animation to prevent hydration mismatch from Math.random()
  const pulseHeights = ["40%", "80%", "60%", "100%", "50%", "70%"];

  return (
    <div className="min-h-screen bg-[#F2F2F7] dark:bg-[#000000] text-black dark:text-white font-sans overflow-hidden relative selection:bg-pink-500/30">
      
      {/* Soft Ambient Mesh Background */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-pink-400/30 rounded-full blur-[100px] pointer-events-none mix-blend-multiply dark:mix-blend-screen" />
      <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] bg-blue-400/30 rounded-full blur-[120px] pointer-events-none mix-blend-multiply dark:mix-blend-screen" />
      <div className="absolute bottom-[-10%] left-[20%] w-[400px] h-[400px] bg-orange-300/30 rounded-full blur-[100px] pointer-events-none mix-blend-multiply dark:mix-blend-screen" />

      <OSMenuBar data={data} />

      <main className="absolute inset-0 pt-20 pb-40 md:pb-32 px-4 md:px-6 overflow-y-auto">
        {/* CSS Grid with auto-flow dense ensures that if a block is removed, others fill the space */}
        <div className="max-w-[1000px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 auto-rows-[minmax(160px,auto)] md:auto-rows-[minmax(200px,auto)] grid-flow-dense">

          {/* 1. PROFILE (Conditional) */}
          {(data?.name || data?.bio) && (
            <div id="about" className="col-span-2 row-span-2 bg-white/60 dark:bg-white/10 backdrop-blur-3xl border border-white/40 dark:border-white/10 rounded-[2rem] p-6 md:p-8 shadow-xl flex flex-col justify-between lg:hover:scale-[1.02] transition-transform duration-300 cursor-default">
              <div>
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-tr from-orange-400 to-pink-500 mb-4 md:mb-6 shadow-inner border border-white/20 flex items-center justify-center text-white text-xl md:text-2xl font-black">
                   {data?.name ? data.name.charAt(0).toUpperCase() : "D"}
                </div>
                <h1 className="text-2xl md:text-4xl font-bold tracking-tight mb-1 md:mb-2">{data?.name || "Developer"}</h1>
                <p className="text-gray-500 dark:text-gray-400 text-sm md:text-base font-medium mb-3 md:mb-4">{data?.role || "Software Engineer"}</p>
              </div>
              <p className="text-sm md:text-base leading-relaxed font-medium">
                {data?.bio}
              </p>
            </div>
          )}

          {/* 2. LOCATION (Conditional) */}
          {data?.location && (
            <div className="col-span-1 bg-gradient-to-br from-blue-400 to-blue-600 text-white rounded-[2rem] p-5 md:p-6 shadow-xl flex flex-col justify-between lg:hover:scale-[1.05] transition-transform duration-300 cursor-default">
              <div className="flex justify-between items-start">
                <MapPin className="w-5 h-5 md:w-6 md:h-6" />
                <CloudRain className="w-6 h-6 md:w-8 md:h-8 opacity-80" />
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-light mb-1">72°</p>
                <p className="font-medium text-xs md:text-sm line-clamp-1">{data.location}</p>
              </div>
            </div>
          )}

          {/* 3. NOW PLAYING WIDGET (Always renders as part of aesthetic, but hydration-safe) */}
          <div className="col-span-1 bg-white/60 dark:bg-white/10 backdrop-blur-3xl border border-white/40 dark:border-white/10 rounded-[2rem] p-5 md:p-6 shadow-xl flex flex-col justify-between lg:hover:scale-[1.05] transition-transform duration-300 cursor-default relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-pink-500/20 blur-2xl rounded-full"></div>
            <div className="flex items-center gap-2 text-pink-500 mb-2 relative z-10">
              <Music className="w-3 h-3 md:w-4 md:h-4" /> <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest">Vibing</span>
            </div>
            <div className="relative z-10">
              <p className="font-bold text-base md:text-lg leading-tight truncate">Lofi Beats</p>
              <p className="text-[10px] md:text-xs text-gray-500 dark:text-gray-400">ChilledCow</p>
            </div>
            <div className="flex gap-1 items-end h-6 md:h-8 relative z-10 mt-2">
              {pulseHeights.map((height, i) => (
                <div key={i} className="w-1 md:w-1.5 bg-pink-500/50 rounded-full animate-pulse" style={{ height: height, animationDelay: `${i * 0.1}s` }}></div>
              ))}
            </div>
          </div>

          {/* 4. TECH STACK / SKILLS (Conditional) */}
          {data?.skills?.length > 0 && (
            <div id="skills" className="col-span-2 bg-white/60 dark:bg-white/10 backdrop-blur-3xl border border-white/40 dark:border-white/10 rounded-[2rem] p-5 md:p-6 shadow-xl flex flex-col justify-between lg:hover:scale-[1.02] transition-transform duration-300 cursor-default">
              <div className="flex items-center gap-2 text-orange-500 mb-3 md:mb-4">
                <Zap className="w-4 h-4 md:w-5 md:h-5 fill-current" /> <span className="font-bold text-sm md:text-base">Core Stack</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill: string, i: number) => (
                  <span key={i} className="px-2.5 py-1 md:px-3 md:py-1.5 bg-white dark:bg-black/40 shadow-sm rounded-xl text-[10px] md:text-xs font-bold">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* 5. EXPERIENCE (Conditional) */}
          {data?.experience?.length > 0 && (
            <div id="experience" className="col-span-2 md:col-span-2 bg-white/60 dark:bg-white/10 backdrop-blur-3xl border border-white/40 dark:border-white/10 rounded-[2rem] p-5 md:p-6 shadow-xl flex flex-col gap-4 lg:hover:scale-[1.02] transition-transform duration-300">
              <h3 className="text-base md:text-lg font-bold flex items-center gap-2 text-blue-500">
                <Briefcase className="w-4 h-4 md:w-5 md:h-5" /> Experience
              </h3>
              <div className="space-y-3 overflow-y-auto pr-2">
                {data.experience.map((job, i: number) => (
                  <div key={i} className="bg-white/40 dark:bg-black/20 p-3 md:p-4 rounded-xl border border-white/20">
                    <div className="flex flex-col md:flex-row justify-between md:items-start mb-1 gap-1 md:gap-0">
                      <h4 className="font-bold text-sm md:text-base leading-tight">{job.role} <br/><span className="text-gray-500 dark:text-gray-400 font-medium text-xs md:text-sm">@ {job.company}</span></h4>
                      <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest bg-black/5 dark:bg-white/10 px-2 py-1 rounded-md w-fit shrink-0">{job.duration}</span>
                    </div>
                    {job.description && <p className="text-xs md:text-sm opacity-80 leading-relaxed mt-2 line-clamp-3">{job.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. EDUCATION (Conditional) */}
          {data?.education?.length > 0 && (
            <div id="education" className="col-span-2 md:col-span-2 bg-white/60 dark:bg-white/10 backdrop-blur-3xl border border-white/40 dark:border-white/10 rounded-[2rem] p-5 md:p-6 shadow-xl flex flex-col gap-4 lg:hover:scale-[1.02] transition-transform duration-300">
              <h3 className="text-base md:text-lg font-bold flex items-center gap-2 text-purple-500">
                <GraduationCap className="w-4 h-4 md:w-5 md:h-5" /> Education
              </h3>
              <div className="space-y-3 overflow-y-auto pr-2">
                {data.education.map((edu, i: number) => (
                  <div key={i} className="bg-white/40 dark:bg-black/20 p-3 md:p-4 rounded-xl border border-white/20">
                    <h4 className="font-bold text-sm md:text-base leading-tight mb-1">{edu.degree}</h4>
                    <p className="text-xs md:text-sm font-medium text-gray-600 dark:text-gray-300">{edu.school}</p>
                    <p className="text-[10px] md:text-xs font-bold text-gray-400 dark:text-gray-500 mt-2">{(edu.duration || edu.year)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. PROJECTS (Conditional) */}
          {data?.projects?.length > 0 && data.projects.map((project, i: number) => {
            const isLastOdd = data.projects.length % 2 !== 0 && i === data.projects.length - 1;
            return (
              <a 
                id="projects" href={project.link || project.github || "#"} target="_blank" rel="noreferrer" key={`proj-${i}`} 
                className={`${isLastOdd ? 'col-span-2 md:col-span-4' : 'col-span-2'} bg-black text-white dark:bg-white dark:text-black rounded-[2rem] p-5 md:p-6 shadow-xl flex flex-col justify-between lg:hover:scale-[1.02] transition-transform duration-300 group`}
              >
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg md:text-2xl font-bold line-clamp-1 pr-2">{project.title}</h3>
                    <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-white/20 dark:bg-black/10 flex items-center justify-center lg:group-hover:rotate-45 transition-transform shrink-0">
                      <ArrowUpRight className="w-3 h-3 md:w-4 md:h-4" />
                    </div>
                  </div>
                  <p className="text-xs md:text-sm opacity-70 line-clamp-2 mb-4">{project.desc}</p>
                </div>
                {project.tech && project.tech.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {project.tech.slice(0, 3).map((t: string, j: number) => (
                      <span key={j} className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest border border-white/20 dark:border-black/20 px-2 py-1 rounded-lg shrink-0">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </a>
            );
          })}
        </div>
      </main>
      <OSDock data={data} />
    </div>
  );
}
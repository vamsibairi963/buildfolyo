"use client";

import OSMenuBar from "@/components/portfolio-blocks/Navbars/OSMenuBar";
import OSDock from "@/components/portfolio-blocks/Footers/OSDock";
import { CloudRain, Music, MapPin, ArrowUpRight, Zap } from "lucide-react";

export default function BentoOSTemplate({ data }: any) {
  return (
    <div className="min-h-screen bg-[#F2F2F7] dark:bg-[#000000] text-black dark:text-white font-sans overflow-hidden relative selection:bg-pink-500/30">
      
      {/* Soft Ambient Mesh Background */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-pink-400/30 rounded-full blur-[100px] pointer-events-none mix-blend-multiply dark:mix-blend-screen" />
      <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] bg-blue-400/30 rounded-full blur-[120px] pointer-events-none mix-blend-multiply dark:mix-blend-screen" />
      <div className="absolute bottom-[-10%] left-[20%] w-[400px] h-[400px] bg-orange-300/30 rounded-full blur-[100px] pointer-events-none mix-blend-multiply dark:mix-blend-screen" />

      {/* 1. IMPORTED MENU BAR */}
      <OSMenuBar data={data} />

      <main className="absolute inset-0 pt-20 pb-32 px-6 overflow-y-auto">
        <div className="max-w-[1000px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[160px] md:auto-rows-[200px]">

          {/* 🧩 WIDGET 1: Profile (2x2) */}
          <div id="about" className="col-span-2 row-span-2 bg-white/60 dark:bg-white/10 backdrop-blur-3xl border border-white/40 dark:border-white/10 rounded-[2rem] p-8 shadow-xl flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300 cursor-default">
            <div>
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-orange-400 to-pink-500 mb-6 shadow-inner border border-white/20 flex items-center justify-center text-white text-2xl font-black">
                 {data?.name ? data.name.charAt(0).toUpperCase() : "D"}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">{data?.name || "Developer"}</h1>
              <p className="text-gray-500 dark:text-gray-400 font-medium mb-4">{data?.role || "Software Engineer"}</p>
            </div>
            <p className="text-sm md:text-base leading-relaxed font-medium">
              {data?.bio || "I build beautiful, responsive, and highly functional digital experiences."}
            </p>
          </div>

          {/* 🧩 WIDGET 2: Location/Weather (1x1) */}
          <div className="col-span-1 row-span-1 bg-gradient-to-br from-blue-400 to-blue-600 text-white rounded-[2rem] p-6 shadow-xl flex flex-col justify-between hover:scale-[1.05] transition-transform duration-300 cursor-default">
            <div className="flex justify-between items-start">
              <MapPin className="w-6 h-6" />
              <CloudRain className="w-8 h-8 opacity-80" />
            </div>
            <div>
              <p className="text-3xl font-light mb-1">72°</p>
              <p className="font-medium text-sm line-clamp-1">{data?.location || "India"}</p>
            </div>
          </div>

          {/* 🧩 WIDGET 3: Now Playing (1x1) */}
          <div className="col-span-1 row-span-1 bg-white/60 dark:bg-white/10 backdrop-blur-3xl border border-white/40 dark:border-white/10 rounded-[2rem] p-6 shadow-xl flex flex-col justify-between hover:scale-[1.05] transition-transform duration-300 cursor-default relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-pink-500/20 blur-2xl rounded-full"></div>
            <div className="flex items-center gap-2 text-pink-500 mb-2 relative z-10">
              <Music className="w-4 h-4" /> <span className="text-xs font-bold uppercase tracking-widest">Coding To</span>
            </div>
            <div className="relative z-10">
              <p className="font-bold text-lg leading-tight">Lofi Beats</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">ChilledCow</p>
            </div>
            <div className="flex gap-1 items-end h-8 relative z-10">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} suppressHydrationWarning className="w-1.5 bg-pink-500/50 rounded-full animate-pulse" style={{ height: `${Math.random() * 100}%`, animationDelay: `${i * 0.1}s` }}></div>
              ))}
            </div>
          </div>

          {/* 🧩 WIDGET 4: Tech Stack (2x1) */}
          <div id="skills" className="col-span-2 row-span-1 bg-white/60 dark:bg-white/10 backdrop-blur-3xl border border-white/40 dark:border-white/10 rounded-[2rem] p-6 shadow-xl flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300 cursor-default">
            <div className="flex items-center gap-2 text-orange-500 mb-4">
              <Zap className="w-5 h-5 fill-current" /> <span className="font-bold">Core Stack</span>
            </div>
            <div className="flex flex-wrap gap-2 overflow-y-auto pr-2">
              {data?.skills?.map((skill: string, i: number) => (
                <span key={i} className="px-3 py-1.5 bg-white dark:bg-black/40 shadow-sm rounded-xl text-xs font-bold">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* 🧩 WIDGET 5: Experience & Education (Spans full width) */}
          {(data?.experience?.length > 0 || data?.education?.length > 0) && (
            <div id="experience" className="col-span-2 md:col-span-4 bg-white/60 dark:bg-white/10 backdrop-blur-3xl border border-white/40 dark:border-white/10 rounded-[2rem] p-6 shadow-xl flex flex-col md:flex-row gap-8 hover:scale-[1.01] transition-transform duration-300 overflow-y-auto">
              
              {/* Experience Column */}
              {data?.experience?.length > 0 && (
                <div className="flex-1 space-y-4">
                  <h3 className="text-lg font-bold flex items-center gap-2 text-blue-500">
                    <Zap className="w-5 h-5 fill-current" /> Experience
                  </h3>
                  {data.experience.map((job: any, i: number) => (
                    <div key={i} className="bg-white/40 dark:bg-black/20 p-4 rounded-xl border border-white/20">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-sm md:text-base">{job.role} <span className="text-gray-500 dark:text-gray-400 font-medium">@ {job.company}</span></h4>
                        <span className="text-[10px] font-bold uppercase tracking-widest bg-black/5 dark:bg-white/10 px-2 py-1 rounded-md shrink-0">{job.duration}</span>
                      </div>
                      <p className="text-xs md:text-sm opacity-80 leading-relaxed">{job.description}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Education Column */}
              {data?.education?.length > 0 && (
                <div className="flex-1 space-y-4">
                  <h3 className="text-lg font-bold flex items-center gap-2 text-orange-500">
                    <MapPin className="w-5 h-5 fill-current" /> Education
                  </h3>
                  {data.education.map((edu: any, i: number) => (
                    <div key={i} className="bg-white/40 dark:bg-black/20 p-4 rounded-xl border border-white/20">
                      <h4 className="font-bold text-sm md:text-base">{edu.school}</h4>
                      <p className="text-xs md:text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">{edu.degree}</p>
                      <span className="text-[10px] font-bold uppercase tracking-widest bg-black/5 dark:bg-white/10 px-2 py-1 rounded-md">{edu.duration}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 🧩 WIDGETS 6+: Projects (Dynamic Grid Mapping) */}
          {data?.projects?.map((project: any, i: number) => {
            const isLastOdd = data.projects.length % 2 !== 0 && i === data.projects.length - 1;
            
            return (
              <a 
                id="projects"
                href={project.link || project.github || "#"} target="_blank" rel="noreferrer"
                key={i} 
                className={`${isLastOdd ? 'col-span-2 md:col-span-4' : 'col-span-2'} row-span-1 bg-black text-white dark:bg-white dark:text-black rounded-[2rem] p-6 shadow-xl flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300 group`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl md:text-2xl font-bold line-clamp-1">{project.title}</h3>
                  <div className="w-8 h-8 rounded-full bg-white/20 dark:bg-black/10 flex items-center justify-center group-hover:rotate-45 transition-transform shrink-0 ml-4">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-sm opacity-70 line-clamp-2 mb-4">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                   {project.tech?.slice(0, isLastOdd ? 6 : 3).map((t: string, j: number) => (
                     <span key={j} className="text-[10px] font-bold uppercase tracking-widest border border-white/20 dark:border-black/20 px-2 py-1 rounded-lg shrink-0">
                       {t}
                     </span>
                   ))}
                </div>
              </a>
            );
          })}

        </div>
      </main>

      {/* 2. IMPORTED DOCK */}
      <OSDock data={data} />
    </div>
  );
}
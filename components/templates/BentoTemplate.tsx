import type { PortfolioData } from "@/types/portfolio";
import { Github, Linkedin, ExternalLink, Zap, GraduationCap, Building2 } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function BentoTemplate({ data }: { data: PortfolioData }) {
  if (!data) return null;

  const hideScrollbar = "[&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]";
  const cardStyle = "bg-white/80 backdrop-blur-2xl rounded-[2rem] p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/60 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300";

  return (
    <div className="min-h-screen bg-[#FCFCFC] text-gray-900 font-sans p-3 md:p-8 lg:p-12 selection:bg-violet-200 relative overflow-hidden">

      <div className="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-violet-200/60 rounded-full blur-[120px] mix-blend-multiply pointer-events-none"></div>
      <div className="fixed top-[20%] right-[-10%] w-[40vw] h-[40vw] bg-fuchsia-200/50 rounded-full blur-[120px] mix-blend-multiply pointer-events-none"></div>
      <div className="fixed bottom-[-20%] left-[20%] w-[60vw] h-[60vw] bg-blue-200/50 rounded-full blur-[120px] mix-blend-multiply pointer-events-none"></div>
      <div className="fixed inset-0 opacity-[0.4] pointer-events-none" style={{ backgroundImage: "radial-gradient(#d1d5db 1px, transparent 1px)", backgroundSize: "24px 24px" }}></div>

      {/* OPTIMIZATION: Mobile grid is now 2 columns. auto-rows use minmax to prevent clipping */}
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 auto-rows-[minmax(180px,auto)] md:auto-rows-[minmax(220px,auto)] relative z-10">

        {/* HERO */}
        <div className={`col-span-2 lg:col-span-2 row-span-2 flex flex-col justify-center relative group overflow-hidden ${cardStyle}`}>
          <div className="relative z-10 flex-1 flex flex-col justify-center">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-2 leading-none text-gray-900 drop-shadow-sm">
              {data.name}
            </h1>
            <h2 className="text-lg md:text-2xl font-bold mb-4 md:mb-6 text-violet-600 bg-white/50 w-fit px-3 py-1 md:px-4 md:py-1.5 rounded-full border border-violet-100 shadow-sm backdrop-blur-md">
              {data.role}
            </h2>
            <p className="text-gray-500 font-medium leading-relaxed max-w-md text-sm md:text-lg">
              {data.bio}
            </p>
          </div>
        </div>

        {/* SKILLS */}
        {data.skills && data.skills.length > 0 && (
          <div className={`col-span-2 lg:col-span-1 row-span-1 md:row-span-2 bg-gradient-to-br from-violet-600/90 to-indigo-700/90 backdrop-blur-2xl rounded-[2rem] p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-white/20 text-white flex flex-col`}>
            <h3 className="text-lg md:text-xl font-black mb-4 md:mb-6 flex items-center gap-2 tracking-tight">
              <Zap className="w-4 h-4 md:w-5 md:h-5 fill-current text-yellow-300" /> Stack
            </h3>
            <div className={`flex flex-wrap gap-2 overflow-y-auto ${hideScrollbar}`}>
              {data.skills.map((skill: string | { name: string; level?: number }, idx: number) => {
                const skillName = typeof skill === "string" ? skill : skill.name;
                return (
                  <span key={idx} className="bg-white/10 lg:hover:bg-white/20 transition-colors backdrop-blur-md px-2.5 py-1 md:px-3 md:py-1.5 rounded-xl text-xs md:text-sm font-semibold border border-white/10 shadow-inner">
                    {skillName}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {/* SOCIALS & CONTACT (1x1 on mobile, side by side with Education) */}
        <div className="col-span-1 lg:col-span-1 row-span-1 bg-[#0A0A0A]/90 backdrop-blur-2xl rounded-[2rem] p-5 shadow-[0_8px_30px_rgb(0,0,0,0.1)] border border-white/10 flex flex-col items-center justify-center gap-4 lg:hover:shadow-xl transition-shadow relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
          <div className="flex gap-3 md:gap-4 relative z-10">
            {data.socials?.github && (
              <a href={data.socials.github} target="_blank" rel="noreferrer" className="w-10 h-10 md:w-12 md:h-12 bg-white/10 lg:hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors border border-white/5">
                <Github className="w-4 h-4 md:w-5 md:h-5" />
              </a>
            )}
            {data.socials?.linkedin && (
              <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="w-10 h-10 md:w-12 md:h-12 bg-blue-500/20 lg:hover:bg-blue-500/40 rounded-full flex items-center justify-center text-blue-400 transition-colors border border-blue-500/10">
                <Linkedin className="w-4 h-4 md:w-5 md:h-5" />
              </a>
            )}
            {data.socials?.leetcode && (
              <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="w-10 h-10 md:w-12 md:h-12 bg-yellow-500/20 lg:hover:bg-yellow-500/40 rounded-full flex items-center justify-center text-yellow-400 transition-colors border border-yellow-500/10">
                <LeetCodeIcon className="w-4 h-4 md:w-5 md:h-5" />
              </a>
            )}
          </div>
          {data.email && (
            <a href={`mailto:${data.email}`} className="px-4 py-2.5 md:px-6 md:py-3 bg-white text-black text-xs md:text-sm font-bold rounded-full w-full text-center lg:hover:scale-[1.02] lg:hover:bg-gray-200 transition-all relative z-10 shadow-md">
              Contact
            </a>
          )}
        </div>

        {/* EDUCATION (1x1 on mobile) */}
        {data.education && data.education.length > 0 && (
          <div className={`col-span-1 lg:col-span-1 row-span-1 bg-violet-50/60 backdrop-blur-2xl rounded-[2rem] p-5 md:p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/60 flex flex-col`}>
            <h3 className="text-sm md:text-base font-black mb-3 md:mb-4 flex items-center gap-1.5 md:gap-2 text-violet-900 tracking-tight">
              <GraduationCap className="w-3 h-3 md:w-4 md:h-4 text-violet-600" /> Edu
            </h3>
            <div className="space-y-3">
              {data.education.map((edu, index: number) => (
                <div key={index} className="flex flex-col">
                  <h4 className="font-bold text-gray-900 leading-tight text-xs md:text-sm mb-0.5">{edu.school}</h4>
                  <p className="text-[10px] md:text-xs text-gray-600 font-medium mb-1.5">{edu.degree}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EXPERIENCE */}
        {data.experience && data.experience.length > 0 && (
          <div className={`col-span-2 lg:col-span-2 row-span-1 md:row-span-2 ${cardStyle}`}>
            <h3 className="text-lg md:text-xl font-black mb-4 md:mb-6 flex items-center gap-2 text-gray-900 tracking-tight">
              <Building2 className="w-4 h-4 md:w-5 md:h-5 text-violet-600" /> Experience
            </h3>
            <div className="space-y-5 md:space-y-6">
              {data.experience.map((job, index: number) => (
                <div key={index} className="relative pl-4 md:pl-5 border-l-2 border-violet-100 pb-2">
                  <div className="absolute w-2.5 h-2.5 md:w-3 md:h-3 bg-violet-500 rounded-full -left-[6px] md:-left-[7px] top-1 md:top-1.5 shadow-[0_0_8px_rgba(139,92,246,0.5)] border-2 border-white"></div>
                  <h4 className="font-bold text-gray-900 text-base md:text-lg leading-tight">{job.role}</h4>
                  <div className="flex flex-wrap items-center gap-1.5 md:gap-2 text-xs md:text-sm text-violet-600 font-semibold mb-2 mt-1">
                    <span>{job.company}</span>
                    <span className="text-gray-300 hidden md:inline">•</span>
                    <span className="text-gray-500 font-medium bg-white/60 shadow-sm px-1.5 py-0.5 rounded-md border border-gray-100">{job.duration}</span>
                  </div>
                  <p className="text-xs md:text-sm text-gray-600 leading-relaxed pr-2">{job.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROJECTS */}
        {data.projects && data.projects.length > 0 && data.projects.map((project, index: number) => {
          const isLastOdd = data.projects.length % 2 !== 0 && index === data.projects.length - 1;
          return (
            <div
              key={index}
              className={`${isLastOdd ? 'col-span-2 lg:col-span-4' : 'col-span-2'} flex flex-col justify-between group ${cardStyle} lg:hover:border-violet-300/50`}
            >
              <div>
                <div className="flex justify-between items-start mb-2 md:mb-3">
                  <h4 className="font-bold text-lg md:text-xl text-gray-900 leading-tight pr-3 md:pr-4 tracking-tight lg:group-hover:text-violet-700 transition-colors">{project.title}</h4>
                  <div className="flex gap-1.5 md:gap-2 shrink-0 bg-gray-50/50 backdrop-blur-md p-1 rounded-xl border border-gray-100">
                    {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="w-7 h-7 md:w-8 md:h-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-white hover:text-black hover:shadow-sm transition-all"><Github className="w-3 h-3 md:w-4 md:h-4" /></a>}
                    {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="w-7 h-7 md:w-8 md:h-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-white hover:text-violet-600 hover:shadow-sm transition-all"><ExternalLink className="w-3 h-3 md:w-4 md:h-4" /></a>}
                  </div>
                </div>
                <p className="text-xs md:text-sm text-gray-500 mb-3 md:mb-4 line-clamp-2 leading-relaxed">{project.desc}</p>
              </div>
              <div className="flex flex-wrap gap-1.5 md:gap-2 mt-auto">
                {project.tech?.map((t: string, i: number) => (
                  <span key={i} className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest bg-white/60 text-gray-600 px-2.5 py-1 md:px-3 md:py-1.5 rounded-lg border border-gray-200/50 shadow-sm">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          );
        })}

      </div>
    </div>
  );
}
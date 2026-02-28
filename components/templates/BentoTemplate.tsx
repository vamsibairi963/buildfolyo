import { Github, Linkedin, ExternalLink, Briefcase, Zap, GraduationCap, Building2 } from "lucide-react";

export default function BentoTemplate({ data }: { data: any }) {
  if (!data) return null;

  const hideScrollbar = "[&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]";
  
  // Premium Card Styling (Glassmorphism that lets the background bleed through)
  const cardStyle = "bg-white/80 backdrop-blur-2xl rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/60 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300";

  return (
    <div className="min-h-screen bg-[#FCFCFC] text-gray-900 font-sans p-4 md:p-8 lg:p-12 selection:bg-violet-200 relative overflow-hidden">
      
      {/* 🌟 PREMIUM AMBIENT BACKGROUND 🌟 */}
      {/* Moving blurred color orbs */}
      <div className="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-violet-200/60 rounded-full blur-[120px] mix-blend-multiply pointer-events-none"></div>
      <div className="fixed top-[20%] right-[-10%] w-[40vw] h-[40vw] bg-fuchsia-200/50 rounded-full blur-[120px] mix-blend-multiply pointer-events-none"></div>
      <div className="fixed bottom-[-20%] left-[20%] w-[60vw] h-[60vw] bg-blue-200/50 rounded-full blur-[120px] mix-blend-multiply pointer-events-none"></div>
      {/* High-end subtle dot pattern */}
      <div className="fixed inset-0 opacity-[0.4] pointer-events-none" style={{ backgroundImage: "radial-gradient(#d1d5db 1px, transparent 1px)", backgroundSize: "24px 24px" }}></div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[220px] relative z-10">
        
        {/* HERO */}
        <div className={`col-span-1 md:col-span-2 lg:col-span-2 row-span-2 flex flex-col justify-center relative group overflow-hidden ${cardStyle}`}>
          <div className="relative z-10 flex-1 flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-2 leading-none text-gray-900 drop-shadow-sm">
              {data.name}
            </h1>
            <h2 className="text-xl md:text-2xl font-bold mb-6 text-violet-600 bg-white/50 w-fit px-4 py-1.5 rounded-full border border-violet-100 shadow-sm backdrop-blur-md">
              {data.role}
            </h2>
            <p className="text-gray-500 font-medium leading-relaxed max-w-md text-base md:text-lg">
              {data.bio}
            </p>
          </div>
        </div>

        {/* SKILLS */}
        {data.skills && data.skills.length > 0 && (
          <div className={`col-span-1 lg:col-span-1 row-span-2 bg-gradient-to-br from-violet-600/90 to-indigo-700/90 backdrop-blur-2xl rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-white/20 text-white flex flex-col overflow-hidden`}>
            <h3 className="text-xl font-black mb-6 flex items-center gap-2 tracking-tight">
              <Zap className="w-5 h-5 fill-current text-yellow-300" /> Stack
            </h3>
            <div className={`flex flex-wrap gap-2 overflow-y-auto ${hideScrollbar}`}>
              {data.skills.map((skill: any, idx: number) => {
                const skillName = typeof skill === "string" ? skill : skill.name;
                return (
                  <span key={idx} className="bg-white/10 hover:bg-white/20 transition-colors backdrop-blur-md px-3 py-1.5 rounded-xl text-sm font-semibold border border-white/10 shadow-inner">
                    {skillName}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {/* SOCIALS & CONTACT */}
        <div className="col-span-1 lg:col-span-1 row-span-1 bg-[#0A0A0A]/90 backdrop-blur-2xl rounded-[2rem] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.1)] border border-white/10 flex flex-col items-center justify-center gap-4 hover:shadow-xl transition-shadow relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
          <div className="flex gap-4 relative z-10">
            {data.socials?.github && (
              <a href={data.socials.github} target="_blank" rel="noreferrer" className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors border border-white/5">
                <Github className="w-5 h-5" />
              </a>
            )}
            {data.socials?.linkedin && (
              <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="w-12 h-12 bg-blue-500/20 hover:bg-blue-500/40 rounded-full flex items-center justify-center text-blue-400 transition-colors border border-blue-500/10">
                <Linkedin className="w-5 h-5" />
              </a>
            )}
          </div>
          {data.email && (
            <a href={`mailto:${data.email}`} className="px-6 py-3 bg-white text-black text-sm font-bold rounded-full w-full text-center hover:scale-[1.02] hover:bg-gray-200 transition-all relative z-10 shadow-md">
              Contact Me
            </a>
          )}
        </div>

        {/* EDUCATION */}
        {data.education && data.education.length > 0 && (
          <div className={`col-span-1 lg:col-span-1 row-span-1 bg-violet-50/60 backdrop-blur-2xl rounded-[2rem] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/60 flex flex-col overflow-y-auto ${hideScrollbar}`}>
            <h3 className="text-base font-black mb-4 flex items-center gap-2 text-violet-900 tracking-tight">
              <GraduationCap className="w-4 h-4 text-violet-600" /> Education
            </h3>
            <div className="space-y-4">
              {data.education.map((edu: any, index: number) => (
                <div key={index} className="flex flex-col">
                  <h4 className="font-bold text-gray-900 leading-tight text-sm mb-1">{edu.school}</h4>
                  <p className="text-xs text-gray-600 font-medium mb-2">{edu.degree}</p>
                  <span className="inline-block px-2 py-1 bg-white/80 backdrop-blur-sm text-violet-700 text-[10px] font-bold rounded-md self-start border border-violet-100 shadow-sm">
                    {edu.duration}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EXPERIENCE */}
        {data.experience && data.experience.length > 0 && (
          <div className={`col-span-1 md:col-span-2 lg:col-span-2 row-span-2 overflow-y-auto ${hideScrollbar} ${cardStyle}`}>
            <h3 className="text-xl font-black mb-6 flex items-center gap-2 text-gray-900 tracking-tight">
              <Building2 className="w-5 h-5 text-violet-600" /> Experience
            </h3>
            <div className="space-y-6">
              {data.experience.map((job: any, index: number) => (
                <div key={index} className="relative pl-5 border-l-2 border-violet-100 pb-2">
                  <div className="absolute w-3 h-3 bg-violet-500 rounded-full -left-[7px] top-1.5 shadow-[0_0_8px_rgba(139,92,246,0.5)] border-2 border-white"></div>
                  <h4 className="font-bold text-gray-900 text-lg leading-tight">{job.role}</h4>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-violet-600 font-semibold mb-2 mt-1">
                    <span>{job.company}</span>
                    <span className="text-gray-300">•</span>
                    <span className="text-gray-500 font-medium bg-white/60 shadow-sm px-2 py-0.5 rounded-md border border-gray-100">{job.duration}</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed pr-2">{job.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROJECTS */}
        {data.projects && data.projects.length > 0 && data.projects.map((project: any, index: number) => {
          const isLastOdd = data.projects.length % 2 !== 0 && index === data.projects.length - 1;
          return (
            <div 
              key={index} 
              className={`${isLastOdd ? 'col-span-1 md:col-span-2 lg:col-span-4' : 'col-span-1 md:col-span-2 lg:col-span-2'} row-span-1 flex flex-col justify-between group ${cardStyle} hover:border-violet-300/50`}
            >
              <div>
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-bold text-xl text-gray-900 leading-tight pr-4 tracking-tight group-hover:text-violet-700 transition-colors">{project.title}</h4>
                  <div className="flex gap-2 shrink-0 bg-gray-50/50 backdrop-blur-md p-1 rounded-xl border border-gray-100">
                    {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-white hover:text-black hover:shadow-sm transition-all"><Github className="w-4 h-4" /></a>}
                    {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-white hover:text-violet-600 hover:shadow-sm transition-all"><ExternalLink className="w-4 h-4" /></a>}
                  </div>
                </div>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2 leading-relaxed">{project.desc}</p>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech?.map((t: string, i: number) => (
                  <span key={i} className="text-[10px] font-bold uppercase tracking-widest bg-white/60 text-gray-600 px-3 py-1.5 rounded-lg border border-gray-200/50 shadow-sm">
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
"use client";

import { useEffect, useState } from "react";
import { motion, Variants, useScroll, useTransform } from "framer-motion";
import { Github, Linkedin, Twitter, Mail, ArrowUpRight, ExternalLink, Globe, Briefcase, GraduationCap, Code } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function AeroGlassTemplate({ data }: { data: any }) {
  const [mounted, setMounted] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    setMounted(true);
  }, []);

  const navScale = useTransform(scrollY, [0, 100], [1, 0.95]);
  const navBlur = useTransform(scrollY, [0, 100], ["blur(10px)", "blur(20px)"]);

  if (!data || !mounted) return null;

  const hasSkills = data.skills && data.skills.length > 0;
  const hasExperience = data.experience && data.experience.length > 0;
  const hasEducation = data.education && data.education.length > 0;
  const hasProjects = data.projects && data.projects.length > 0;

  // Staggers and fade animations
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  // A ultra-premium metallic gradient for the text
  const textGradient = "bg-gradient-to-br from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent";

  // Reusable Glass Class
  const glassCard = "relative bg-white/[0.02] border border-white/[0.05] shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-2xl rounded-[2rem] overflow-hidden";
  const hoverGlass = "hover:bg-white/[0.04] hover:border-white/[0.08] hover:shadow-[0_8px_40px_rgba(139,92,246,0.1)] transition-all duration-500";

  return (
    <div className="min-h-screen bg-[#020202] text-zinc-300 font-sans selection:bg-indigo-500/30 selection:text-white relative overflow-x-hidden">

      {/* 🔮 ULTRA PREMIUM BACKGROUND 🔮 */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        <motion.div 
           animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0], opacity: [0.1, 0.2, 0.1] }}
           transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
           className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full bg-violet-600/30 blur-[120px] mix-blend-screen"
        />
        <motion.div 
           animate={{ scale: [1, 1.3, 1], rotate: [0, -90, 0], opacity: [0.1, 0.15, 0.1] }}
           transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
           className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] rounded-full bg-indigo-500/30 blur-[100px] mix-blend-screen" 
        />
        <motion.div 
           animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.1, 0.05] }}
           transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
           className="absolute top-[40%] left-[20%] w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] rounded-full bg-fuchsia-600/20 blur-[100px] mix-blend-screen" 
        />
      </div>

      {/* 🔮 DYNAMIC ISLAND NAVBAR 🔮 */}
      <motion.nav 
        style={{ scale: navScale, backdropFilter: navBlur }}
        initial={{ y: -100, x: "-50%", opacity: 0 }}
        animate={{ y: 0, x: "-50%", opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.1 }}
        className="fixed top-6 left-1/2 z-50 px-6 py-3.5 bg-white/[0.03] border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.05)] rounded-full flex items-center gap-6 will-change-transform"
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-fuchsia-500 flex items-center justify-center text-white font-black text-sm shadow-[0_0_15px_rgba(139,92,246,0.6)] ring-2 ring-white/10">
          {data?.name ? data.name.charAt(0).toUpperCase() : "A"}
        </div>
        
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400">
          <a href="#about" className="hover:text-white transition-colors">About</a>
          {hasSkills && <a href="#stack" className="hover:text-white transition-colors">Stack</a>}
          {hasExperience && <a href="#experience" className="hover:text-white transition-colors">Experience</a>}
          {hasProjects && <a href="#work" className="hover:text-white transition-colors">Work</a>}
        </div>

        <div className="flex items-center gap-4 pl-4 border-l border-white/10">
          {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors"><Github className="w-4 h-4" /></a>}
          {data?.socials?.linkedin && <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors"><Linkedin className="w-4 h-4" /></a>}
          {data?.socials?.resume && (
             <a href={data.socials.resume} target="_blank" rel="noreferrer" className="hidden md:flex items-center gap-2 px-4 py-1.5 bg-white text-black font-semibold rounded-full text-xs hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all">
               Resume
             </a>
          )}
        </div>
      </motion.nav>

      <main className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-48 pb-24 flex flex-col items-center">

        {/* 🔮 HERO SECTION 🔮 */}
        <motion.header id="about" initial="hidden" animate="visible" variants={fadeUp} className="w-full flex flex-col items-center text-center space-y-8 mb-32">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]"
          >
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse shadow-[0_0_10px_rgba(129,140,248,0.8)]" />
            <span className="text-xs font-semibold text-zinc-300 tracking-widest uppercase">System Online</span>
          </motion.div>

          <h1 className={`text-6xl md:text-8xl lg:text-[7rem] font-black tracking-tight leading-[1] ${textGradient} pb-4`}>
            {data?.name || "Designer"} <br />
            <span className="opacity-60">{data?.role || "Visionary"}</span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-400 max-w-2xl font-light leading-relaxed">
            {data?.bio || "Building next-generation digital experiences through thoughtful design and rigorous engineering."}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-8">
             {data?.email && (
               <a href={`mailto:${data.email}`} className="group relative px-8 py-4 bg-white text-black font-bold tracking-wide rounded-full hover:scale-105 transition-all duration-300 flex items-center gap-3 shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_50px_rgba(255,255,255,0.4)]">
                 <Mail className="w-5 h-5 relative z-10" /> <span className="relative z-10">Get in Touch</span>
               </a>
             )}
             
             {/* Small social icons on mobile hero */}
             <div className="flex md:hidden items-center gap-3">
                {data?.socials?.twitter && <SocialGlass href={data.socials.twitter} icon={<Twitter className="w-4 h-4" />} />}
                {data?.socials?.leetcode && <SocialGlass href={data.socials.leetcode} icon={<LeetCodeIcon className="w-4 h-4" />} />}
             </div>
          </div>
        </motion.header>

        {/* 🔮 TECH STACK (NEO-BENTO GLOW) 🔮 */}
        {hasSkills && (
          <motion.section id="stack" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="w-full mb-32 flex flex-col items-center">
            <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-[0.3em] mb-12 flex items-center gap-4">
               <span className="w-16 h-px bg-gradient-to-r from-transparent to-white/20"></span>
               Technical Arsenal
               <span className="w-16 h-px bg-gradient-to-l from-transparent to-white/20"></span>
            </h3>
            <div className="flex flex-wrap justify-center gap-3 max-w-4xl">
              {data.skills.map((skill: string, i: number) => (
                <div key={i} className="px-5 py-2.5 bg-white/[0.02] border border-white/[0.08] rounded-xl backdrop-blur-md text-zinc-300 font-medium text-sm shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] hover:-translate-y-1 hover:bg-white/[0.06] hover:text-white transition-all duration-300 cursor-default flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-indigo-500/80"></div>
                  {skill}
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* 🔮 EXPERIENCE & EDUCATION (GLASS CARDS) 🔮 */}
        {(hasExperience || hasEducation) && (
          <motion.section id="experience" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="w-full max-w-5xl mb-32">
            <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-[0.3em] mb-12 text-center flex items-center justify-center gap-4">
               <span className="w-16 h-px bg-gradient-to-r from-transparent to-white/20"></span>
               Timeline
               <span className="w-16 h-px bg-gradient-to-l from-transparent to-white/20"></span>
            </h3>

            <div className={`grid grid-cols-1 gap-6 ${hasExperience && hasEducation ? 'lg:grid-cols-2' : 'max-w-3xl mx-auto'}`}>
              
              {hasExperience && (
                <div className={`p-8 ${glassCard}`}>
                   <div className="flex items-center gap-3 mb-8">
                     <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center shadow-inner">
                       <Briefcase className="w-4 h-4 text-indigo-400" />
                     </div>
                     <h4 className="text-lg font-bold text-white">Experience</h4>
                   </div>
                   <div className="space-y-8 relative">
                      <div className="absolute left-[3px] top-6 bottom-4 w-px bg-white/10"></div>
                      {data.experience.map((job: any, i: number) => (
                        <div key={i} className="relative pl-6 group">
                          <div className="absolute left-[-2px] top-2 w-[7px] h-[7px] bg-indigo-500 rounded-full group-hover:shadow-[0_0_10px_rgba(99,102,241,0.8)] transition-all"></div>
                          <h5 className="text-base font-bold text-white mb-0.5">{job.role}</h5>
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <span className="text-sm font-medium text-indigo-300">{job.company}</span>
                            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 bg-white/5 px-2 py-0.5 rounded-md border border-white/5">{job.duration}</span>
                          </div>
                          <p className="text-sm text-zinc-400 leading-relaxed font-light">{job.description}</p>
                        </div>
                      ))}
                   </div>
                </div>
              )}

              {hasEducation && (
                <div className={`p-8 ${glassCard}`}>
                   <div className="flex items-center gap-3 mb-8">
                     <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center shadow-inner">
                       <GraduationCap className="w-4 h-4 text-fuchsia-400" />
                     </div>
                     <h4 className="text-lg font-bold text-white">Education</h4>
                   </div>
                   <div className="space-y-8 relative">
                      <div className="absolute left-[3px] top-6 bottom-4 w-px bg-white/10"></div>
                      {data.education.map((edu: any, i: number) => (
                        <div key={i} className="relative pl-6 group">
                          <div className="absolute left-[-2px] top-2 w-[7px] h-[7px] bg-fuchsia-500 rounded-full group-hover:shadow-[0_0_10px_rgba(217,70,239,0.8)] transition-all"></div>
                          <h5 className="text-base font-bold text-white mb-0.5">{edu.school}</h5>
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-sm font-medium text-fuchsia-300">{edu.degree}</span>
                          </div>
                          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 bg-white/5 px-2 py-0.5 rounded-md border border-white/5 inline-block mb-3">{edu.duration}</span>
                          {edu.description && <p className="text-sm text-zinc-400 leading-relaxed font-light">{edu.description}</p>}
                        </div>
                      ))}
                   </div>
                </div>
              )}

            </div>
          </motion.section>
        )}

        {/* 🔮 PROJECTS (ULTRA PREMIUM BENTO) 🔮 */}
        {hasProjects && (
          <motion.section id="work" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="w-full mb-20 max-w-5xl">
            <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-[0.3em] mb-12 text-center flex items-center justify-center gap-4">
               <span className="w-16 h-px bg-gradient-to-r from-transparent to-white/20"></span>
               Curated Work
               <span className="w-16 h-px bg-gradient-to-l from-transparent to-white/20"></span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.projects.map((project: any, i: number) => (
                <div key={i} className={`group p-8 md:p-10 flex flex-col min-h-[380px] ${glassCard} ${hoverGlass}`}>
                  
                  {/* Subtle hover gradient inside card */}
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-fuchsia-500/0 to-indigo-500/0 group-hover:from-indigo-500/10 group-hover:via-fuchsia-500/10 group-hover:to-indigo-500/10 transition-colors duration-700 pointer-events-none" />

                  <div className="relative z-10 flex-1">
                     <div className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center mb-8 shadow-inner group-hover:scale-110 transition-transform duration-500">
                        <Code className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
                     </div>
                     <h4 className="text-2xl font-bold text-white mb-3 tracking-tight">{project.title}</h4>
                     <p className="text-zinc-400 text-sm leading-relaxed mb-8 font-light">{project.desc}</p>

                     <div className="flex flex-wrap gap-2">
                       {project.tech?.map((t: string, j: number) => (
                         <span key={j} className="text-[10px] font-bold uppercase tracking-widest text-zinc-300 bg-white/[0.04] px-3 py-1.5 rounded-lg border border-white/5">
                           {t}
                         </span>
                       ))}
                     </div>
                  </div>

                  <div className="flex items-center gap-4 relative z-10 mt-10 pt-6 border-t border-white/10">
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-semibold text-white hover:text-indigo-300 transition-colors">
                        Inspect <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-white transition-colors ml-auto">
                        <Github className="w-4 h-4" /> Source
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        )}

      </main>

      {/* 🔮 FOOTER 🔮 */}
      <footer className="relative z-10 w-full border-t border-white/[0.05] bg-black/50 backdrop-blur-3xl py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-fuchsia-500 flex items-center justify-center text-white font-black text-sm shadow-[0_0_15px_rgba(139,92,246,0.5)]">
               {data?.name ? data.name.charAt(0).toUpperCase() : "A"}
             </div>
             <p className="text-zinc-500 text-sm font-medium">© {new Date().getFullYear()} {data?.name || "Developer"}.</p>
          </div>
          <div className="flex items-center gap-6">
             {data?.socials?.twitter && <a href={data.socials.twitter} className="text-zinc-500 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>}
             {data?.socials?.linkedin && <a href={data.socials.linkedin} className="text-zinc-500 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>}
             {data?.socials?.github && <a href={data.socials.github} className="text-zinc-500 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>}
          </div>
        </div>
      </footer>

    </div>
  );
}

const SocialGlass = ({ href, icon }: { href: string, icon: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer" className="flex items-center justify-center w-12 h-12 rounded-full bg-white/[0.03] border border-white/[0.08] shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] text-zinc-400 hover:text-white hover:bg-white/[0.08] hover:scale-105 transition-all duration-300">
    {icon}
  </a>
);
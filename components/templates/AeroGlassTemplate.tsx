"use client";

import { useEffect, useState } from "react";
import { motion, Variants } from "framer-motion";
import { Github, Linkedin, Twitter, Mail, ArrowUpRight, FileText, Globe, Briefcase, GraduationCap } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function AeroGlassTemplate({ data }: any) {
  // 1. Hydration Error Prevention
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!data || !mounted) return null;

  // 2. Strict Existence Checks for Constraints
  const hasSkills = data.skills && data.skills.length > 0;
  const hasExperience = data.experience && data.experience.length > 0;
  const hasEducation = data.education && data.education.length > 0;
  const hasProjects = data.projects && data.projects.length > 0;

  const stagger: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="min-h-screen bg-[#020202] text-white font-sans overflow-hidden relative selection:bg-cyan-500/30">

      {/* 🌟 OPTIMIZED MACRO BACKGROUND EFFECTS 🌟 */}
      <div className="hidden md:block fixed top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-cyan-600/20 rounded-full blur-[150px] pointer-events-none mix-blend-screen z-0" />
      <div className="hidden md:block fixed bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-teal-600/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen z-0" />
      <div className="hidden md:block fixed bottom-[20%] right-[-10%] w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none mix-blend-screen z-0" />

      <div className="md:hidden fixed top-[10%] left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-cyan-600/20 rounded-full blur-[80px] pointer-events-none z-0" />
      <div className="md:hidden fixed bottom-[10%] right-[-20%] w-[250px] h-[250px] bg-indigo-600/20 rounded-full blur-[80px] pointer-events-none z-0" />

      <div className="fixed inset-0 opacity-[0.03] pointer-events-none z-0" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "4rem 4rem" }}></div>
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay z-0" />

      {/* --- FLOATING GLASS CAPSULE NAV --- */}
      <motion.nav
        initial={{ y: -100, x: "-50%", opacity: 0 }}
        animate={{ y: 0, x: "-50%", opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        className="fixed top-6 left-1/2 z-50 px-6 py-3 bg-[#0A0A0A]/80 md:bg-[#0A0A0A]/40 border border-white/10 backdrop-blur-xl md:backdrop-blur-3xl rounded-full flex items-center gap-6 shadow-[0_0_40px_rgba(34,211,238,0.15)] will-change-transform"
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center text-black font-black text-sm shadow-[0_0_15px_rgba(34,211,238,0.4)]">
          {data?.name ? data.name.charAt(0).toUpperCase() : "D"}
        </div>

        {/* Conditionally rendering nav links based on data existence */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-400">
          <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
          {hasSkills && <a href="#stack" className="hover:text-cyan-400 transition-colors">Stack</a>}
          {(hasExperience || hasEducation) && <a href="#experience" className="hover:text-cyan-400 transition-colors">Experience</a>}
          {hasProjects && <a href="#work" className="hover:text-cyan-400 transition-colors">Work</a>}
        </div>

        <div className="flex items-center gap-3 pl-4 border-l border-white/10">
          {data?.email && (
            <a href={`mailto:${data.email}`} className="text-gray-400 hover:text-cyan-400 transition-colors"><Mail className="w-4 h-4" /></a>
          )}
          {data?.socials?.resume && (
            <a href={data.socials.resume} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-1.5 bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold rounded-full hover:bg-cyan-500/20 transition-colors">
              <FileText className="w-3 h-3" /> Resume
            </a>
          )}
        </div>
      </motion.nav>

      {/* --- MAIN WIDESCREEN CONTENT --- */}
      <main className="w-full max-w-6xl mx-auto px-6 pt-40 pb-24 relative z-10 flex flex-col items-center">

        <motion.div variants={stagger} initial="hidden" animate="visible" className="w-full space-y-32 flex flex-col items-center will-change-transform will-change-opacity">

          {/* 🌟 CINEMATIC HERO SECTION 🌟 */}
          <motion.header id="about" variants={fadeUp} className="w-full flex flex-col items-center text-center space-y-8 will-change-transform will-change-opacity">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl shadow-inner">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
              <span className="text-xs font-semibold text-gray-300 tracking-widest uppercase">Available for New Opportunities</span>
            </div>

            <h1 className="text-6xl md:text-8xl lg:text-[7rem] font-black tracking-tighter leading-[1.05]">
              {data?.name || "Developer"} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-cyan-300 via-teal-400 to-indigo-500 drop-shadow-[0_0_30px_rgba(34,211,238,0.3)]">
                {data?.role || "Software Engineer"}
              </span>
            </h1>

            <p className="text-xl text-gray-400 max-w-2xl font-medium leading-relaxed">
              {data?.bio || "Architecting digital products, brands, and experiences with a focus on performance and high-end engineering."}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-8">
              {data?.email && (
                <a href={`mailto:${data.email}`} className="group relative px-8 py-4 bg-white text-black font-black tracking-wide rounded-full hover:scale-105 transition-transform flex items-center gap-3 overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.15)] will-change-transform">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                  <Mail className="w-5 h-5 relative z-10" /> <span className="relative z-10">Start a Conversation</span>
                </a>
              )}
              <div className="flex items-center gap-3 ml-2">
                {data?.socials?.github && <SocialOrb href={data.socials.github} icon={<Github className="w-5 h-5" />} />}
                {data?.socials?.linkedin && <SocialOrb href={data.socials.linkedin} icon={<Linkedin className="w-5 h-5" />} />}
                {data?.socials?.twitter && <SocialOrb href={data.socials.twitter} icon={<Twitter className="w-5 h-5" />} />}
                {data?.socials?.leetcode && <SocialOrb href={data.socials.leetcode} icon={<LeetCodeIcon className="w-5 h-5" />} />}
              </div>
            </div>
          </motion.header>

          {/* 🌟 FLOATING TECH STACK 🌟 */}
          {hasSkills && (
            <motion.section id="stack" variants={fadeUp} className="w-full flex flex-col items-center space-y-10 will-change-transform will-change-opacity">
              <h3 className="text-sm font-black text-gray-500 uppercase tracking-[0.4em] flex items-center gap-4">
                <span className="w-12 h-px bg-white/10"></span>
                <span>Tech Stack</span> 
                <span className="w-12 h-px bg-white/10"></span>
              </h3>

              <div className="flex flex-wrap justify-center gap-4 max-w-4xl">
                {data.skills.map((skill: string, i: number) => (
                  <div key={i} className="px-6 py-3 bg-[#0A0A0A]/80 md:bg-[#0A0A0A]/60 border border-white/10 rounded-2xl backdrop-blur-lg md:backdrop-blur-xl text-white font-bold text-sm hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-[0_10px_30px_rgba(34,211,238,0.15)] transition-all cursor-default flex items-center gap-2 will-change-transform">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500/50"></span>
                    {skill}
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {/* 🌟 CAREER & EDUCATION (Aero Glass Style) 🌟 */}
          {(hasExperience || hasEducation) && (
            <motion.section id="experience" variants={fadeUp} className="w-full space-y-12 max-w-5xl mx-auto will-change-transform will-change-opacity">
              <h3 className="text-sm font-black text-gray-500 uppercase tracking-[0.4em] text-center flex items-center justify-center gap-4">
                <span className="w-12 h-px bg-white/10"></span>
                Career & Education
                <span className="w-12 h-px bg-white/10"></span>
              </h3>

              {/* Dynamic grid: 2 columns if both exist, otherwise centered max-w */}
              <div className={`grid grid-cols-1 gap-8 ${hasExperience && hasEducation ? 'lg:grid-cols-2' : 'max-w-2xl mx-auto'}`}>

                {hasExperience && (
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 mb-8">
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                        <Briefcase className="w-5 h-5 text-cyan-400" />
                      </div>
                      <h4 className="text-xl font-bold text-white">Experience</h4>
                    </div>
                    {data.experience.map((job: any, i: number) => (
                      <div key={i} className="relative p-6 bg-[#050505]/80 md:bg-[#050505]/40 border border-white/10 rounded-3xl backdrop-blur-lg md:backdrop-blur-xl hover:bg-white/5 transition-colors group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-[40px] group-hover:bg-cyan-500/10 transition-colors" />
                        <h5 className="text-lg font-bold text-white mb-1">{job.role}</h5>
                        <div className="flex justify-between items-center mb-4">
                          <span className="text-sm font-medium text-cyan-400">{job.company}</span>
                          <span className="text-xs font-bold uppercase tracking-widest text-gray-500">{job.duration}</span>
                        </div>
                        <p className="text-sm text-gray-400 leading-relaxed relative z-10">{job.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                {hasEducation && (
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 mb-8">
                      <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
                        <GraduationCap className="w-5 h-5 text-teal-400" />
                      </div>
                      <h4 className="text-xl font-bold text-white">Education</h4>
                    </div>
                    {data.education.map((edu: any, i: number) => (
                      <div key={i} className="relative p-6 bg-[#050505]/80 md:bg-[#050505]/40 border border-white/10 rounded-3xl backdrop-blur-lg md:backdrop-blur-xl hover:bg-white/5 transition-colors group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full blur-[40px] group-hover:bg-teal-500/10 transition-colors" />
                        <h5 className="text-lg font-bold text-white mb-1">{edu.school}</h5>
                        <p className="text-sm font-medium text-teal-400 mb-4">{edu.degree}</p>
                        <span className="text-xs font-bold uppercase tracking-widest text-gray-500 bg-white/5 px-3 py-1 rounded-full">{edu.duration}</span>
                      </div>
                    ))}
                  </div>
                )}

              </div>
            </motion.section>
          )}

          {/* 🌟 HEAVY GLASS PROJECT CARDS 🌟 */}
          {hasProjects && (
            <motion.section id="work" variants={fadeUp} className="w-full space-y-12 will-change-transform will-change-opacity">
              <h3 className="text-sm font-black text-gray-500 uppercase tracking-[0.4em] text-center flex items-center justify-center gap-4">
                <span className="w-12 h-px bg-white/10"></span>
                Selected Work
                <span className="w-12 h-px bg-white/10"></span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {data.projects.map((project: any, i: number) => (
                  <div key={i} className="group relative p-8 md:p-10 bg-[#050505]/80 md:bg-[#050505]/40 border border-white/10 rounded-[2.5rem] backdrop-blur-lg md:backdrop-blur-3xl hover:bg-white/5 hover:border-cyan-500/30 transition-all duration-500 overflow-hidden flex flex-col justify-between min-h-[350px]">

                    <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-[60px] group-hover:bg-cyan-500/20 transition-colors duration-700 hidden md:block" />

                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform duration-500 will-change-transform">
                        <Globe className="w-5 h-5 text-cyan-400" />
                      </div>
                      <h4 className="text-2xl md:text-3xl font-bold text-white mb-4">{project.title}</h4>
                      <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-8">{project.desc}</p>

                      <div className="flex flex-wrap gap-2 mb-8">
                        {project.tech?.map((t: string, j: number) => (
                          <span key={j} className="text-[11px] font-bold uppercase tracking-wider text-cyan-300 bg-cyan-500/10 px-3 py-1.5 rounded-lg border border-cyan-500/20 shadow-inner">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-6 relative z-10 mt-auto pt-8 border-t border-white/10">
                      {project.link && (
                        <a href={project.link} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-bold text-white hover:text-cyan-300 transition-colors">
                          Live <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-white transition-colors">
                          <Github className="w-4 h-4" /> Source
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {/* 🌟 SLEEK FOOTER 🌟 */}
          <motion.footer variants={fadeUp} className="w-full pt-16 pb-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-gray-500 will-change-transform will-change-opacity">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center text-black font-black text-[10px]">
                {data?.name ? data.name.charAt(0).toUpperCase() : "D"}
              </div>
              <p>© {new Date().getFullYear()} {data?.name || "Developer"}.</p>
            </div>
            <div className="flex items-center gap-6">
              <span className="hover:text-cyan-400 transition-colors cursor-pointer">Privacy Policy</span>
              <span className="hover:text-cyan-400 transition-colors cursor-pointer">Terms of Service</span>
            </div>
          </motion.footer>

        </motion.div>
      </main>
    </div>
  );
}

const SocialOrb = ({ href, icon }: { href: string, icon: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer" className="w-14 h-14 flex items-center justify-center rounded-full bg-[#0A0A0A]/80 border border-white/10 text-gray-400 hover:text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all duration-300 backdrop-blur-xl will-change-transform">
    {icon}
  </a>
);
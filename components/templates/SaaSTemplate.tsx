"use client";

import { useEffect, useState } from "react";
import { motion, Variants } from "framer-motion";
import { Github, Linkedin, Sparkles, ArrowRight, Mail, FileText, Briefcase, GraduationCap, MapPin, Calendar } from "lucide-react";
import RetroGrid from "@/components/magicui/retro-grid";
import DynamicNavbar from "@/components/portfolio-blocks/Navbars/DynamicNavbar";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";
import { formatUrl } from "@/lib/utils";

export default function SaaSTemplate({ data }: { data: any }) {
  const [mounted, setMounted] = useState(false);

  // Prevention of Hydration Errors
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!data || !mounted) return null;

  const resumeLink = data.socials?.resume || data.resumeUrl || "";
  const hasResumeLink = Boolean(resumeLink);

  // Existence Checks for Constraints: Completely remove sections if empty
  const hasExperience = data.experience && data.experience.length > 0;
  const hasProjects = data.projects && data.projects.length > 0;
  const hasSkills = data.skills && data.skills.length > 0;
  const hasEducation = data.education && data.education.length > 0;

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const stagger: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-gray-300 font-sans selection:bg-fuchsia-500/30 relative scroll-smooth">
      
      {/* ================= 1. THE NAVBAR (FIXED ERROR) ================= */}
      <div className="fixed top-0 left-0 right-0 z-[100] p-4 flex justify-center pointer-events-none">
        <div className="pointer-events-auto">
          <DynamicNavbar resumeLink={resumeLink} />
        </div>
      </div>

      {/* ================= 2. HERO SECTION ================= */}
      <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden w-full pt-20">
        <RetroGrid className="z-0" opacity={0.6} />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[400px] opacity-10 pointer-events-none z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-fuchsia-600 blur-[60px] md:blur-[120px]"></div>
        </div>

        <motion.div 
          variants={stagger} initial="hidden" animate="show" 
          className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center"
        >
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-semibold text-fuchsia-300 mb-8 backdrop-blur-md shadow-[0_0_20px_rgba(217,70,239,0.2)]">
            <Sparkles className="w-4 h-4 text-fuchsia-400" />
            System Online & Ready
          </motion.div>
          
          <motion.h1 variants={fadeUp} className="text-6xl md:text-8xl font-black tracking-tighter mb-6 text-white leading-[1.1]">
            Hi, I'm {data.name}.<br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400">
              {data.role}
            </span>
          </motion.h1>
          
          {data.bio && (
            <motion.p variants={fadeUp} className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
                {data.bio}
            </motion.p>
          )}

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
             {data.email && (
               <a href={`mailto:${data.email}`} className="px-8 py-4 rounded-full bg-white text-black font-extrabold hover:scale-105 transition-transform flex items-center gap-2 text-lg shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                 Get in touch <ArrowRight className="w-5 h-5" />
               </a>
             )}
             {hasResumeLink && (
               <a
                 href={resumeLink} target="_blank" rel="noreferrer"
                 className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-white/20 bg-[#121212] text-white font-extrabold text-lg transition-all hover:bg-fuchsia-500/10 hover:border-fuchsia-300"
               >
                 View Resume <FileText className="w-5 h-5" />
               </a>
             )}
          </motion.div>
        </motion.div>
      </section>

      <div className="relative z-10 max-w-5xl mx-auto px-6">

        {/* 3. EXPERIENCE SECTION */}
        {hasExperience && (
          <motion.section 
            id="experience"
            initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={stagger}
            className="mb-40 scroll-mt-28"
          >
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-12">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/10" />
              <h2 className="text-xs font-black text-gray-500 uppercase tracking-[0.4em] flex items-center gap-3 px-4 text-center">
                <Briefcase size={14} className="text-fuchsia-500" /> Career Trace
              </h2>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/10" />
            </motion.div>

            <div className="space-y-4">
              {data.experience.map((exp: any, i: number) => (
                <motion.div 
                  key={i} variants={fadeUp}
                  className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all group flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex flex-col">
                    <h3 className="text-xl font-bold text-white group-hover:text-fuchsia-400 transition-colors">{exp.role}</h3>
                    <p className="text-gray-400 font-medium">{exp.company}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-gray-500">
                    <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1 rounded-full"><Calendar size={12} /> {exp.duration}</span>
                    {exp.location && <span className="flex items-center gap-1.5"><MapPin size={12} /> {exp.location}</span>}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* 4. SKILLS SECTION */}
        {hasSkills && (
          <motion.section id="skills" initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="mb-40 text-center scroll-mt-28">
            <motion.p variants={fadeUp} className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em] mb-10">System Stack</motion.p>
            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              {data.skills.map((skill: string, idx: number) => (
                <motion.span variants={fadeUp} key={idx} className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm font-bold text-gray-400 hover:border-fuchsia-500/50 hover:bg-fuchsia-500/10 transition-all">
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.section>
        )}

        {/* 5. PROJECTS SECTION */}
        {hasProjects && (
          <section id="work" className="mb-40 scroll-mt-28">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-120px" }} variants={stagger}>
              <motion.div variants={fadeUp} className="mb-12">
                <p className="text-xs font-black text-gray-600 uppercase tracking-[0.3em] mb-3">Deployment Log</p>
                <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight">Core Modules</h2>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {data.projects.map((project: any, index: number) => (
                  <motion.article
                    key={index} variants={fadeUp} whileHover={{ y: -4 }}
                    className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0f0f10] p-8 shadow-xl hover:border-fuchsia-500/30 transition-colors"
                  >
                    <div className="relative z-10 flex h-full flex-col">
                      <div className="mb-6 flex items-center justify-between">
                        <span className="text-[10px] font-black uppercase tracking-widest text-fuchsia-500/80">Module {index + 1}</span>
                        {project.link && <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />}
                      </div>
                      <h3 className="text-3xl font-bold text-white mb-3 group-hover:text-fuchsia-300 transition-colors tracking-tight">{project.title}</h3>
                      <p className="text-gray-400 leading-relaxed mb-8 flex-1">{project.desc}</p>
                      
                      <div className="flex flex-wrap gap-2 mb-8">
                        {project.tech?.map((tech: string, i: number) => (
                          <span key={i} className="text-[10px] font-bold text-gray-500 bg-white/5 px-3 py-1 rounded-lg border border-white/5">{tech}</span>
                        ))}
                      </div>

                      <div className="flex gap-4">
                        {project.link && (
                          <a href={formatUrl(project.link)} target="_blank" rel="noreferrer" className="flex-1 py-3 bg-white text-black text-center rounded-xl font-black text-xs uppercase tracking-widest hover:bg-gray-200 transition-colors">Live View</a>
                        )}
                        {project.github && (
                          <a href={formatUrl(project.github)} target="_blank" rel="noreferrer" className="flex-1 py-3 border border-white/10 text-white text-center rounded-xl font-black text-xs uppercase tracking-widest hover:bg-white/5 transition-colors">Code</a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          </section>
        )}

        {/* 6. EDUCATION SECTION */}
        {hasEducation && (
          <motion.section 
            id="education"
            initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}
            className="mb-40 scroll-mt-28"
          >
            <motion.div variants={fadeUp} className="mb-12 text-center">
              <p className="text-xs font-black text-gray-600 uppercase tracking-[0.3em] mb-3">Academic Credits</p>
              <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">Foundational Learning</h2>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.education.map((edu: any, i: number) => (
                <motion.div 
                  key={i} variants={fadeUp}
                  className="p-8 rounded-3xl border border-white/5 bg-gradient-to-br from-white/[0.03] to-transparent hover:border-fuchsia-500/20 transition-colors"
                >
                  <GraduationCap className="text-fuchsia-500 mb-6" size={24} />
                  <h3 className="text-xl font-bold text-white mb-2">{edu.degree}</h3>
                  <p className="text-gray-400 font-medium mb-4">{edu.school}</p>
                  <div className="flex items-center gap-4 text-[11px] font-mono text-gray-500">
                    <span className="flex items-center gap-1.5"><Calendar size={12} /> {edu.duration}</span>
                    {edu.location && <span className="flex items-center gap-1.5"><MapPin size={12} /> {edu.location}</span>}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

      </div>

      {/* 7. FOOTER */}
      <footer id="contact" className="w-full border-t border-white/10 bg-[#050505] pt-20 pb-10 relative z-20 scroll-mt-28">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
            <div>
                <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tighter">Ready to deploy?</h2>
                <p className="text-gray-500 max-w-sm text-lg">Let's build something scalable.</p>
            </div>

            <div className="flex gap-4">
                {data.email && (
                    <a href={`mailto:${data.email}`} className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all text-white hover:scale-110">
                        <Mail className="w-6 h-6" />
                    </a>
                )}
                {data.socials?.github && (
                    <a href={formatUrl(data.socials.github)} target="_blank" rel="noreferrer" className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all text-white hover:scale-110">
                        <Github className="w-6 h-6" />
                    </a>
                )}
                {data.socials?.linkedin && (
                    <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noreferrer" className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all text-white hover:scale-110">
                        <Linkedin className="w-6 h-6" />
                    </a>
                )}
                {data.socials?.leetcode && (
                    <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noreferrer" className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white transition-all text-white hover:text-[#FFA116] hover:scale-110">
                        <LeetCodeIcon className="w-6 h-6 fill-current" />
                    </a>
                )}
            </div>
        </div>
        
        <div className="max-w-5xl mx-auto px-6 mt-20 pt-8 border-t border-white/10 flex justify-between items-center text-xs font-bold text-gray-600 uppercase tracking-widest">
            <p>© {new Date().getFullYear()} {data.name}. Systems Nominal.</p>
        </div>
      </footer>
    </div>
  );
}

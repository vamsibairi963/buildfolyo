"use client";

import { motion, Variants } from "framer-motion";
import { Github, Linkedin, ExternalLink, Sparkles, Code, ArrowRight, Mail, FileText } from "lucide-react";
import RetroGrid from "@/components/magicui/retro-grid";
import DynamicNavbar from "@/components/portfolio-blocks/Navbars/DynamicNavbar";

export default function SaaSTemplate({ data }: { data: any }) {
  if (!data) return null;

  const resumeLink = data.socials?.resume || data.resumeUrl || "";
  const hasResumeLink = Boolean(resumeLink);

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const stagger: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-gray-300 font-sans selection:bg-fuchsia-500/30 relative">
      
      {/* 1. THE NAVBAR */}
      <DynamicNavbar resumeLink={resumeLink} mode="sticky" />

      {/* 2. THE HERO SECTION */}
      <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden w-full pt-20">
        
        {/* Retro Grid Background */}
        <RetroGrid className="z-0" opacity={0.6} />

        {/* OPTIMIZED: Reduced blur radius and removed mix-blend-screen on mobile to save GPU */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[400px] opacity-10 pointer-events-none z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-fuchsia-600 blur-[60px] md:blur-[120px] md:mix-blend-screen"></div>
        </div>

        {/* Hero Content */}
        <motion.div 
          variants={stagger} initial="hidden" animate="show" 
          className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center will-change-transform will-change-opacity"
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
          
          <motion.p variants={fadeUp} className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            {data.bio}
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
             {data.email && (
               <a href={`mailto:${data.email}`} className="px-8 py-4 rounded-full bg-white text-black font-extrabold hover:scale-105 transition-transform flex items-center gap-2 text-lg shadow-[0_0_30px_rgba(255,255,255,0.3)] will-change-transform">
                 Get in touch <ArrowRight className="w-5 h-5" />
               </a>
             )}
             {hasResumeLink && (
               <a
                 href={resumeLink}
                 target="_blank"
                 rel="noreferrer"
                 className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-white/20 bg-[#121212] text-white font-extrabold text-lg cursor-pointer transition-[background-color,border-color,color,box-shadow] duration-150 ease-out hover:bg-fuchsia-500/10 hover:border-fuchsia-300 hover:text-fuchsia-100 hover:shadow-[0_0_0_2px_rgba(217,70,239,0.22)] focus-visible:outline-none focus-visible:border-fuchsia-300 focus-visible:shadow-[0_0_0_2px_rgba(217,70,239,0.28)]"
               >
                 View Resume <FileText className="w-5 h-5 transition-colors duration-150 group-hover:text-fuchsia-100" />
               </a>
             )}
          </motion.div>
        </motion.div>

        {/* Gradient fade out at the bottom of hero to blend into the next section */}
        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent z-10" />
      </section>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20">

        {/* 3. SKILLS SECTION */}
        {data.skills && data.skills.length > 0 && (
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="mb-40 text-center will-change-transform will-change-opacity">
            <motion.p variants={fadeUp} className="text-sm font-black text-gray-600 uppercase tracking-[0.3em] mb-10">Powered by modern infrastructure</motion.p>
            <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
              {data.skills.map((skill: string, idx: number) => (
                <motion.span variants={fadeUp} key={idx} className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-md font-semibold text-gray-300 hover:border-fuchsia-500/50 hover:bg-fuchsia-500/10 hover:text-white transition-all cursor-default shadow-lg backdrop-blur-sm">
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        )}

        {/* 4. PROJECTS SECTION */}
        {data.projects && data.projects.length > 0 && (
          <section id="work" className="mb-28 scroll-mt-28">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-120px" }} variants={stagger} className="will-change-transform will-change-opacity">
              <motion.div variants={fadeUp} className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div>
                  <p className="text-xs font-black text-gray-600 uppercase tracking-[0.3em] mb-3">Case Studies</p>
                  <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">Featured Architecture</h2>
                </div>
                <span className="inline-flex items-center self-start md:self-auto rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-gray-400">
                  {data.projects.length} Projects
                </span>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {data.projects.map((project: any, index: number) => {
                  const techStack = Array.isArray(project.tech) ? project.tech : [];
                  const hasLiveLink = typeof project.link === "string" && project.link.length > 0;
                  const hasGithubLink = typeof project.github === "string" && project.github.length > 0;

                  return (
                    <motion.article
                      key={index}
                      variants={fadeUp}
                      whileHover={{ y: -4 }}
                      transition={{ type: "spring", stiffness: 260, damping: 22 }}
                      // OPTIMIZED: Downgraded massive shadow to standard shadow on mobile
                      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0f0f10] p-7 md:p-8 shadow-lg md:shadow-[0_14px_36px_rgba(0,0,0,0.35)] will-change-transform"
                    >
                      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_right,rgba(217,70,239,0.18),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(124,58,237,0.14),transparent_40%)] will-change-opacity" />

                      <div className="relative z-10 flex h-full flex-col">
                        <div className="mb-6 flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-400">
                            <Code className="h-3.5 w-3.5 text-fuchsia-300/80" />
                            Project {String(index + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] border ${
                              hasLiveLink
                                ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
                                : "border-white/15 bg-white/5 text-gray-400"
                            }`}
                          >
                            {hasLiveLink ? "Live" : "Draft"}
                          </span>
                        </div>

                        <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-3">
                          {project.title || "Untitled Project"}
                        </h3>
                        <p className="text-gray-400 leading-relaxed mb-6 min-h-[78px]">
                          {project.desc || "No project description provided yet."}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-8">
                          {techStack.slice(0, 6).map((tech: string, i: number) => (
                            <span
                              key={i}
                              className="text-[11px] font-semibold text-fuchsia-200/80 bg-fuchsia-500/10 px-3 py-1.5 rounded-full border border-fuchsia-500/20"
                            >
                              {tech}
                            </span>
                          ))}
                          {techStack.length > 6 && (
                            <span className="text-[11px] font-semibold text-gray-300 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                              +{techStack.length - 6}
                            </span>
                          )}
                        </div>

                        <div className="mt-auto flex flex-wrap gap-3">
                          {hasLiveLink && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-white text-black rounded-xl font-bold hover:bg-gray-100 transition-colors"
                            >
                              Live Site <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                          {hasGithubLink && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-white/5 border border-white/10 text-white rounded-xl font-bold hover:bg-white/10 transition-colors"
                            >
                              GitHub <Github className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </motion.div>
          </section>
        )}

      </div>

      {/* 5. CUSTOM FOOTER */}
      <footer id="contact" className="w-full border-t border-white/10 bg-[#050505] pt-20 pb-10 relative z-20">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
            
            <div>
                <h2 className="text-3xl font-black text-white mb-4">Ready to deploy?</h2>
                <p className="text-gray-500 max-w-sm">Let's build something scalable. Reach out for collaborations or opportunities.</p>
            </div>

            <div className="flex gap-4">
                {data.email && (
                    <a href={`mailto:${data.email}`} className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all text-white will-change-transform hover:scale-110">
                        <Mail className="w-6 h-6" />
                    </a>
                )}
                {data.socials?.github && (
                    <a href={data.socials.github} target="_blank" className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all text-white will-change-transform hover:scale-110">
                        <Github className="w-6 h-6" />
                    </a>
                )}
                {data.socials?.linkedin && (
                    <a href={data.socials.linkedin} target="_blank" className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all text-white will-change-transform hover:scale-110">
                        <Linkedin className="w-6 h-6" />
                    </a>
                )}
            </div>
        </div>
        
        <div className="max-w-5xl mx-auto px-6 mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm font-semibold text-gray-600">
            <p>© {new Date().getFullYear()} {data.name}. All systems operational.</p>
            <p>Designed with DevDeck</p>
        </div>
      </footer>

    </div>
  );
}
// @ts-nocheck
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Twitter, Mail, Code2 } from "lucide-react";
import MinimalSideNavbar from "../portfolio-blocks/Navbars/MinimalSideNavbar";
import { formatUrl } from "@/lib/utils";

export default function ModernTemplate({ data }: { data: any }) {
  const customEase = [0.16, 1, 0.3, 1];
  const resumeLink = data.socials?.resume || data.resumeUrl || "";
  const hasResumeLink = Boolean(resumeLink);

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 1, ease: customEase } }
  };

  const stagger = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-[#FAFAFA] dark:bg-[#09090B] text-zinc-900 dark:text-zinc-50 font-sans relative scroll-smooth">

      {/* ================= LAYER 1: THE STICKY NAVBAR ================= */}
      <div className="absolute inset-0 pointer-events-none z-50">
        <div className="sticky top-0 h-screen w-full flex items-center justify-end px-6 md:px-12">
          <div className="pointer-events-auto">
            <MinimalSideNavbar position="right" />
          </div>
        </div>
      </div>

      {/* ================= LAYER 2: THE CONTENT ================= */}
      <div className="w-full overflow-x-hidden">

        {/* ================= PAGE 1: HERO ================= */}
        <section id="page-1-home" className="min-h-screen w-full relative flex flex-col px-6 lg:px-12">
          {/* OPTIMIZED: Hardware acceleration added to all motion elements */}
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: customEase }}
            className="w-full max-w-6xl mx-auto py-10 flex justify-between items-center z-10 will-change-transform will-change-opacity"
          >
            <div className="font-bold text-xl tracking-tighter">
              {data.name || "Portfolio"}<span className="text-zinc-400">.</span>
            </div>
          </motion.header>

          <div className="flex-1 flex flex-col justify-center w-full max-w-6xl mx-auto pb-20">
            <motion.div variants={stagger} initial="hidden" animate="show" className="max-w-3xl">
              <motion.div variants={fadeUp} className="mb-8 will-change-transform will-change-opacity">
                <span className="text-xs font-bold tracking-[0.3em] uppercase text-zinc-400 flex items-center gap-4">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse will-change-opacity" />
                  {data.role}
                </span>
              </motion.div>

              <motion.h1 variants={fadeUp} className="text-6xl md:text-8xl lg:text-[7rem] font-semibold tracking-tighter leading-[1.05] mb-10 text-zinc-900 dark:text-white will-change-transform will-change-opacity">
                Building digital <br className="hidden md:block" />
                <span className="text-zinc-400 dark:text-zinc-600">experiences.</span>
              </motion.h1>

              <motion.p variants={fadeUp} className="text-lg md:text-2xl text-zinc-500 dark:text-zinc-400 leading-relaxed font-light max-w-2xl will-change-transform will-change-opacity">
                {data.bio}
              </motion.p>

              <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-4 will-change-transform will-change-opacity">
                <button
                  type="button"
                  onClick={() => scrollToSection("page-4-connect")}
                  className="inline-flex items-center gap-2 rounded-full bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 px-7 py-3 text-sm md:text-base font-semibold tracking-wide transition-transform hover:scale-[1.02] cursor-pointer will-change-transform"
                >
                  Let's Connect
                  <ArrowUpRight size={18} className="stroke-[2px]" />
                </button>

                <a
                  href={resumeLink || "#"}
                  target={hasResumeLink ? "_blank" : undefined}
                  rel={hasResumeLink ? "noreferrer" : undefined}
                  onClick={!hasResumeLink ? (e) => e.preventDefault() : undefined}
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 bg-transparent px-7 py-3 text-sm md:text-base font-semibold tracking-wide text-zinc-900 dark:text-zinc-100 transition-colors hover:border-zinc-500 dark:hover:border-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  Resume
                  <ArrowUpRight size={18} className="stroke-[2px]" />
                </a>
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-10 left-6 md:left-12 text-zinc-400 will-change-opacity"
          >
            <div className="w-[1px] h-16 bg-gradient-to-b from-zinc-300 dark:from-zinc-700 to-transparent" />
          </motion.div>
        </section>

        {/* ================= PAGE 2: PROJECTS ================= */}
        <section id="page-2-work" className="min-h-screen w-full flex flex-col justify-center px-6 lg:px-12 py-32 bg-white dark:bg-[#050505] border-t border-zinc-200 dark:border-zinc-800/50 relative z-10">
          <div className="max-w-6xl w-full mx-auto">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={stagger}>

              <motion.h3 variants={fadeUp} className="text-sm font-bold tracking-[0.2em] uppercase text-zinc-400 mb-16 will-change-transform will-change-opacity">
                Selected Works
              </motion.h3>

              <div className="flex flex-col border-t border-zinc-200 dark:border-zinc-800">
                {data.projects?.map((project: any, i: number) => (
                  <motion.a
                    href={project.link || project.github || "#"} target="_blank" rel="noreferrer" key={i} variants={fadeUp}
                    className="group relative flex flex-col md:flex-row md:items-center justify-between py-10 md:py-16 border-b border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900/20 transition-colors px-4 -mx-4 rounded-2xl will-change-transform will-change-opacity"
                  >
                    <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-16 w-full">
                      {/* OPTIMIZED: group-hover:translate-x-4 instead of padding or margins */}
                      <h4 className="text-3xl md:text-5xl font-medium tracking-tight group-hover:translate-x-4 transition-transform duration-500 text-zinc-900 dark:text-zinc-100 will-change-transform">
                        {project.title}
                      </h4>

                      <div className="hidden md:flex gap-4 flex-1">
                        {project.tech?.slice(0, 3).map((t: string, index: number) => (
                          <span key={index} className="text-sm font-medium text-zinc-400">
                            {t}{index < 2 && index < (project.tech?.length - 1) ? ' /' : ''}
                          </span>
                        ))}
                      </div>
                      <p className="text-zinc-500 md:hidden">{project.desc}</p>
                    </div>

                    <div className="hidden md:flex items-center text-zinc-300 dark:text-zinc-700 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors">
                      <ArrowUpRight size={40} className="rotate-45 group-hover:rotate-0 transition-transform duration-500 stroke-[1px] will-change-transform" />
                    </div>
                  </motion.a>
                ))}
              </div>

            </motion.div>
          </div>
        </section>

        {/* ================= PAGE 3: SKILLS ================= */}
        <section id="page-3-skills" className="min-h-[60vh] w-full flex flex-col justify-center px-6 lg:px-12 py-32 relative z-10">
          <div className="max-w-6xl w-full mx-auto">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
              <motion.h3 variants={fadeUp} className="text-sm font-bold tracking-[0.2em] uppercase text-zinc-400 mb-16 will-change-transform will-change-opacity">
                Core Capabilities
              </motion.h3>

              <div className="flex flex-wrap gap-3 md:gap-4 max-w-4xl">
                {data.skills?.map((skill: string, i: number) => (
                  <motion.span
                    key={i} variants={fadeUp} whileHover={{ y: -5 }}
                    className="px-8 py-4 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 text-lg md:text-xl font-light tracking-tight text-zinc-600 dark:text-zinc-300 shadow-sm cursor-default transition-all hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-zinc-900 dark:hover:text-white will-change-transform will-change-opacity"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================= PAGE 4: FOOTER ================= */}
        <section id="page-4-connect" className="min-h-[50vh] w-full flex flex-col px-6 lg:px-12 py-20 bg-zinc-900 dark:bg-black text-white relative z-10">
          <div className="max-w-6xl w-full mx-auto flex-1 flex flex-col justify-between">

            <div className="max-w-3xl pt-10">
              <h2 className="text-5xl md:text-7xl font-semibold tracking-tighter mb-8">
                Let's build <span className="text-zinc-500">together.</span>
              </h2>
              <a href={`mailto:${data.email}`} className="group inline-flex items-center gap-4 text-2xl md:text-3xl font-light border-b-2 border-zinc-700 pb-2 hover:border-white transition-colors">
                <Mail size={32} className="text-zinc-500 group-hover:text-white transition-colors" />
                {data.email}
              </a>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-8 pt-20 border-t border-zinc-800 mt-20">
              <p className="text-zinc-500 text-sm font-medium tracking-wide">
                © {new Date().getFullYear()} {data.name}. All rights reserved.
              </p>

              <div className="flex gap-6">
                {data.socials?.github && (
                  <a href={formatUrl(data.socials.github)} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-white transition-colors"><Github size={24} strokeWidth={1.5} /></a>
                )}
                {data.socials?.linkedin && (
                  <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-white transition-colors"><Linkedin size={24} strokeWidth={1.5} /></a>
                )}
                {data.socials?.twitter && (
                  <a href={formatUrl(data.socials.twitter)} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-white transition-colors"><Twitter size={24} strokeWidth={1.5} /></a>
                )}
                {data.socials?.leetcode && (
                  <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-white transition-colors"><Code2 size={24} strokeWidth={1.5} /></a>
                )}
              </div>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}

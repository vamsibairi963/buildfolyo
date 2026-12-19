"use client";
import type { PortfolioData } from "@/types/portfolio";
import { useMounted } from "@/lib/hooks/useMounted";

/**
 * ModernTemplate — "Minimalist Developer"
 *
 * KEY ARCHITECTURAL DECISIONS (do not revert):
 * ─────────────────────────────────────────────────────────────────────────────
 * 1. NO whileInView / viewport / IntersectionObserver usage.
 * 2. PURE PROP RENDERING — zero local state that mirrors props.
 * 3. STABLE KEYS — uses item.id when present, falls back to index.
 * 4. SAFE FALLBACKS on every field.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { motion } from "framer-motion";
import {
  ArrowUpRight, Github, Linkedin, Twitter, Mail,
  ExternalLink, MapPin, Zap,
} from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

// ─── tiny helpers ─────────────────────────────────────────────────────────────
const safeUrl = (url: string) => {
  if (!url) return "#";
  return url.startsWith("http") ? url : `https://${url}`;
};

// fade-in used on every direct child that needs an entrance animation
const fadeIn: import("framer-motion").Variants = {
  hidden: { opacity: 0, y: 16 },
  show:   { opacity: 1,  y: 0,  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

// ─── Component ────────────────────────────────────────────────────────────────
export default function ModernTemplate({ data }: { data: PortfolioData }) {
  const mounted = useMounted();
  
  if (!mounted || !data) return (
    <div className="min-h-screen bg-[#080808]" />
  );

  const resumeLink   = data.socials?.resume || data.resumeUrl || "";
  const hasResume    = Boolean(resumeLink);

  return (
    <div className="min-h-screen bg-[#080808] text-white font-sans antialiased selection:bg-violet-500/40">

      {/* ══════════════════════════════════════════════════
          NAV / HEADER
      ══════════════════════════════════════════════════ */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1,  y: 0   }}
        transition={{ duration: 0.6 }}
        className="sticky top-0 z-50 w-full backdrop-blur-md bg-[#080808]/80 border-b border-white/[0.06]"
      >
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold text-base tracking-tight">
            {data.name
              ? data.name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2)
              : "PF"}
            <span className="text-violet-400">.</span>
          </span>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            {data.projects?.length > 0  && <a href="#projects"   className="hover:text-white transition-colors">Projects</a>}
            {data.experience?.length > 0 && <a href="#experience" className="hover:text-white transition-colors">Experience</a>}
            {data.education?.length  > 0 && <a href="#education"  className="hover:text-white transition-colors">Education</a>}
            {data.skills?.length     > 0 && <a href="#skills"     className="hover:text-white transition-colors">Skills</a>}
          </nav>

          {data.email && (
            <a
              href={`mailto:${data.email}`}
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] border border-white/10 text-sm font-semibold hover:bg-white/10 transition-all"
            >
              <Mail size={14} />
              Say hi
            </a>
          )}
        </div>
      </motion.header>

      <main className="max-w-5xl mx-auto px-6">

        {/* ══════════════════════════════════════════════════
            HERO
        ══════════════════════════════════════════════════ */}
        <section className="pt-24 pb-32">
          <motion.div
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.12 } } }}
            className="space-y-8"
          >
            {data.role && (
              <motion.div variants={fadeIn}>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-bold tracking-widest uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  {data.role}
                </span>
              </motion.div>
            )}

            <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tighter leading-[1.05]">
              {data.name || "Your Name"}
            </motion.h1>

            {data.location && (
              <motion.p variants={fadeIn} className="flex items-center gap-1.5 text-sm text-zinc-500">
                <MapPin size={13} />
                {data.location}
              </motion.p>
            )}

            {data.bio && (
              <motion.p
                variants={fadeIn}
                className="text-lg md:text-xl text-zinc-400 leading-relaxed max-w-2xl font-light"
              >
                {data.bio}
              </motion.p>
            )}

            <motion.div variants={fadeIn} className="flex flex-wrap gap-3 pt-2">
              {data.email && (
                <a
                  href={`mailto:${data.email}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black text-sm font-bold hover:bg-zinc-200 transition-all"
                >
                  Get in touch
                  <ArrowUpRight size={15} />
                </a>
              )}
              {hasResume && (
                <a
                  href={safeUrl(resumeLink)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 text-sm font-bold hover:border-white/30 hover:bg-white/5 transition-all"
                >
                  View Resume
                  <ExternalLink size={15} />
                </a>
              )}
            </motion.div>

            <motion.div variants={fadeIn} className="flex items-center gap-4 pt-2">
              {data.socials?.github && (
                <a href={safeUrl(data.socials.github)} target="_blank" rel="noreferrer"
                  className="p-2 rounded-lg bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 transition-all">
                  <Github size={18} />
                </a>
              )}
              {data.socials?.linkedin && (
                <a href={safeUrl(data.socials.linkedin)} target="_blank" rel="noreferrer"
                  className="p-2 rounded-lg bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 transition-all">
                  <Linkedin size={18} />
                </a>
              )}
              {data.socials?.twitter && (
                <a href={safeUrl(data.socials.twitter)} target="_blank" rel="noreferrer"
                  className="p-2 rounded-lg bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 transition-all">
                  <Twitter size={18} />
                </a>
              )}
              {data.socials?.leetcode && (
                <a href={safeUrl(data.socials.leetcode)} target="_blank" rel="noreferrer"
                  className="p-2 rounded-lg bg-white/5 border border-white/10 text-zinc-400 hover:text-[#FFA116] hover:bg-white/10 transition-all">
                  <LeetCodeIcon className="w-[18px] h-[18px] fill-current" />
                </a>
              )}
            </motion.div>
          </motion.div>
        </section>

        {/* ══════════════════════════════════════════════════
            PROJECTS
        ══════════════════════════════════════════════════ */}
        {data.projects?.length > 0 && (
          <section id="projects" className="pb-28">
            <SectionLabel index="01" label="Selected Work" />

            <motion.div
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.08 } } }}
              className="mt-10 space-y-4"
            >
              {data.projects.map((project, i: number) => (
                <motion.div
                  /* BUG FIX 1: Changed ?? to || to prevent duplicate empty string keys */
                  key={project.id || `proj-${i}`}
                  /* BUG FIX 2: Forced explicit initial/animate so new items don't get stuck hidden */
                  initial="hidden"
                  animate="show"
                  variants={fadeIn}
                  /* BUG FIX 3: Added layout to smoothly re-arrange items when one is deleted/added */
                  layout
                  className="group relative rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 hover:border-white/[0.14] hover:bg-white/[0.05] transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-semibold tracking-tight text-white">
                      {project.title || "Untitled Project"}
                    </h3>
                    <div className="flex items-center gap-2 shrink-0 mt-0.5">
                      {project.github && (
                        <a href={safeUrl(project.github)} target="_blank" rel="noreferrer"
                          className="p-1.5 rounded-md text-zinc-500 hover:text-white hover:bg-white/10 transition-all">
                          <Github size={15} />
                        </a>
                      )}
                      {project.link && (
                        <a href={safeUrl(project.link)} target="_blank" rel="noreferrer"
                          className="p-1.5 rounded-md text-zinc-500 hover:text-white hover:bg-white/10 transition-all">
                          <ExternalLink size={15} />
                        </a>
                      )}
                    </div>
                  </div>

                  {(project.desc || project.description) && (
                    <p className="mt-3 text-sm text-zinc-400 leading-relaxed max-w-3xl">
                      {project.desc || project.description}
                    </p>
                  )}

                  {project.tech?.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tech.filter(Boolean).map((t: string, j: number) => (
                        <span
                          key={`tech-${j}-${t}`}
                          className="px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/[0.08] text-[11px] font-bold text-zinc-400 uppercase tracking-widest"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </section>
        )}

        {/* ══════════════════════════════════════════════════
            EXPERIENCE
        ══════════════════════════════════════════════════ */}
        {data.experience?.length > 0 && (
          <section id="experience" className="pb-28">
            <SectionLabel index="02" label="Experience" />

            <motion.div
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.08 } } }}
              className="mt-10 space-y-0"
            >
              {data.experience.map((job, i: number) => (
                <motion.div
                  key={job.id || `exp-${i}`}
                  initial="hidden"
                  animate="show"
                  variants={fadeIn}
                  layout
                  className="relative flex gap-6 pb-12 last:pb-0"
                >
                  <div className="flex flex-col items-center gap-2 shrink-0 pt-1">
                    <div className="w-2.5 h-2.5 rounded-full bg-violet-500 ring-4 ring-violet-500/10 shrink-0" />
                    <div className="w-px flex-1 bg-gradient-to-b from-violet-500/30 to-transparent min-h-[3rem]" />
                  </div>

                  <div className="flex-1 min-w-0 pb-2">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                      <h3 className="text-lg font-semibold text-white">{job.role || "Role"}</h3>
                      <span className="text-xs font-mono text-zinc-500 shrink-0">{job.duration || "Duration"}</span>
                    </div>
                    <p className="text-sm font-medium text-violet-400 mb-3">{job.company || "Company"}</p>
                    {(job.description || job.desc) && (
                      <p className="text-sm text-zinc-400 leading-relaxed">{job.description || job.desc}</p>
                    )}
                    {job.location && (
                      <p className="mt-2 flex items-center gap-1 text-xs text-zinc-600">
                        <MapPin size={11} />
                        {job.location}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </section>
        )}

        {/* ══════════════════════════════════════════════════
            EDUCATION
        ══════════════════════════════════════════════════ */}
        {data.education?.length > 0 && (
          <section id="education" className="pb-28">
            <SectionLabel index="03" label="Education" />

            <motion.div
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.08 } } }}
              className="mt-10 grid gap-4 sm:grid-cols-2"
            >
              {data.education.map((edu, i: number) => (
                <motion.div
                  key={edu.id || `edu-${i}`}
                  initial="hidden"
                  animate="show"
                  variants={fadeIn}
                  layout
                  className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 hover:border-white/[0.14] transition-all duration-300"
                >
                  <h3 className="text-base font-semibold text-white mb-1">
                    {edu.degree || "Degree"}
                  </h3>
                  <p className="text-sm text-violet-400 font-medium mb-3">
                    {edu.school || edu.institution || "Institution"}
                  </p>
                  <p className="text-xs font-mono text-zinc-500">
                    {edu.duration || edu.year || "Year"}
                  </p>
                  {edu.location && (
                    <p className="mt-2 flex items-center gap-1 text-xs text-zinc-600">
                      <MapPin size={11} />
                      {edu.location}
                    </p>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </section>
        )}

        {/* ══════════════════════════════════════════════════
            SKILLS
        ══════════════════════════════════════════════════ */}
        {data.skills?.length > 0 && (
          <section id="skills" className="pb-28">
            <SectionLabel index="04" label="Stack" />

            <motion.div
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.05 } } }}
              className="mt-10 flex flex-wrap gap-3"
            >
              {data.skills.filter(Boolean).map((skill: string, i: number) => (
                <motion.span
                  key={`skill-${i}`}
                  initial="hidden"
                  animate="show"
                  variants={fadeIn}
                  layout
                  whileHover={{ y: -3, scale: 1.04 }}
                  className="px-4 py-2.5 rounded-xl border border-white/[0.09] bg-white/[0.04] text-sm font-medium text-zinc-300 hover:border-violet-500/40 hover:text-white hover:bg-violet-500/10 transition-all cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </section>
        )}

      </main>

      {/* ══════════════════════════════════════════════════
          FOOTER / CONNECT
      ══════════════════════════════════════════════════ */}
      <footer className="border-t border-white/[0.06] bg-[#060606] mt-8">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-10">

            <div>
              <div className="flex items-center gap-2 mb-4">
                <Zap size={16} className="text-violet-400" />
                <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">Let&apos;s work together</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter">
                Build something<br />
                <span className="text-zinc-600">great.</span>
              </h2>
            </div>

            <div className="flex flex-col gap-4">
              {data.email && (
                <a
                  href={`mailto:${data.email}`}
                  className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-white text-black font-bold text-sm hover:bg-zinc-200 transition-all"
                >
                  <Mail size={16} />
                  {data.email}
                </a>
              )}
              <div className="flex items-center gap-3">
                {data.socials?.github && (
                  <a href={safeUrl(data.socials.github)} target="_blank" rel="noreferrer"
                    className="p-2.5 rounded-xl border border-white/10 text-zinc-400 hover:text-white hover:border-white/25 transition-all">
                    <Github size={18} />
                  </a>
                )}
                {data.socials?.linkedin && (
                  <a href={safeUrl(data.socials.linkedin)} target="_blank" rel="noreferrer"
                    className="p-2.5 rounded-xl border border-white/10 text-zinc-400 hover:text-white hover:border-white/25 transition-all">
                    <Linkedin size={18} />
                  </a>
                )}
                {data.socials?.twitter && (
                  <a href={safeUrl(data.socials.twitter)} target="_blank" rel="noreferrer"
                    className="p-2.5 rounded-xl border border-white/10 text-zinc-400 hover:text-white hover:border-white/25 transition-all">
                    <Twitter size={18} />
                  </a>
                )}
                {data.socials?.leetcode && (
                  <a href={safeUrl(data.socials.leetcode)} target="_blank" rel="noreferrer"
                    className="p-2.5 rounded-xl border border-white/10 text-zinc-400 hover:text-[#FFA116] hover:border-white/25 transition-all">
                    <LeetCodeIcon className="w-[18px] h-[18px] fill-current" />
                  </a>
                )}
              </div>
            </div>

          </div>

          <div className="mt-16 pt-8 border-t border-white/[0.05] flex flex-col sm:flex-row justify-between items-center gap-4">
            <span className="text-xs text-zinc-600 font-mono">
              © {new Date().getFullYear()} {data.name || "Portfolio"}. All rights reserved.
            </span>
            <span className="text-xs text-zinc-700 font-mono uppercase tracking-widest">
              Built with Folyo
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
}

function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="text-[10px] font-black text-zinc-700 font-mono tracking-widest">{index} {"//"}</span>
      <h2 className="text-xs font-black uppercase tracking-[0.25em] text-zinc-500">{label}</h2>
      <div className="flex-1 h-px bg-white/[0.05]" />
    </div>
  );
}
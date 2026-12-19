"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion } from "framer-motion";
import {
  Github, Linkedin, Twitter, Mail, ExternalLink, Check, MapPin,
  Home, Briefcase, GraduationCap, Terminal, Layers
} from "lucide-react";
import { formatUrl } from "@/lib/utils";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function MinimalistProTemplate({ data }: { data: PortfolioData }) {
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    // Clean white or dark mode background, narrow column (max-w-2xl)
    <div className="min-h-screen bg-white dark:bg-[#09090B] text-gray-900 dark:text-gray-100 font-sans selection:bg-gray-200 dark:selection:bg-gray-800 relative">

      {/* NAVBAR */}
      <div className="max-w-2xl mx-auto px-6 pt-8">
        <div className="flex justify-between items-center">
          <div className="font-bold text-lg">
            {data?.name ? data.name.split(" ")[0] : "Developer"}
          </div>

        </div>
      </div>

      <main className="max-w-2xl mx-auto px-6 py-10 md:py-16 space-y-20 pb-40">

        {/* 🌟 HERO & ABOUT SECTION */}
        <motion.section id="about" initial="hidden" animate="visible" variants={fadeUp} className="space-y-6 scroll-mt-24">
          <div className="flex items-center gap-6 mb-8">
            <div className="w-20 h-20 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center text-3xl font-bold border border-gray-200 dark:border-white/10 shrink-0">
              {data?.name ? data.name.charAt(0).toUpperCase() : "D"}
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight mb-2">Hi, I&apos;m {data?.name?.split(" ")[0] || "Developer"} 👋</h1>
              <div className="flex flex-wrap items-center gap-3 text-gray-600 dark:text-gray-400 font-medium">
                <span>{data?.role || "Software Engineer"}</span>

                {/* Location Badge */}
                {data?.location && (
                  <>
                    <span className="hidden sm:inline-block text-gray-300 dark:text-gray-700">•</span>
                    <span className="flex items-center gap-1 text-sm">
                      <MapPin className="w-3.5 h-3.5" />
                      {data.location}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <h2 className="text-xl font-bold tracking-tight mt-12 mb-4">About</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm md:text-base">
            {data?.bio || "I am a software engineer focused on building high-quality, scalable digital experiences. I love building things and helping people."}
          </p>
        </motion.section>

        {/* 🌟 WORK EXPERIENCE SECTION */}
        {data?.experience?.length > 0 && (
          <motion.section id="experience" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="space-y-6 scroll-mt-24">
            <h2 className="text-xl font-bold tracking-tight">Work Experience</h2>
            <div className="space-y-8">
              {data.experience.map((job, i: number) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center mt-1">
                    <div className="w-3 h-3 rounded-full bg-gray-300 dark:bg-gray-700"></div>
                    {i !== data.experience.length - 1 && <div className="w-[1px] h-full bg-gray-200 dark:bg-gray-800 mt-2"></div>}
                  </div>
                  <div className="flex-1 pb-4">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-1">
                      <h3 className="font-semibold text-base">{job.company}</h3>
                      <span className="text-xs text-gray-500 dark:text-gray-400 font-mono">{job.duration}</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{job.role}</p>
                    {job.description && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                        {job.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* 🌟 EDUCATION SECTION */}
        {data?.education?.length > 0 && (
          <motion.section id="education" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="space-y-6 scroll-mt-24">
            <h2 className="text-xl font-bold tracking-tight">Education</h2>
            <div className="space-y-6">
              {data.education.map((edu, i: number) => (
                <div key={i} className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                  <div>
                    <h3 className="font-semibold text-base">{edu.school}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{edu.degree}</p>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400 font-mono mt-1 sm:mt-0">{edu.duration}</span>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* 🌟 SKILLS SECTION */}
        {data?.skills?.length > 0 && (
          <motion.section id="skills" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="space-y-6 scroll-mt-24">
            <h2 className="text-xl font-bold tracking-tight">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill: string | { name: string; level?: number }, i: number) => {
                const skillName = typeof skill === "string" ? skill : skill.name;
                return (
                  <div key={i} className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-md text-sm font-medium">
                    <Check className="w-3.5 h-3.5 text-gray-500 dark:text-gray-400" />
                    {skillName}
                  </div>
                )
              })}
            </div>
          </motion.section>
        )}

        {/* 🌟 PROJECTS SECTION */}
        {data?.projects?.length > 0 && (
          <motion.section id="projects" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="space-y-6 scroll-mt-24">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold tracking-tight mb-4">Check out my latest work</h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm max-w-md mx-auto">
                I&apos;ve worked on a variety of projects, from simple websites to complex web applications. Here are a few of my favorites.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.projects.map((project, i: number) => (
                <div key={i} className="flex flex-col h-full bg-white dark:bg-[#09090B] border border-gray-200 dark:border-white/10 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-full h-40 bg-gray-100 dark:bg-white/5 border-b border-gray-200 dark:border-white/10 flex items-center justify-center">
                    <span className="text-xs text-gray-400 font-mono">Project Preview</span>
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-bold text-base mb-2">{project.title}</h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-4 flex-1 line-clamp-3 leading-relaxed">
                      {project.desc}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tech?.slice(0, 4).map((t: string, j: number) => (
                        <span key={j} className="text-[10px] font-medium bg-gray-100 dark:bg-white/10 px-2 py-0.5 rounded">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 mt-auto pt-4 border-t border-gray-100 dark:border-white/5">
                      {project.link && (
                        <a href={project.link} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-[10px] font-semibold bg-black text-white dark:bg-white dark:text-black px-3 py-1.5 rounded-md hover:opacity-80 transition-opacity">
                          Website <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-[10px] font-semibold border border-gray-200 dark:border-white/20 px-3 py-1.5 rounded-md hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                          Source <Github className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* 🌟 CONTACT / FOOTER SECTION */}
        <motion.section id="contact" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="space-y-6 pt-10 border-t border-gray-200 dark:border-white/10 text-center scroll-mt-24">
          <h2 className="text-3xl font-bold tracking-tight mb-2">Get in Touch</h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm max-w-md mx-auto mb-8">
            Want to chat? Just shoot me a direct message on Twitter or send an email and I&apos;ll respond whenever I can.
          </p>

          <div className="flex items-center justify-center gap-4">
            {data?.email && (
              <a href={`mailto:${data.email}`} className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-white/20 transition-colors">
                <Mail className="w-4 h-4" />
              </a>
            )}
            {data?.socials?.twitter && (
              <a href={data.socials.twitter} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-white/20 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            )}
            {data?.socials?.linkedin && (
              <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-white/20 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            )}
            {data?.socials?.github && (
              <a href={formatUrl(data.socials.github)} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-white/20 transition-colors">
                <Github className="w-4 h-4" />
              </a>
            )}
            {data?.socials?.leetcode && (
              <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-white/20 transition-colors">
                <LeetCodeIcon className="w-4 h-4" />
              </a>
            )}
          </div>
        </motion.section>

      </main>

      {/* 🌟 MAGIC UI STYLE FLOATING DOCK 🌟 */}
      <motion.div
        initial={{ y: 100, opacity: 0, x: "-50%" }}
        animate={{ y: 0, opacity: 1, x: "-50%" }}
        transition={{ type: "spring", stiffness: 300, damping: 25, delay: 0.5 }}
        className="fixed bottom-6 left-1/2 z-50 px-4 py-2 bg-white/80 dark:bg-[#0A0A0A]/80 backdrop-blur-xl border border-gray-200 dark:border-white/10 rounded-full flex items-center gap-2 shadow-[0_10px_40px_rgba(0,0,0,0.1)] dark:shadow-[0_10px_40px_rgba(255,255,255,0.05)]"
      >
        <DockItem href="#about" label="Home" icon={<Home className="w-5 h-5" />} />

        {data?.experience?.length > 0 && <DockItem href="#experience" label="Experience" icon={<Briefcase className="w-5 h-5" />} />}
        {data?.education?.length > 0 && <DockItem href="#education" label="Education" icon={<GraduationCap className="w-5 h-5" />} />}
        {data?.skills?.length > 0 && <DockItem href="#skills" label="Skills" icon={<Terminal className="w-5 h-5" />} />}
        {data?.projects?.length > 0 && <DockItem href="#projects" label="Projects" icon={<Layers className="w-5 h-5" />} />}

        <div className="w-px h-6 bg-gray-200 dark:bg-white/10 mx-1"></div>

        <DockItem href="#contact" label="Contact" icon={<Mail className="w-5 h-5" />} />
      </motion.div>
      
      <br /><br />
    </div>
  );
}

// Micro-component for the interactive Dock Icons
const DockItem = ({ href, label, icon }: { href: string, label: string, icon: React.ReactNode }) => (
  <a href={href} className="group relative">
    <motion.div
      whileHover={{ scale: 1.2, y: -4 }}
      whileTap={{ scale: 0.9 }}
      className="p-2.5 rounded-full text-gray-500 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/10 transition-colors flex items-center justify-center"
    >
      {icon}
    </motion.div>

    {/* Tooltip */}
    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black dark:bg-white text-white dark:text-black text-xs font-bold px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
      {label}
      {/* Tooltip arrow */}
      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 border-[4px] border-transparent border-t-black dark:border-t-white"></div>
    </div>
  </a>
);
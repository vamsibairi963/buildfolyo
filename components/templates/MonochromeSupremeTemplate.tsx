"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Github, Linkedin, Twitter, FileText, Mail } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function MonochromeSupremeTemplate({ data }: any) {
  // 1. HYDRATION ERROR PREVENTION
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!data || !mounted) return null;

  // 2. STRICT EXISTENCE CHECKS
  const hasSkills = data.skills && data.skills.length > 0;
  const hasExperience = data.experience && data.experience.length > 0;
  const hasEducation = data.education && data.education.length > 0;
  const hasProjects = data.projects && data.projects.length > 0;

  return (
    <div className="min-h-screen bg-[#000] text-white font-sans selection:bg-white selection:text-black flex flex-col">

      {/* Massive Typography Hero */}
      <header className="px-6 py-20 md:py-32 border-b border-white/10 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500 mb-8 flex items-center gap-4 will-change-opacity">
            <span className="w-8 h-[1px] bg-gray-500"></span> Portfolio // {new Date().getFullYear()}
          </motion.p>

          <motion.h1
            initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-[12vw] leading-[0.85] font-black uppercase tracking-tighter will-change-transform will-change-opacity"
          >
            {data?.name?.split(" ")[0] || "Jane"}<br />
            <span className="text-gray-500">{data?.name?.split(" ").slice(1).join(" ") || "Doe"}</span>
          </motion.h1>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/10 pt-12">

            <div className="col-span-1 md:col-span-2 flex flex-col justify-between items-start">
              <p className="text-2xl md:text-4xl font-light leading-tight text-gray-300 mb-12">
                {data?.bio || "A multidisciplinary developer and designer crafting strict, systematic, and scalable digital experiences."}
              </p>

              {/* 🌟 BRUTALIST ACTION BUTTONS 🌟 */}
              <div className="flex flex-wrap items-center gap-6">
                {data?.socials?.resume && (
                  <a href={data.socials.resume} target="_blank" rel="noreferrer" className="px-8 py-5 bg-white text-black font-black uppercase tracking-widest text-sm hover:bg-gray-200 transition-colors flex items-center gap-3">
                    <FileText className="w-4 h-4" /> Download Resume
                  </a>
                )}
                {data?.email && (
                  <a href={`mailto:${data.email}`} className="px-8 py-5 border border-white text-white font-black uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-colors flex items-center gap-3">
                    <Mail className="w-4 h-4" /> Send Email
                  </a>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-4 text-sm font-mono uppercase tracking-widest text-gray-500">
              <div>Role // <span className="text-white">{data?.role || "Engineer"}</span></div>
              <div>Status // <span className="text-white">Available</span></div>
              {data?.email && <div>Contact // <a href={`mailto:${data.email}`} className="text-white hover:underline">{data.email}</a></div>}
            </div>

          </div>
        </div>
      </header>

      <div className="max-w-[1400px] mx-auto w-full px-6 py-20 grid grid-cols-1 lg:grid-cols-12 gap-20 flex-1">

        {/* Left Column: Stack & Socials */}
        <div className="lg:col-span-4 space-y-16">
          {hasSkills && (
            <div>
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500 mb-8 flex items-center gap-4">
                <span className="w-4 h-[1px] bg-gray-500"></span> Stack
              </h3>
              <ul className="flex flex-col border-t border-white/10">
                {data.skills.map((skill: string, i: number) => (
                  <li key={i} className="py-4 border-b border-white/10 text-lg font-medium hover:translate-x-4 transition-transform duration-300 will-change-transform cursor-default">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500 mb-8 flex items-center gap-4">
              <span className="w-4 h-[1px] bg-gray-500"></span> Index
            </h3>
            <div className="flex flex-col gap-4 font-mono text-sm">
              {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="hover:text-gray-400 transition-colors uppercase flex items-center justify-between border-b border-white/10 pb-4">GitHub <ArrowDownRight className="w-3 h-3 -rotate-90" /></a>}
              {data?.socials?.linkedin && <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-gray-400 transition-colors uppercase flex items-center justify-between border-b border-white/10 pb-4">LinkedIn <ArrowDownRight className="w-3 h-3 -rotate-90" /></a>}
              {data?.socials?.twitter && <a href={data.socials.twitter} target="_blank" rel="noreferrer" className="hover:text-gray-400 transition-colors uppercase flex items-center justify-between border-b border-white/10 pb-4">Twitter <ArrowDownRight className="w-3 h-3 -rotate-90" /></a>}
              {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="hover:text-yellow-400 transition-colors uppercase flex items-center justify-between border-b border-white/10 pb-4"><span className="flex items-center gap-1"><LeetCodeIcon className="w-3 h-3" /> LeetCode</span> <ArrowDownRight className="w-3 h-3 -rotate-90" /></a>}
            </div>
          </div>
        </div>

        {/* Right Column: Projects, Experience, Education */}
        <div className="lg:col-span-8 space-y-24">
          
          {/* Projects Section */}
          {hasProjects && (
            <div>
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500 mb-8 flex items-center gap-4">
                <span className="w-4 h-[1px] bg-gray-500"></span> Selected Works
              </h3>
              <div className="flex flex-col border-t border-white/10">
                {data.projects.map((project: any, i: number) => (
                  <div key={i} className="group flex flex-col md:flex-row py-12 border-b border-white/10 gap-8 hover:bg-white/[0.02] transition-colors -mx-6 px-6">
                    <div className="flex-1">
                      <h4 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-4 group-hover:translate-x-4 transition-transform duration-500 will-change-transform">{project.title}</h4>
                      <p className="text-gray-400 text-lg max-w-xl mb-6">{project.desc}</p>
                      <div className="flex flex-wrap gap-2 font-mono text-xs uppercase tracking-widest text-gray-500">
                        {project.tech?.map((t: string, j: number) => (
                          <span key={j}>[{t}]</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex md:flex-col gap-4 items-end justify-start">
                      {project.link && (
                        <a href={project.link} target="_blank" rel="noreferrer" className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors hover:scale-105 will-change-transform">
                          <ArrowDownRight className="w-6 h-6 -rotate-90" />
                        </a>
                      )}
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors hover:scale-105 will-change-transform">
                          <Github className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Experience Section */}
          {hasExperience && (
            <div>
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500 mb-8 flex items-center gap-4">
                <span className="w-4 h-[1px] bg-gray-500"></span> Experience
              </h3>
              <div className="flex flex-col border-t border-white/10">
                {data.experience.map((exp: any, i: number) => (
                  <div key={i} className="group flex flex-col md:flex-row py-8 border-b border-white/10 gap-4 hover:bg-white/[0.02] transition-colors -mx-6 px-6">
                    <div className="md:w-1/4 text-xs font-mono uppercase tracking-widest text-gray-500 pt-1">
                      {exp.duration}
                    </div>
                    <div className="md:w-3/4">
                      <h4 className="text-2xl font-black uppercase tracking-tight mb-2 group-hover:translate-x-4 transition-transform duration-500 will-change-transform">{exp.role}</h4>
                      <p className="text-sm font-bold uppercase tracking-widest text-white mb-4">{exp.company}</p>
                      <p className="text-gray-400 text-base leading-relaxed">{exp.description || exp.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education Section */}
          {hasEducation && (
            <div>
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500 mb-8 flex items-center gap-4">
                <span className="w-4 h-[1px] bg-gray-500"></span> Education
              </h3>
              <div className="flex flex-col border-t border-white/10">
                {data.education.map((edu: any, i: number) => (
                  <div key={i} className="group flex flex-col md:flex-row py-8 border-b border-white/10 gap-4 hover:bg-white/[0.02] transition-colors -mx-6 px-6">
                    <div className="md:w-1/4 text-xs font-mono uppercase tracking-widest text-gray-500 pt-1">
                      {edu.duration}
                    </div>
                    <div className="md:w-3/4">
                      <h4 className="text-2xl font-black uppercase tracking-tight mb-2 group-hover:translate-x-4 transition-transform duration-500 will-change-transform">{edu.school || edu.institution}</h4>
                      <p className="text-sm font-bold uppercase tracking-widest text-white">{edu.degree}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Brutalist Footer */}
      <footer className="w-full border-t border-white/10 mt-auto">
        <div className="max-w-[1400px] mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-mono uppercase tracking-widest text-gray-500">
          <p>© {new Date().getFullYear()} {data?.name || "Developer"}. All rights reserved.</p>
          
          <div className="flex items-center gap-6">
            <span className="hover:text-white transition-colors cursor-pointer">System Nominal</span>
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              Back to Top <ArrowDownRight className="w-3 h-3 rotate-180" />
            </button>
          </div>
        </div>
      </footer>

    </div>
  );
}
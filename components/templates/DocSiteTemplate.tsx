"use client";
import type { PortfolioData } from "@/types/portfolio";
import { useMounted } from "@/lib/hooks/useMounted";

import { useState } from "react";
import { motion } from "framer-motion";
import DocSidebar from "@/components/portfolio-blocks/Navbars/DocSidebar";
import DocTopBar from "../portfolio-blocks/Footers/DocTopBar";
import { Terminal, Copy, CheckCircle2, ArrowRight } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function DocSiteTemplate({ data }: { data: PortfolioData }) {
  // 1. HYDRATION ERROR PREVENTION
  const mounted = useMounted();
  const [copied, setCopied] = useState(false);


  if (!mounted || !data) return null;

  // 2. STRICT EXISTENCE CHECKS
  const hasSkills = data.skills && data.skills.length > 0;
  const hasExperience = data.experience && data.experience.length > 0;
  const hasEducation = data.education && data.education.length > 0;
  const hasProjects = data.projects && data.projects.length > 0;

  const copyEmail = () => {
    if (data?.email) {
      navigator.clipboard.writeText(data.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] text-gray-900 dark:text-gray-100 font-sans selection:bg-blue-500/30">

      {/* 1. IMPORTED BLOCKS */}
      <DocSidebar data={data} />
      <DocTopBar data={data} />

      {/* 2. DOCUMENTATION BODY */}
      <main className="md:pl-64 pt-14 max-w-4xl mx-auto px-6 md:px-12 pb-32">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mt-12 space-y-16">

          {/* ⚡ SECTION 1: INTRODUCTION (Always shown) */}
          <section id="introduction" className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Introduction</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Welcome to the official documentation for <strong>{data?.name || "the developer"}</strong>. This guide provides an overview of their technical capabilities, production deployments, and contact protocols.
            </p>

            <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#0A0A0A] overflow-hidden my-8">
              <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200 dark:border-white/10 bg-white dark:bg-[#111]">
                <div className="flex gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-400"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                  <span className="w-3 h-3 rounded-full bg-green-400"></span>
                </div>
                <span className="text-xs font-mono text-gray-500">profile.json</span>
              </div>
              <div className="p-4 overflow-x-auto font-mono text-sm leading-loose">
                <span className="text-pink-500">const</span> <span className="text-blue-500">developer</span> <span className="text-pink-500">=</span> {`{`}<br />
                &nbsp;&nbsp;<span className="text-blue-400">name</span>: <span className="text-green-500">&quot;{data?.name || "John Doe"}&quot;</span>,<br />
                &nbsp;&nbsp;<span className="text-blue-400">role</span>: <span className="text-green-500">&quot;{data?.role || "Software Engineer"}&quot;</span>,<br />
                &nbsp;&nbsp;<span className="text-blue-400">status</span>: <span className="text-green-500">&quot;Accepting Offers&quot;</span>,<br />
                &nbsp;&nbsp;<span className="text-blue-400">bio</span>: <span className="text-green-500">&quot;{data?.bio || "Building the web."}&quot;</span><br />
                {`}`};
              </div>
            </div>

            <div className="flex gap-3 p-4 rounded-lg bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-blue-800 dark:text-blue-300">
              <Terminal className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <strong className="block mb-1">Quick Start</strong>
                To initiate contact, run the command <code className="bg-blue-100 dark:bg-blue-500/20 px-1 py-0.5 rounded font-mono">mailto:{data?.email}</code> in your local email client.
              </div>
            </div>
          </section>

          {/* ⚡ SECTION 2: ARCHITECTURE (Skills) */}
          {hasSkills && (
            <>
              <hr className="border-gray-200 dark:border-white/10" />
              <section id="architecture" className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight">Architecture & Stack</h2>
                <p className="text-gray-600 dark:text-gray-400">
                  The following technologies are actively supported and utilized in production environments.
                </p>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
                  {data.skills.map((skill: string | { name: string; level?: number }, i: number) => {
                    const skillName = typeof skill === "string" ? skill : skill.name;
                    return (
                      <div key={i} className="flex items-center gap-2 p-3 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0A0A0A] shadow-sm">
                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                        <span className="text-sm font-medium">{skillName}</span>
                      </div>
                    );
                  })}
                </div>
              </section>
            </>
          )}

          {/* ⚡ SECTION 3: EXPERIENCE & EDUCATION */}
          {(hasExperience || hasEducation) && (
            <>
              <hr className="border-gray-200 dark:border-white/10" />
              <section id="experience" className="space-y-8">

                {hasExperience && (
                  <div className="space-y-6">
                    <h2 className="text-3xl font-bold tracking-tight">Professional Experience</h2>
                    <div className="space-y-6 border-l-2 border-gray-200 dark:border-white/10 pl-6 ml-2">
                      {data.experience.map((job, i: number) => (
                        <div key={i} className="relative">
                          {/* Timeline dot */}
                          <div className="absolute -left-[31px] top-1.5 w-3 h-3 bg-white dark:bg-[#0A0A0A] border-2 border-blue-500 rounded-full"></div>
                          <h3 className="text-xl font-semibold">{job.role}</h3>
                          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-2 font-mono mt-1">
                            <span className="font-bold text-blue-600 dark:text-blue-400">{job.company}</span>
                            <span>•</span>
                            <span>{job.duration}</span>
                          </div>
                          <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
                            {job.description || job.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {hasEducation && (
                  <div className="space-y-6 pt-6">
                    <h2 className="text-3xl font-bold tracking-tight">Academic Background</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                      {data.education.map((edu, i: number) => (
                        <div key={i} className="p-4 rounded-lg border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#111]">
                          <h4 className="font-bold text-gray-900 dark:text-white">{edu.school || edu.institution}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{edu.degree}</p>
                          <div className="text-xs font-mono text-gray-500 mt-3 bg-white dark:bg-[#0A0A0A] inline-block px-2 py-1 rounded border border-gray-200 dark:border-white/5">
                            {edu.duration || edu.year}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            </>
          )}

          {/* ⚡ SECTION 4: DEPLOYMENTS (Projects) */}
          {hasProjects && (
            <>
              <hr className="border-gray-200 dark:border-white/10" />
              <section id="projects" className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight">Production Deployments</h2>
                <p className="text-gray-600 dark:text-gray-400">
                  A curated list of functional applications and system architectures.
                </p>

                <div className="space-y-8 mt-8">
                  {data.projects.map((project, i: number) => (
                    <div key={i} className="group flex flex-col gap-3">
                      <h3 className="text-xl font-semibold flex items-center gap-2">
                        {project.title}
                        {project.link && (
                          <a href={project.link} target="_blank" rel="noreferrer" className="opacity-0 group-hover:opacity-100 transition-opacity text-blue-500 text-sm flex items-center gap-1 font-normal">
                            View Live <ArrowRight className="w-3 h-3" />
                          </a>
                        )}
                      </h3>

                      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                        {project.desc}
                      </p>

                      <div className="flex gap-2 items-center">
                        <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Dependencies:</span>
                        {project.tech?.map((t: string, j: number) => (
                          <span key={j} className="text-xs font-mono bg-gray-100 dark:bg-white/10 px-2 py-0.5 rounded">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {/* ⚡ FOOTER / NEXT STEPS */}
          <section className="pt-12 pb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-t border-gray-200 dark:border-white/10">
            <div>
              <p className="text-sm text-gray-500">Was this documentation helpful?</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {data?.email && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">Connect:</span>
                  <button onClick={copyEmail} className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0A0A0A] hover:bg-gray-50 dark:hover:bg-white/5 transition-colors text-sm font-mono">
                    {copied ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-gray-400" />}
                    {data.email}
                  </button>
                </div>
              )}
              {data?.socials?.leetcode && (
                <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-yellow-200 dark:border-yellow-500/30 bg-yellow-50 dark:bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 hover:bg-yellow-100 dark:hover:bg-yellow-500/20 transition-colors text-sm font-mono">
                  <LeetCodeIcon className="w-4 h-4" /> LeetCode Profile
                </a>
              )}
            </div>
          </section>

        </motion.div>
      </main>
    </div>
  );
}
"use client";
import type { PortfolioData } from "@/types/portfolio";

import React from "react";
import { motion,Variants } from "framer-motion";
import { Github, Linkedin, Download, BookOpen, User, FolderGit2, Briefcase, ExternalLink, Code2 } from "lucide-react";
import { formatUrl } from "@/lib/utils";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function FreshmanBaseTemplate({ data }: { data: PortfolioData }) {
    const stagger = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const fadeUp: Variants= {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
    };

    return (
        <div className="min-h-screen bg-[#FDFCFB] dark:bg-[#121110] text-[#292524] dark:text-[#f5f5f4] font-sans selection:bg-[#f97316]/30 overflow-x-hidden">

            {/* Top Bar Navigation */}
            <nav className="w-full bg-white/80 dark:bg-[#1C1A19]/80 backdrop-blur-md border-b border-[#e7e5e4] dark:border-[#2E2A28] sticky top-0 z-50 transition-colors">
                <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="font-extrabold text-xl tracking-tight flex items-center gap-2 text-[#1c1917] dark:text-white">
                        <div className="w-8 h-8 rounded-full bg-[#f97316]/10 flex items-center justify-center">
                            <User className="w-4 h-4 text-[#f97316]" />
                        </div>
                        {data?.name?.split(" ")[0] || "Student"}
                    </div>
                    {data?.resumeUrl && (
                        <a href={formatUrl(data.resumeUrl)} target="_blank" rel="noreferrer" className="text-sm font-bold flex items-center gap-2 bg-[#f97316] text-white px-5 py-2.5 rounded-full hover:bg-[#ea580c] hover:shadow-lg hover:shadow-[#f97316]/20 transition-all active:scale-95">
                            <Download className="w-4 h-4" /> Resume
                        </a>
                    )}
                </div>
            </nav>

            <main className="max-w-5xl mx-auto px-6 py-12 md:py-24 space-y-12 md:space-y-16">

                {/* Intro Section - Friendly & Approchable */}
                <motion.section initial="hidden" animate="show" variants={stagger} className="bg-white dark:bg-[#1C1A19] p-8 md:p-16 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] border border-[#e7e5e4] dark:border-[#2E2A28] text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#f97316]/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none" />
                    
                    <motion.div variants={fadeUp} className="relative z-10">
                        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-[#1c1917] dark:text-white tracking-tight">
                            Hi, I&apos;m {data?.name ? data.name.split(" ")[0] : "a Student"} <span className="inline-block animate-[wave_2s_ease-in-out_infinite] origin-bottom-right">👋</span>
                        </h1>
                        <p className="text-xl md:text-2xl font-bold text-[#f97316] mb-6">
                            {data?.role || "Learning and building every day."}
                        </p>
                        {data?.bio && <p className="max-w-2xl mx-auto text-lg text-[#57534e] dark:text-[#a8a29e] leading-relaxed mb-10">{data.bio}</p>}

                        <div className="flex flex-wrap justify-center gap-4">
                            {data?.socials?.github && (
                                <a href={formatUrl(data.socials.github)} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 bg-[#f5f5f4] dark:bg-[#2E2A28] font-bold rounded-full hover:bg-[#e7e5e4] dark:hover:bg-[#44403c] transition-colors">
                                    <Github className="w-5 h-5" /> GitHub
                                </a>
                            )}
                            {data?.socials?.linkedin && (
                                <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 bg-[#f5f5f4] dark:bg-[#2E2A28] text-[#0077b5] dark:text-[#38bdf8] font-bold rounded-full hover:bg-[#e7e5e4] dark:hover:bg-[#44403c] transition-colors">
                                    <Linkedin className="w-5 h-5" /> LinkedIn
                                </a>
                            )}
                            {data?.socials?.leetcode && (
                                <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 bg-[#f5f5f4] dark:bg-[#2E2A28] text-[#f97316] font-bold rounded-full hover:bg-[#e7e5e4] dark:hover:bg-[#44403c] transition-colors">
                                    <span className="w-5 h-5 flex items-center justify-center"><LeetCodeIcon className="w-full h-full fill-current" /></span> LeetCode
                                </a>
                            )}
                        </div>
                    </motion.div>
                </motion.section>

                {/* Grid for Edu, Exp & Skills */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Education */}
                    {Array.isArray(data?.education) && data.education.length > 0 && (
                        <motion.section initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="bg-white dark:bg-[#1C1A19] p-8 md:p-10 rounded-[2rem] shadow-sm border border-[#e7e5e4] dark:border-[#2E2A28] hover:shadow-md transition-shadow">
                            <h2 className="text-2xl font-extrabold mb-8 flex items-center gap-3 text-[#1c1917] dark:text-white">
                                <div className="p-2 bg-[#f97316]/10 rounded-xl"><BookOpen className="text-[#f97316] w-6 h-6" /></div> Education
                            </h2>
                            <div className="space-y-8">
                                {data.education.map((edu, i: number) => (
                                    <div key={i} className="relative pl-6 border-l-2 border-[#f97316]/30 dark:border-[#f97316]/20">
                                        <div className="absolute w-3 h-3 bg-[#f97316] rounded-full -left-[7.5px] top-1.5 ring-4 ring-white dark:ring-[#1C1A19]"></div>
                                        <h3 className="font-bold text-lg text-[#1c1917] dark:text-[#f5f5f4] leading-tight mb-1">{edu.degree}</h3>
                                        <p className="font-semibold text-[#f97316] mb-2">{edu.school}</p>
                                        <p className="text-sm font-bold uppercase tracking-wider text-[#a8a29e] dark:text-[#78716c] bg-[#f5f5f4] dark:bg-[#2E2A28] inline-block px-3 py-1 rounded-md">{edu.duration}</p>
                                        {edu.description && <p className="mt-3 text-[#57534e] dark:text-[#a8a29e] text-sm leading-relaxed">{edu.description}</p>}
                                    </div>
                                ))}
                            </div>
                        </motion.section>
                    )}

                    {/* Experience */}
                    {Array.isArray(data?.experience) && data.experience.length > 0 && (
                        <motion.section initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="bg-white dark:bg-[#1C1A19] p-8 md:p-10 rounded-[2rem] shadow-sm border border-[#e7e5e4] dark:border-[#2E2A28] hover:shadow-md transition-shadow">
                            <h2 className="text-2xl font-extrabold mb-8 flex items-center gap-3 text-[#1c1917] dark:text-white">
                                <div className="p-2 bg-amber-500/10 rounded-xl"><Briefcase className="text-amber-500 w-6 h-6" /></div> Experience
                            </h2>
                            <div className="space-y-8">
                                {data.experience.map((exp, i: number) => (
                                    <div key={i} className="relative pl-6 border-l-2 border-amber-500/30 dark:border-amber-500/20">
                                        <div className="absolute w-3 h-3 bg-amber-500 rounded-full -left-[7.5px] top-1.5 ring-4 ring-white dark:ring-[#1C1A19]"></div>
                                        <h3 className="font-bold text-lg text-[#1c1917] dark:text-[#f5f5f4] leading-tight mb-1">{exp.role}</h3>
                                        <p className="font-semibold text-amber-600 dark:text-amber-500 mb-2">{exp.company}</p>
                                        <p className="text-sm font-bold uppercase tracking-wider text-[#a8a29e] dark:text-[#78716c] bg-[#f5f5f4] dark:bg-[#2E2A28] inline-block px-3 py-1 rounded-md">{exp.duration}</p>
                                        {exp.description && <p className="mt-3 text-[#57534e] dark:text-[#a8a29e] text-sm leading-relaxed">{exp.description}</p>}
                                    </div>
                                ))}
                            </div>
                        </motion.section>
                    )}

                    {/* Skills (Spans full width if alone, or pairs in grid) */}
                    {Array.isArray(data?.skills) && data.skills.length > 0 && (
                        <motion.section initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className={`bg-white dark:bg-[#1C1A19] p-8 md:p-10 rounded-[2rem] shadow-sm border border-[#e7e5e4] dark:border-[#2E2A28] hover:shadow-md transition-shadow ${(!data?.experience || data.experience.length === 0) && (!data?.education || data.education.length === 0) ? 'md:col-span-2' : ((data?.experience?.length > 0 && data?.education?.length > 0) ? 'md:col-span-2' : '')}`}>
                            <h2 className="text-2xl font-extrabold mb-8 flex items-center gap-3 text-[#1c1917] dark:text-white">
                                <div className="p-2 bg-blue-500/10 rounded-xl"><Code2 className="text-blue-500 w-6 h-6" /></div> What I Know
                            </h2>
                            <div className="flex flex-wrap gap-3">
                                {data.skills.map((skill: string, i: number) => (
                                    <span key={i} className="px-5 py-2.5 bg-[#f5f5f4] dark:bg-[#2E2A28] font-bold text-sm text-[#44403c] dark:text-[#d6d3d1] rounded-xl border border-[#e7e5e4] dark:border-[#44403c] hover:border-blue-500 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-default">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.section>
                    )}
                </div>

                {/* Projects Section */}
                {Array.isArray(data?.projects) && data.projects.length > 0 && (
                    <motion.section initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }} variants={stagger}>
                        <div className="flex items-center gap-4 mb-8 px-2">
                            <div className="p-3 bg-[#f97316]/10 rounded-2xl"><FolderGit2 className="text-[#f97316] w-8 h-8" /></div>
                            <h2 className="text-3xl font-extrabold text-[#1c1917] dark:text-white">Projects I&apos;m Proud Of</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {data.projects.map((proj, i: number) => (
                                <motion.div key={i} variants={fadeUp} className="bg-white dark:bg-[#1C1A19] p-8 rounded-[2rem] shadow-sm border border-[#e7e5e4] dark:border-[#2E2A28] flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                                    <h3 className="text-2xl font-bold mb-3 text-[#1c1917] dark:text-white group-hover:text-[#f97316] transition-colors">{proj.title}</h3>
                                    {proj.desc && <p className="text-[#57534e] dark:text-[#a8a29e] text-base leading-relaxed mb-8 flex-1">{proj.desc}</p>}
                                    
                                    <div className="mt-auto space-y-6">
                                        {Array.isArray(proj.tech) && proj.tech.length > 0 && (
                                            <div className="flex flex-wrap gap-2">
                                                {proj.tech.slice(0, 3).map((t: string, idx: number) => (
                                                    <span key={idx} className="text-xs font-bold text-[#78716c] dark:text-[#a8a29e] bg-[#f5f5f4] dark:bg-[#2E2A28] px-3 py-1.5 rounded-lg">{t}</span>
                                                ))}
                                            </div>
                                        )}
                                        <div className="pt-6 border-t border-[#e7e5e4] dark:border-[#2E2A28] flex flex-wrap gap-4">
                                            {proj.github && <a href={formatUrl(proj.github)} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[#44403c] dark:text-[#d6d3d1] hover:text-[#f97316] dark:hover:text-[#f97316] font-bold text-sm bg-[#f5f5f4] dark:bg-[#2E2A28] px-4 py-2 rounded-xl transition-colors"><Github className="w-4 h-4" /> Code</a>}
                                            {proj.link && <a href={formatUrl(proj.link)} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-white font-bold text-sm bg-[#1c1917] dark:bg-white dark:text-[#1c1917] px-4 py-2 rounded-xl hover:bg-[#f97316] dark:hover:bg-[#f97316] dark:hover:text-white transition-colors">Live Demo <ExternalLink className="w-4 h-4" /></a>}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>
                )}
                
                {/* Footer */}
                <footer className="pt-12 pb-6 text-center text-[#a8a29e] dark:text-[#78716c] font-bold text-sm">
                    <p suppressHydrationWarning>© {new Date().getFullYear()} {data?.name || "Student Portfolio"}. Built with passion.</p>
                </footer>
            </main>
        </div>
    );
}
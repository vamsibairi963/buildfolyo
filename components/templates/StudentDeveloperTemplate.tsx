"use client";
import type { PortfolioData } from "@/types/portfolio";

import React from "react";
import { motion } from "framer-motion";
import { TerminalSquare, Send, Cpu, Briefcase, GraduationCap, Github, Linkedin, ExternalLink, Mail, Code2 } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon"; // Adjust path if needed
import { formatUrl } from "@/lib/utils";

export default function StudentDeveloperTemplate({ data }: { data: PortfolioData }) {
    const customEase = [0.25, 1, 0.5, 1] as const;

    const fadeUp = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: customEase } }
    };

    const staggerChildren = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const hasExperience = data?.experience && data.experience.length > 0;
    const hasEducation = data?.education && data.education.length > 0;
    const hasProjects = data?.projects && data.projects.length > 0;
    const hasSkills = data?.skills && data.skills.length > 0;

    return (
        <div className="min-h-screen bg-white dark:bg-[#07070A] text-zinc-900 dark:text-zinc-50 font-sans selection:bg-indigo-500/30 overflow-x-hidden">

            {/* Subtle grid pattern background */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05] z-0"
                style={{ backgroundImage: 'linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

            {/* Floating Top Nav (Simplified for UI/UX) */}
            <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/70 dark:bg-[#07070A]/70 border-b border-zinc-200 dark:border-zinc-800/60">
                <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
                    <span className="font-bold tracking-tight">{data?.name?.split(' ')[0] || "Dev"}_</span>
                    <div className="flex gap-4">
                        {data?.socials?.github && <a href={formatUrl(data.socials.github)} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"><Github size={20} /></a>}
                        {data?.socials?.linkedin && <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"><Linkedin size={20} /></a>}
                        {data?.socials?.leetcode && <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"><LeetCodeIcon className="w-5 h-5" /></a>}
                    </div>
                </div>
            </nav>

            <main className="pt-32 pb-20 px-6 max-w-5xl mx-auto w-full relative z-10">

                {/* HERO SECTION */}
                <section className="min-h-[60vh] flex flex-col justify-center py-10 mb-20">
                    <motion.div variants={staggerChildren} initial="hidden" animate="show" className="max-w-3xl">
                        <motion.div variants={fadeUp} className="mb-6 flex items-center gap-3">
                            <span className="px-4 py-1.5 flex items-center gap-2 rounded bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-400 text-xs font-bold tracking-widest uppercase border border-indigo-200 dark:border-indigo-800/50 shadow-sm">
                                <TerminalSquare size={14} /> {data?.role || "Software Engineer"}
                            </span>
                        </motion.div>

                        <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl lg:text-[5rem] font-bold tracking-tight leading-[1.05] mb-6 text-zinc-900 dark:text-white">
                            {data?.name || "Student Developer"}
                        </motion.h1>

                        <motion.p variants={fadeUp} className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed font-normal max-w-2xl mb-10">
                            {data?.bio || "I'm a computer science student specializing in software development. I enjoy tackling complex problems, optimizing performance, and writing clean, maintainable code."}
                        </motion.p>

                        <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
                            {(data?.socials?.resume || data?.resumeUrl) && (
                                <a href={formatUrl(data.socials?.resume || data.resumeUrl || "")} target="_blank" rel="noreferrer" className="px-6 py-3 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/20 transition-all flex items-center gap-2">
                                    View Resume
                                </a>
                            )}
                            <a href={`mailto:${data?.email}`} className="px-6 py-3 bg-zinc-100 dark:bg-zinc-900/80 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-800 text-sm font-semibold rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors flex items-center gap-2">
                                <Send size={16} /> Contact Me
                            </a>
                        </motion.div>
                    </motion.div>
                </section>

                {/* SKILLS SECTION */}
                {hasSkills && (
                    <section className="py-20 border-t border-zinc-200 dark:border-zinc-800/60 w-full">
                        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={staggerChildren}>
                            <motion.div variants={fadeUp} className="mb-10">
                                <h2 className="text-2xl font-bold tracking-tight flex items-center gap-3 text-zinc-800 dark:text-zinc-200">
                                    <Code2 size={24} className="text-indigo-500" /> Technical Proficiencies
                                </h2>
                            </motion.div>
                            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
                                {data.skills.map((skill: string, i: number) => (
                                    <span key={i} className="px-4 py-2 bg-zinc-50 dark:bg-[#111116] border border-zinc-200 dark:border-zinc-800/80 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:border-indigo-500/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-default">
                                        {skill}
                                    </span>
                                ))}
                            </motion.div>
                        </motion.div>
                    </section>
                )}

                {/* EXPERIENCE SECTION */}
                {hasExperience && (
                    <section className="py-20 border-t border-zinc-200 dark:border-zinc-800/60 w-full">
                        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={staggerChildren}>
                            <motion.div variants={fadeUp} className="mb-10">
                                <h2 className="text-2xl font-bold tracking-tight flex items-center gap-3 text-zinc-800 dark:text-zinc-200">
                                    <Briefcase size={24} className="text-indigo-500" /> Professional Experience
                                </h2>
                            </motion.div>
                            <div className="space-y-8 pl-4 border-l-2 border-zinc-100 dark:border-zinc-800/80 ml-3">
                                {data.experience.map((exp, i: number) => (
                                    <motion.div key={i} variants={fadeUp} className="relative pl-6">
                                        <div className="absolute -left-[35px] top-1 w-4 h-4 rounded-full bg-white dark:bg-[#07070A] border-4 border-indigo-500" />
                                        <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{exp.role}</h3>
                                        <div className="flex flex-wrap items-center gap-2 mt-1 mb-3 text-sm">
                                            <span className="font-semibold text-indigo-600 dark:text-indigo-400">{exp.company}</span>
                                            <span className="text-zinc-300 dark:text-zinc-700">•</span>
                                            <span className="text-zinc-500 bg-zinc-100 dark:bg-zinc-900 px-2 py-0.5 rounded text-xs">{exp.duration}</span>
                                        </div>
                                        {exp.description && <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">{exp.description}</p>}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </section>
                )}

                {/* EDUCATION SECTION */}
                {hasEducation && (
                    <section className="py-20 border-t border-zinc-200 dark:border-zinc-800/60 w-full">
                        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={staggerChildren}>
                            <motion.div variants={fadeUp} className="mb-10">
                                <h2 className="text-2xl font-bold tracking-tight flex items-center gap-3 text-zinc-800 dark:text-zinc-200">
                                    <GraduationCap size={24} className="text-indigo-500" /> Education
                                </h2>
                            </motion.div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {data.education.map((edu, i: number) => (
                                    <motion.div key={i} variants={fadeUp} className="p-6 bg-zinc-50 dark:bg-[#111116] border border-zinc-200 dark:border-zinc-800/80 rounded-xl hover:border-indigo-500/30 transition-colors">
                                        <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-1">{edu.degree}</h3>
                                        <p className="font-medium text-indigo-600 dark:text-indigo-400 text-sm mb-3">{edu.institution || edu.school}</p>
                                        <div className="flex items-center gap-2 text-xs font-semibold text-zinc-500">
                                            <span className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-2 py-1 rounded shadow-sm">{edu.duration}</span>
                                        </div>
                                        {edu.description && <p className="mt-4 text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">{edu.description}</p>}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </section>
                )}

                {/* PROJECTS SECTION */}
                {hasProjects && (
                    <section className="py-20 border-t border-zinc-200 dark:border-zinc-800/60 w-full">
                        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={staggerChildren}>
                            <motion.div variants={fadeUp} className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <h2 className="text-2xl font-bold tracking-tight text-zinc-800 dark:text-zinc-200 flex items-center gap-3">
                                    <Cpu size={24} className="text-indigo-500" /> Engineering Projects
                                </h2>
                            </motion.div>
                            <div className="grid grid-cols-1 gap-6">
                                {data.projects.map((project, i: number) => (
                                    <motion.div key={i} variants={fadeUp} className="group p-6 bg-zinc-50 dark:bg-[#111116] border border-zinc-200 dark:border-zinc-800/80 rounded-xl hover:border-indigo-500/50 transition-all flex flex-col md:flex-row gap-6">
                                        <div className="flex-1">
                                            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{project.title}</h3>
                                            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-6">{project.desc}</p>
                                            
                                            {project.tech && project.tech.length > 0 && (
                                                <div className="flex flex-wrap gap-2 mb-6">
                                                    {project.tech.map((tech: string, j: number) => (
                                                        <span key={j} className="px-2.5 py-1 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded text-xs font-medium text-zinc-600 dark:text-zinc-400">{tech}</span>
                                                    ))}
                                                </div>
                                            )}

                                            <div className="flex items-center gap-4 mt-auto">
                                                {project.github && (
                                                    <a href={formatUrl(project.github)} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                                        <Github size={16} /> Code
                                                    </a>
                                                )}
                                                {project.link && (
                                                    <a href={formatUrl(project.link)} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                                        <ExternalLink size={16} /> Live Demo
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </section>
                )}

                {/* FOOTER */}
                <footer className="py-8 border-t border-zinc-200 dark:border-zinc-800/60 flex flex-col md:flex-row items-center justify-between text-zinc-500 dark:text-zinc-400 text-sm font-medium mt-8 relative z-10">
                    <p suppressHydrationWarning>&copy; {new Date().getFullYear()} {data?.name}. Built securely.</p>
                    <div className="flex items-center gap-6 mt-4 md:mt-0">
                        {data?.email && <a href={`mailto:${data.email}`} className="hover:text-zinc-900 dark:hover:text-white transition-colors"><Mail size={18}/></a>}
                        {data?.socials?.github && <a href={formatUrl(data.socials.github)} target="_blank" rel="noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition-colors"><Github size={18}/></a>}
                        {data?.socials?.linkedin && <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition-colors"><Linkedin size={18}/></a>}
                        {data?.socials?.leetcode && <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noreferrer" className="hover:text-indigo-500 transition-colors"><LeetCodeIcon className="w-[18px] h-[18px]"/></a>}
                    </div>
                </footer>

            </main>
        </div>
    );
}
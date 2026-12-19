"use client";
import type { PortfolioData } from "@/types/portfolio";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Github, Linkedin, Download, BookOpen, Briefcase, GraduationCap, MapPin, Mail, LayoutDashboard, TerminalSquare } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon"; // Adjust path if needed
import { formatUrl } from "@/lib/utils";

export default function ScholarBaseTemplate({ data }: { data: PortfolioData }) {
    const customEase = [0.16, 1, 0.3, 1] as const;

    const fadeUp: Variants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: customEase } }
    };

    const staggerChildren: Variants = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const hasEducation = data?.education && data.education.length > 0;
    const hasExperience = data?.experience && data.experience.length > 0;
    const hasProjects = data?.projects && data.projects.length > 0;
    const hasSkills = data?.skills && data.skills.length > 0;

    return (
        <div className="min-h-screen bg-[#fafafa] dark:bg-[#0c0c0c] text-zinc-900 dark:text-zinc-100 font-serif selection:bg-rose-900/30">
            <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">

                {/*HEADER / HERO*/}
                <motion.header
                    initial="hidden" animate="show" variants={staggerChildren}
                    className="border-b-2 border-zinc-200 dark:border-zinc-800 pb-12 mb-12"
                >
                    <motion.div variants={fadeUp} className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2 text-zinc-900 dark:text-zinc-50">{data?.name || "Scholar Name"}</h1>
                            <p className="text-xl text-rose-700 dark:text-rose-400 font-medium font-sans uppercase tracking-wider text-sm">{data?.role || "Academic Researcher"}</p>
                        </div>

                        <div className="flex flex-col gap-2 text-sm font-sans text-zinc-600 dark:text-zinc-400">
                            {data?.location && <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {data.location}</div>}
                            {data?.email && <div className="flex items-center gap-2"><Mail className="w-4 h-4" /> {data.email}</div>}
                        </div>
                    </motion.div>

                    <motion.div variants={fadeUp} className="mt-8">
                        <div className="flex flex-wrap gap-4 font-sans text-sm">
                            {(data?.resumeUrl || data?.socials?.resume) && (
                                <a href={formatUrl(data.socials?.resume || data.resumeUrl || "")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 px-4 py-2 hover:bg-zinc-700 hover:text-white dark:hover:bg-white transition-colors rounded-sm shadow-sm">
                                    <Download className="w-4 h-4" /> Curriculum Vitae
                                </a>
                            )}
                            {data?.socials?.linkedin && (
                                <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-zinc-200 dark:bg-zinc-800 px-4 py-2 hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors rounded-sm text-zinc-800 dark:text-zinc-200">
                                    <Linkedin className="w-4 h-4" /> LinkedIn
                                </a>
                            )}
                            {data?.socials?.github && (
                                <a href={formatUrl(data.socials.github)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-zinc-200 dark:bg-zinc-800 px-4 py-2 hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors rounded-sm text-zinc-800 dark:text-zinc-200">
                                    <Github className="w-4 h-4" /> GitHub
                                </a>
                            )}
                            {data?.socials?.leetcode && (
                                <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-zinc-200 dark:bg-zinc-800 px-4 py-2 hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors rounded-sm text-zinc-800 dark:text-zinc-200">
                                    <LeetCodeIcon className="w-4 h-4" /> LeetCode
                                </a>
                            )}
                        </div>
                    </motion.div>
                </motion.header>

                <main className="space-y-16">
                    {/* BIO */}
                    {data?.bio && (
                        <motion.section initial="hidden" animate="show" variants={staggerChildren} className="prose prose-zinc dark:prose-invert max-w-none text-zinc-700 dark:text-zinc-300 text-lg leading-relaxed">
                            <motion.h2 variants={fadeUp} className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-4 border-b border-zinc-200 dark:border-zinc-800 pb-2 flex items-center gap-2"><BookOpen className="w-5 h-5 text-rose-700 dark:text-rose-400" /> Abstract</motion.h2>
                            <motion.p variants={fadeUp}>{data.bio}</motion.p>
                        </motion.section>
                    )}

                    {/* EDUCATION */}
                    {hasEducation && (
                        <motion.section initial="hidden" whileInView="show" viewport={{ once: true }} variants={staggerChildren}>
                            <motion.h2 variants={fadeUp} className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 border-b border-zinc-200 dark:border-zinc-800 pb-2 flex items-center gap-2"><GraduationCap className="w-5 h-5 text-rose-700 dark:text-rose-400" /> Education</motion.h2>
                            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zinc-200 dark:before:via-zinc-800 before:to-transparent">
                                {data.education.map((edu, i: number) => (
                                    <motion.div key={i} variants={fadeUp} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                        <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white dark:border-zinc-900 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                                            <GraduationCap className="w-4 h-4" />
                                        </div>
                                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white dark:bg-zinc-900/50 p-6 border border-zinc-200 dark:border-zinc-800 rounded shadow-sm hover:shadow-md transition-shadow">
                                            <div className="flex flex-col mb-1">
                                                <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{edu.degree}</h3>
                                                <span className="text-xs font-sans text-rose-700 dark:text-rose-400 uppercase tracking-wider font-semibold">{edu.duration || "N/A"}</span>
                                            </div>
                                            <p className="text-zinc-700 dark:text-zinc-300 italic mb-2">{edu.school || edu.institution}</p>
                                            {edu.description && <p className="text-sm text-zinc-600 dark:text-zinc-400 font-sans leading-relaxed">{edu.description}</p>}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.section>
                    )}

                    {/* EXPERIENCE */}
                    {hasExperience && (
                        <motion.section initial="hidden" whileInView="show" viewport={{ once: true }} variants={staggerChildren}>
                            <motion.h2 variants={fadeUp} className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 border-b border-zinc-200 dark:border-zinc-800 pb-2 flex items-center gap-2"><Briefcase className="w-5 h-5 text-rose-700 dark:text-rose-400" /> Experience</motion.h2>
                            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zinc-200 dark:before:via-zinc-800 before:to-transparent">
                                {data.experience.map((exp, i: number) => (
                                    <motion.div key={i} variants={fadeUp} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                        <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white dark:border-zinc-900 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                                            <Briefcase className="w-4 h-4" />
                                        </div>
                                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white dark:bg-zinc-900/50 p-6 border border-zinc-200 dark:border-zinc-800 rounded shadow-sm hover:shadow-md transition-shadow">
                                            <div className="flex flex-col mb-1">
                                                <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{exp.role}</h3>
                                                <span className="text-xs font-sans text-rose-700 dark:text-rose-400 uppercase tracking-wider font-semibold">{exp.duration || "N/A"}</span>
                                            </div>
                                            <p className="text-zinc-800 dark:text-zinc-200 font-medium mb-3">{exp.company}</p>
                                            {exp.description && <p className="text-sm text-zinc-600 dark:text-zinc-400 font-sans leading-relaxed">{exp.description}</p>}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.section>
                    )}

                    {/* PROJECTS / PUBLICATIONS */}
                    {hasProjects && (
                        <motion.section initial="hidden" whileInView="show" viewport={{ once: true }} variants={staggerChildren}>
                            <motion.h2 variants={fadeUp} className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 border-b border-zinc-200 dark:border-zinc-800 pb-2 flex items-center gap-2"><LayoutDashboard className="w-5 h-5 text-rose-700 dark:text-rose-400" /> Selected Works</motion.h2>
                            <div className="space-y-6">
                                {data.projects.map((project, i: number) => (
                                    <motion.div key={i} variants={fadeUp} className="p-6 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors rounded-sm shadow-sm">
                                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                                            <div>
                                                <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-rose-700 transition-colors">{project.title}</h3>
                                                {project.desc && <p className="text-zinc-600 dark:text-zinc-400 font-sans text-sm leading-relaxed mt-2">{project.desc}</p>}
                                            </div>
                                            <div className="flex gap-2 shrink-0 mt-4 md:mt-0">
                                                {project.github && (
                                                    <a href={formatUrl(project.github)} target="_blank" rel="noopener noreferrer" className="p-2 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-rose-700 dark:hover:text-rose-400 transition-colors rounded">
                                                        <Github className="w-4 h-4" />
                                                    </a>
                                                )}
                                                {project.link && (
                                                    <a href={formatUrl(project.link)} target="_blank" rel="noopener noreferrer" className="font-sans text-sm border border-zinc-200 dark:border-zinc-700 px-4 py-2 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap rounded">
                                                        View Details
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                        {project.tech && project.tech.length > 0 && (
                                            <div className="flex flex-wrap gap-2 mt-5">
                                                {project.tech.map((tech: string, j: number) => (
                                                    <span key={j} className="text-xs font-sans text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800/80 px-2 py-1 rounded">
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.section>
                    )}

                    {/* SKILLS */}
                    {hasSkills && (
                        <motion.section initial="hidden" whileInView="show" viewport={{ once: true }} variants={staggerChildren}>
                            <motion.h2 variants={fadeUp} className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 border-b border-zinc-200 dark:border-zinc-800 pb-2 flex items-center gap-2"><TerminalSquare className="w-5 h-5 text-rose-700 dark:text-rose-400"/> Technical Proficiencies</motion.h2>
                            <motion.div variants={fadeUp} className="flex flex-wrap gap-2 font-sans text-sm">
                                {data.skills.map((skill: string, idx: number) => (
                                   <span key={idx} className="border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 rounded-sm bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 shadow-sm">{skill}</span>
                                ))}
                            </motion.div>
                        </motion.section>
                    )}
                </main>

                <footer className="mt-24 pt-8 border-t border-zinc-200 dark:border-zinc-800 text-center font-sans text-sm text-zinc-500 dark:text-zinc-500">
                    <p suppressHydrationWarning>© {new Date().getFullYear()} {data?.name}. All rights reserved.</p>
                </footer>
            </div>
        </div>
    );
}
"use client";
import type { PortfolioData } from "@/types/portfolio";

import React from "react";
import { motion } from "framer-motion";
import StudentNavbar from "../portfolio-templates/shared/StudentNavbar";
import StudentProjectCard from "../portfolio-templates/shared/StudentProjectCard";
import EducationSection from "../portfolio-templates/shared/EducationSection";
import { ArrowUpRight, CheckCircle2, BookOpen, Briefcase, Github } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function StudentBootcampTemplate({ data }: { data: PortfolioData }) {
    const customEase = [0.22, 1, 0.36, 1] as const;

    const slideUp = {
        hidden: { opacity: 0, y: 40 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: customEase } }
    };

    const stagger = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.12 } }
    };

    return (
        <div className="min-h-screen bg-[#FDFDFD] dark:bg-[#0A0A0A] text-zinc-900 dark:text-zinc-50 font-sans selection:bg-emerald-500/30 overflow-x-hidden">

            <StudentNavbar
                name={data?.name}
                resumeUrl={data?.socials?.resume || data?.resumeUrl}
                githubUrl={data?.socials?.github}
                linkedinUrl={data?.socials?.linkedin}
                leetcodeUrl={data?.socials?.leetcode}
            />

            {/* Refined subtle grid background */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.04] dark:opacity-[0.06] z-0"
                style={{ backgroundImage: 'linear-gradient(to right, #888 1px, transparent 1px), linear-gradient(to bottom, #888 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
            <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-emerald-500/5 to-transparent pointer-events-none" />

            <main className="pt-32 pb-20 px-6 sm:px-12 max-w-6xl mx-auto w-full relative z-10">

                {/* HERO SECTION */}
                <section className="min-h-[60vh] flex flex-col justify-center py-20 relative">
                    <motion.div variants={stagger} initial="hidden" animate="show" className="max-w-4xl">

                        <motion.div variants={slideUp} className="mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-800 dark:text-emerald-400 text-xs font-bold tracking-wide border border-emerald-200/50 dark:border-emerald-800/30 shadow-sm">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            Recently Graduated / Actively Interviewing
                        </motion.div>

                        <motion.h1 variants={slideUp} className="text-5xl md:text-7xl lg:text-[5rem] font-bold tracking-tight leading-[1.05] mb-8 text-zinc-900 dark:text-white">
                            Hi, I&apos;m {data?.name ? data.name.split(' ')[0] : 'a Developer'}.<br />
                            <span className="text-zinc-400 dark:text-zinc-600 font-medium">I transform complex problems into clean code.</span>
                        </motion.h1>

                        {data?.bio && (
                            <motion.p variants={slideUp} className="text-xl md:text-2xl text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl mb-12 font-medium">
                                {data.bio}
                            </motion.p>
                        )}

                        <motion.div variants={slideUp} className="flex flex-wrap gap-4">
                            {data?.email && (
                                <a href={`mailto:${data.email}`} className="px-8 py-4 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-sm font-bold rounded-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2 shadow-lg shadow-zinc-900/10 dark:shadow-white/10">
                                    Get in touch <ArrowUpRight size={18} />
                                </a>
                            )}
                            {data?.socials?.github && (
                                <a href={data.socials.github} target="_blank" rel="noreferrer" className="px-8 py-4 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-800 text-sm font-bold rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors shadow-sm flex items-center gap-2">
                                    <Github size={18} /> View GitHub
                                </a>
                            )}
                        </motion.div>

                    </motion.div>
                </section>

                {/* PROJECTS SECTION */}
                {data?.projects && data.projects.length > 0 && (
                    <section id="projects" className="py-24 border-t border-zinc-200 dark:border-zinc-800/50 relative z-10 w-full">
                        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
                            <motion.div variants={slideUp} className="mb-12">
                                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3 text-zinc-900 dark:text-white">Capstone & Core Projects</h2>
                                <p className="text-zinc-500 dark:text-zinc-400 text-lg">Full-stack applications built from scratch.</p>
                            </motion.div>

                            <div className="flex flex-col gap-12 w-full">
                                {data.projects.map((project, i: number) => (
                                    <StudentProjectCard key={i} project={project} index={i} />
                                ))}
                            </div>
                        </motion.div>
                    </section>
                )}

                {/* EXPERIENCE SECTION */}
                {data?.experience && data.experience.length > 0 && (
                    <section className="py-24 border-t border-zinc-200 dark:border-zinc-800/50 relative z-10 w-full">
                        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
                            <motion.div variants={slideUp} className="mb-12">
                                <h2 className="text-3xl md:text-4xl font-bold tracking-tight flex items-center gap-3 text-zinc-900 dark:text-white">
                                    <Briefcase className="text-emerald-500" size={32} /> Experience
                                </h2>
                                <p className="text-zinc-500 dark:text-zinc-400 mt-3 text-lg">Professional roles and software internships.</p>
                            </motion.div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                                {data.experience.map((exp, i: number) => (
                                    <motion.div key={i} variants={slideUp} className="p-8 rounded-2xl bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800/80 shadow-sm hover:shadow-md transition-shadow group">
                                        <div className="flex flex-col mb-4">
                                            <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">{exp.role}</h3>
                                            <div className="flex items-center gap-3 mt-2">
                                                <span className="text-emerald-600 dark:text-emerald-500 font-medium">{exp.company}</span>
                                                <span className="w-1.5 h-1.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                                                <span className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800/80 px-3 py-1 rounded-full">{exp.duration}</span>
                                            </div>
                                        </div>
                                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{exp.description}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </section>
                )}

                {/* INTENSIVE SKILLS GRID */}
                {data?.skills && data.skills.length > 0 && (
                    <section className="py-24 border-t border-zinc-200 dark:border-zinc-800/50 relative z-10 w-full">
                        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
                            <motion.div variants={slideUp} className="mb-12">
                                <h2 className="text-3xl md:text-4xl font-bold tracking-tight flex items-center gap-3 text-zinc-900 dark:text-white">
                                    <BookOpen className="text-emerald-500" size={32} /> Technical Arsenal
                                </h2>
                                <p className="text-zinc-500 dark:text-zinc-400 mt-3 text-lg">Technologies mastered through 1000+ hours of hands-on coding.</p>
                            </motion.div>

                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full">
                                {data.skills.map((skill: string, i: number) => (
                                    <motion.div
                                        key={i} variants={slideUp}
                                        className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-[#111] border border-zinc-200 dark:border-zinc-800 shadow-sm hover:border-emerald-500/50 dark:hover:border-emerald-500/50 hover:-translate-y-1 transition-all group"
                                    >
                                        <CheckCircle2 size={18} className="text-zinc-300 dark:text-zinc-700 group-hover:text-emerald-500 transition-colors shrink-0" />
                                        <span className="font-semibold text-zinc-700 dark:text-zinc-200 text-sm">{skill}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </section>
                )}

                {/* EDUCATION SECTION */}
                {data?.education && data.education.length > 0 && (
                    <div className="py-12 border-t border-zinc-200 dark:border-zinc-800/50">
                        <EducationSection education={data.education} />
                    </div>
                )}

                {/* FOOTER */}
                <footer className="py-12 border-t border-zinc-200 dark:border-zinc-800/50 flex flex-col md:flex-row items-center justify-between gap-6 text-zinc-500 dark:text-zinc-400 text-sm font-medium mt-10 relative z-10">
                    <p suppressHydrationWarning>© {new Date().getFullYear()} {data?.name || "Developer"}. Available for work.</p>
                    <div className="flex flex-wrap items-center justify-center gap-6">
                        {data?.socials?.github && (
                            <a href={data.socials.github} target="_blank" rel="noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition-colors flex items-center gap-2">
                                <Github size={18} /> GitHub
                            </a>
                        )}
                        {data?.socials?.linkedin && (
                            <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition-colors flex items-center gap-2">
                                LinkedIn
                            </a>
                        )}
                        {data?.socials?.leetcode && (
                            <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition-colors flex items-center gap-2">
                                <span className="w-5 h-5 flex items-center justify-center"><LeetCodeIcon className="w-full h-full fill-current" /></span> LeetCode
                            </a>
                        )}
                    </div>
                </footer>

            </main>
        </div>
    );
}
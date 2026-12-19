"use client";
import type { PortfolioData } from "@/types/portfolio";

import React from "react";
import { motion } from "framer-motion";
import StudentNavbar from "../portfolio-templates/shared/StudentNavbar";
import StudentProjectCard from "../portfolio-templates/shared/StudentProjectCard";
import EducationSection from "../portfolio-templates/shared/EducationSection";
import { Terminal, Award, Zap, Code, Github } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function StudentHackathonTemplate({ data }: { data: PortfolioData }) {
    const customEase = [0.16, 1, 0.3, 1] as const;

    const fadeUp = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: customEase } }
    };

    const staggerChildren = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    // Check if any project is a hackathon project
    const projects = data?.projects?.map((p, i: number) => ({
        ...p,
        isHackathonWinner: i === 0 || p.title.toLowerCase().includes("hackathon"),
        award: i === 0 ? "1st Place Overall" : (p.title.toLowerCase().includes("hackathon") ? "Best UI/UX" : undefined)
    })) || [];

    return (
        <div className="min-h-screen bg-white dark:bg-[#050505] text-zinc-900 dark:text-zinc-50 font-sans selection:bg-violet-500/30 overflow-x-hidden">

            <StudentNavbar
                name={data?.name}
                resumeUrl={data?.socials?.resume || data?.resumeUrl}
                githubUrl={data?.socials?.github}
                linkedinUrl={data?.socials?.linkedin}
                leetcodeUrl={data?.socials?.leetcode}
            />

            <main className="pt-32 pb-20 px-6 max-w-5xl mx-auto w-full relative">

                {/* HERO SECTION */}
                <section className="min-h-[70vh] flex flex-col justify-center relative">
                    {/* Deep Space Hacker Background Decoration */}
                    <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-violet-600/10 dark:bg-violet-600/20 blur-[120px] rounded-full pointer-events-none -z-10" />
                    <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />

                    <motion.div variants={staggerChildren} initial="hidden" animate="show" className="max-w-3xl relative z-10">
                        <motion.div variants={fadeUp} className="mb-6 flex flex-wrap items-center gap-3">
                            {data?.role && (
                                <span className="px-4 py-1.5 flex items-center gap-2 rounded-full border border-violet-200 dark:border-violet-500/30 bg-violet-50/50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300 text-xs font-black tracking-widest uppercase backdrop-blur-sm shadow-[0_0_20px_rgba(139,92,246,0.1)]">
                                    <Zap size={14} className="animate-pulse text-violet-500" /> {data.role}
                                </span>
                            )}
                            <span className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400 text-sm font-medium">
                                <Terminal size={14} /> System.Ready
                            </span>
                        </motion.div>

                        <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl lg:text-[5.5rem] font-extrabold tracking-tighter leading-[1.05] mb-8 text-zinc-900 dark:text-white">
                            Building things that <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-400 dark:to-indigo-400 drop-shadow-sm">actually scale.</span>
                        </motion.h1>

                        {data?.bio && (
                            <motion.p variants={fadeUp} className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium max-w-2xl mb-12">
                                {data.bio}
                            </motion.p>
                        )}

                        <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-x-8 gap-y-4 text-zinc-600 dark:text-zinc-300 text-sm font-bold">
                            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10">
                                <Award className="text-yellow-500" size={18} /> 3x Hackathon Winner
                            </div>
                            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10">
                                <Code className="text-blue-500" size={18} /> Open Source Contributor
                            </div>
                        </motion.div>
                    </motion.div>
                </section>

                {/* PROJECTS SECTION */}
                {projects.length > 0 && (
                    <section id="projects" className="py-24 relative z-10">
                        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={staggerChildren}>
                            <motion.div variants={fadeUp} className="mb-12 flex items-center gap-4">
                                <div className="h-8 w-2 bg-violet-500 rounded-full" />
                                <div>
                                    <h2 className="text-3xl font-bold tracking-tight mb-1">Featured Builds</h2>
                                    <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">Projects built during 48-hour sprints and late night sessions.</p>
                                </div>
                            </motion.div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
                                {projects.map((project, i: number) => (
                                    <StudentProjectCard key={i} project={project} index={i} />
                                ))}
                            </div>
                        </motion.div>
                    </section>
                )}

                {/* EXPERIENCE SECTION */}
                {data?.experience && data.experience.length > 0 && (
                    <section className="py-24 border-t border-zinc-200 dark:border-zinc-800/50 relative z-10">
                        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={staggerChildren}>
                            <motion.div variants={fadeUp} className="mb-12 flex items-center gap-4">
                                <div className="h-8 w-2 bg-indigo-500 rounded-full" />
                                <div>
                                    <h2 className="text-3xl font-bold tracking-tight mb-1">Experience</h2>
                                    <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">Professional trajectory and internships.</p>
                                </div>
                            </motion.div>
                            
                            <div className="space-y-8 pl-4 md:pl-8 border-l-2 border-zinc-200 dark:border-zinc-800">
                                {data.experience.map((exp, i: number) => (
                                    <motion.div key={i} variants={fadeUp} className="relative group">
                                        {/* Glowing Node on the timeline */}
                                        <div className="absolute -left-[21px] md:-left-[37px] top-1.5 w-4 h-4 rounded-full bg-white dark:bg-zinc-900 border-2 border-indigo-500 group-hover:bg-indigo-500 transition-colors shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
                                        
                                        <div className="bg-zinc-50 dark:bg-white/[0.02] border border-zinc-200 dark:border-white/5 rounded-2xl p-6 hover:border-indigo-500/50 transition-colors">
                                            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{exp.role}</h3>
                                            <div className="flex flex-wrap items-center gap-2 mt-2 mb-4">
                                                <span className="text-indigo-600 dark:text-indigo-400 font-semibold">{exp.company}</span>
                                                <span className="text-zinc-300 dark:text-zinc-700 hidden sm:inline">•</span>
                                                <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 bg-zinc-200 dark:bg-zinc-800 px-3 py-1 rounded-full">{exp.duration}</span>
                                            </div>
                                            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">{exp.description}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </section>
                )}

                {/* SKILLS SECTION */}
                {data?.skills && data.skills.length > 0 && (
                    <section className="py-24 border-t border-zinc-200 dark:border-zinc-800/50 relative z-10">
                        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={staggerChildren}>
                            <motion.div variants={fadeUp} className="mb-12 flex items-center gap-4">
                                <div className="h-8 w-2 bg-violet-500 rounded-full" />
                                <h2 className="text-3xl font-bold tracking-tight">Tech Stack</h2>
                            </motion.div>
                            <div className="flex flex-wrap gap-3">
                                {data.skills.map((skill: string, i: number) => (
                                    <motion.span
                                        key={i} variants={fadeUp}
                                        className="px-5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 text-sm font-bold text-zinc-700 dark:text-zinc-300 hover:scale-105 hover:border-violet-500/50 hover:text-violet-600 dark:hover:text-violet-400 transition-all cursor-default shadow-sm backdrop-blur-sm"
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    </section>
                )}

                {/* EDUCATION SECTION using Shared Component */}
                {data?.education && data.education.length > 0 && (
                    <div className="py-12 border-t border-zinc-200 dark:border-zinc-800/50">
                        <EducationSection education={data.education} />
                    </div>
                )}

                {/* FOOTER */}
                <footer className="py-12 border-t border-zinc-200 dark:border-zinc-800/50 flex flex-col md:flex-row items-center justify-between gap-6 text-zinc-500 dark:text-zinc-400 text-sm font-medium mt-12 relative z-10">
                    <p suppressHydrationWarning>© {new Date().getFullYear()} {data?.name || "Developer"}. Built with precision.</p>
                    <div className="flex items-center gap-6">
                        {data?.socials?.github && (
                            <a href={data.socials.github} target="_blank" rel="noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition-colors flex items-center gap-2">
                                <Github size={18} /> GitHub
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
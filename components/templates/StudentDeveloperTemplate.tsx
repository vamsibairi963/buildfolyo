"use client";

import React from "react";
import { motion } from "framer-motion";
import StudentNavbar from "../portfolio-templates/shared/StudentNavbar";
import StudentProjectCard from "../portfolio-templates/shared/StudentProjectCard";
import EducationSection from "../portfolio-templates/shared/EducationSection";
import { TerminalSquare, Send, Cpu, LayoutDashboard, Database } from "lucide-react";

export default function StudentDeveloperTemplate({ data }: { data: any }) {
    const customEase = [0.25, 1, 0.5, 1] as any;

    const fadeUp = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: customEase } }
    };

    const staggerChildren = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    return (
        <div className="min-h-screen bg-white dark:bg-[#07070A] text-zinc-900 dark:text-zinc-50 font-sans selection:bg-indigo-500/30 overflow-x-hidden">

            <StudentNavbar
                name={data.name}
                resumeUrl={data.socials?.resume || data.resumeUrl}
                githubUrl={data.socials?.github}
                linkedinUrl={data.socials?.linkedin}
                leetcodeUrl={data.socials?.leetcode}
            />

            {/* Subtle grid pattern background */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.02] dark:opacity-[0.04] z-0"
                style={{ backgroundImage: 'linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

            <main className="pt-32 pb-20 px-6 max-w-5xl mx-auto w-full relative z-10">

                {/* HERO SECTION */}
                <section className="min-h-[60vh] flex flex-col justify-center py-10">
                    <motion.div variants={staggerChildren} initial="hidden" animate="show" className="max-w-3xl">

                        <motion.div variants={fadeUp} className="mb-6 flex items-center gap-3">
                            <span className="px-4 py-1.5 flex items-center gap-2 rounded bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-400 text-xs font-bold tracking-widest uppercase border border-indigo-200 dark:border-indigo-800/50 will-change-transform shadow-sm">
                                <TerminalSquare size={14} /> Software Engineer
                            </span>
                        </motion.div>

                        <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl lg:text-[5rem] font-bold tracking-tight leading-[1.05] mb-6 text-zinc-900 dark:text-white will-change-transform will-change-opacity">
                            {data.name}
                        </motion.h1>

                        <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl text-zinc-500 dark:text-zinc-400 font-medium tracking-tight mb-8 will-change-transform will-change-opacity">
                            building reliable systems and intuitive interfaces.
                        </motion.h2>

                        <motion.p variants={fadeUp} className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed font-normal max-w-2xl mb-10 will-change-transform will-change-opacity">
                            {data.bio || "I'm a computer science student specializing in full-stack development. I enjoy tackling complex problems, optimizing performance, and writing clean, maintainable code."}
                        </motion.p>

                        <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4 will-change-transform will-change-opacity">
                            {data.socials?.resume || data.resumeUrl ? (
                                <a href={data.socials?.resume || data.resumeUrl} className="px-6 py-3 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 hover:shadow-lg transition-all flex items-center gap-2">
                                    View Resume
                                </a>
                            ) : null}
                            <a href={`mailto:${data.email}`} className="px-6 py-3 bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-800 text-sm font-semibold rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors flex items-center gap-2">
                                <Send size={16} /> Contact Me
                            </a>
                        </motion.div>

                    </motion.div>
                </section>

                {/* DOMAIN EXPERTISE (SKILLS) */}
                <section className="py-20 border-t border-zinc-200 dark:border-zinc-800/60 relative z-10 w-full">
                    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={staggerChildren}>
                        <motion.div variants={fadeUp} className="mb-10">
                            <h2 className="text-2xl font-bold tracking-tight flex items-center gap-3 text-zinc-800 dark:text-zinc-200">
                                Technical Proficiencies
                            </h2>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
                            {/* Categorized Skills Mockup */}
                            <div className="p-6 bg-zinc-50 dark:bg-[#111116] border border-zinc-200 dark:border-zinc-800/80 rounded-xl flex flex-col gap-4">
                                <div className="flex items-center gap-3 text-indigo-600 dark:text-indigo-400 font-bold mb-2">
                                    <LayoutDashboard size={20} /> Frontend & UI
                                </div>
                                <div className="flex flex-wrap gap-2 text-sm text-zinc-600 dark:text-zinc-400 font-medium">
                                    {data.skills?.filter((s: string) => ["React", "Next.js", "TypeScript", "Tailwind", "HTML", "CSS"].includes(s)).map((skill: string, i: number) => (
                                        <span key={i} className="px-3 py-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-md shadow-sm">{skill}</span>
                                    ))}
                                    {/* Fallback if no specific frontend skills matched */}
                                    {data.skills?.slice(0, 4).map((skill: string, i: number) => (
                                        <span key={i} className="px-3 py-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-md shadow-sm">{skill}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="p-6 bg-zinc-50 dark:bg-[#111116] border border-zinc-200 dark:border-zinc-800/80 rounded-xl flex flex-col gap-4">
                                <div className="flex items-center gap-3 text-indigo-600 dark:text-indigo-400 font-bold mb-2">
                                    <Database size={20} /> Backend & Systems
                                </div>
                                <div className="flex flex-wrap gap-2 text-sm text-zinc-600 dark:text-zinc-400 font-medium">
                                    {data.skills?.slice(4, 8).map((skill: string, i: number) => (
                                        <span key={i} className="px-3 py-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-md shadow-sm">{skill}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </section>

                {/* PROJECTS SECTION */}
                <section id="projects" className="py-20 border-t border-zinc-200 dark:border-zinc-800/60 relative z-10 w-full">
                    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={staggerChildren}>
                        <motion.div variants={fadeUp} className="mb-10 flex items-center justify-between">
                            <h2 className="text-2xl font-bold tracking-tight text-zinc-800 dark:text-zinc-200 flex items-center gap-3">
                                <Cpu size={24} className="text-zinc-400" /> Engineering Projects
                            </h2>
                            {data.socials?.github && (
                                <a href={data.socials.github} className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                                    View full repository &rarr;
                                </a>
                            )}
                        </motion.div>

                        <div className="flex flex-col gap-6 w-full max-w-4xl">
                            {data.projects?.map((project: any, i: number) => (
                                <StudentProjectCard key={i} project={project} index={i} />
                            ))}
                        </div>
                    </motion.div>
                </section>

                {/* EDUCATION SECTION */}
                <EducationSection education={data.education || []} />

                {/* FOOTER */}
                <footer className="py-8 border-t border-zinc-200 dark:border-zinc-800/60 flex flex-col md:flex-row items-center justify-between text-zinc-500 dark:text-zinc-400 text-sm font-medium mt-8 relative z-10">
                    <p>{data.name} &copy; {new Date().getFullYear()}</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href={`mailto:${data.email}`} className="hover:text-zinc-900 dark:hover:text-white transition-colors">Email</a>
                        {data.socials?.github && <a href={data.socials.github} className="hover:text-zinc-900 dark:hover:text-white transition-colors">GitHub</a>}
                        {data.socials?.linkedin && <a href={data.socials.linkedin} className="hover:text-zinc-900 dark:hover:text-white transition-colors">LinkedIn</a>}
                    </div>
                </footer>

            </main>
        </div>
    );
}

"use client";

import React from "react";
import { motion } from "framer-motion";
import StudentNavbar from "../portfolio-templates/shared/StudentNavbar";
import StudentProjectCard from "../portfolio-templates/shared/StudentProjectCard";
import EducationSection from "../portfolio-templates/shared/EducationSection";
import { ArrowUpRight, CheckCircle2, BookOpen } from "lucide-react";

export default function StudentBootcampTemplate({ data }: { data: any }) {
    const customEase = [0.22, 1, 0.36, 1] as any; // Brisk ease

    const slideUp = {
        hidden: { opacity: 0, y: 40 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: customEase } }
    };

    const stagger = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.12 } }
    };

    return (
        <div className="min-h-screen bg-[#FDFDFD] dark:bg-[#0C0C0C] text-zinc-900 dark:text-zinc-50 font-sans selection:bg-emerald-500/30 overflow-x-hidden">

            <StudentNavbar
                name={data.name}
                resumeUrl={data.socials?.resume || data.resumeUrl}
                githubUrl={data.socials?.github}
                linkedinUrl={data.socials?.linkedin}
                leetcodeUrl={data.socials?.leetcode}
            />

            {/* Subtle grid background for the "bootcamp/learning" vibe */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05] z-0"
                style={{ backgroundImage: 'linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

            <main className="pt-32 pb-20 px-6 sm:px-12 max-w-6xl mx-auto w-full relative z-10">

                {/* HERO SECTION */}
                <section className="min-h-[60vh] flex flex-col justify-center py-20">
                    <motion.div variants={stagger} initial="hidden" animate="show" className="max-w-4xl">

                        <motion.div variants={slideUp} className="mb-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-400 text-xs font-bold tracking-wide border border-emerald-200 dark:border-emerald-800/50 will-change-transform opacity-0">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            Recently Graduated / Actively Interviewing
                        </motion.div>

                        <motion.h1 variants={slideUp} className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-8 text-zinc-900 dark:text-white will-change-transform will-change-opacity">
                            Hi, I'm {data.name ? data.name.split(' ')[0] : 'a Developer'}.<br />
                            <span className="text-zinc-400 dark:text-zinc-500 font-medium">I transform complex problems into clean code.</span>
                        </motion.h1>

                        <motion.p variants={slideUp} className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl mb-10 font-medium will-change-transform will-change-opacity">
                            {data.bio || `I'm a passionate ${data.role} who recently completed an intensive coding bootcamp. I specialize in full-stack web development and am eager to contribute to a collaborative engineering team.`}
                        </motion.p>

                        <motion.div variants={slideUp} className="flex flex-wrap gap-4 will-change-transform will-change-opacity">
                            <a href={`mailto:${data.email}`} className="px-6 py-3 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-bold rounded-xl hover:scale-105 transition-transform flex items-center gap-2 shadow-sm">
                                Get in touch <ArrowUpRight size={16} />
                            </a>
                            {data.socials?.github && (
                                <a href={data.socials.github} target="_blank" rel="noreferrer" className="px-6 py-3 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-800 text-sm font-bold rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors shadow-sm">
                                    View GitHub
                                </a>
                            )}
                        </motion.div>

                    </motion.div>
                </section>

                {/* INTENSIVE SKILLS GRID */}
                <section className="py-20 border-t border-zinc-200 dark:border-zinc-800 relative z-10 w-full">
                    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
                        <motion.div variants={slideUp} className="mb-10">
                            <h2 className="text-2xl font-bold tracking-tight flex items-center gap-3">
                                <BookOpen className="text-emerald-500" size={24} /> Technical Arsenal
                            </h2>
                            <p className="text-zinc-500 dark:text-zinc-400 mt-2">Technologies mastered through 1000+ hours of hands-on coding.</p>
                        </motion.div>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full">
                            {data.skills?.map((skill: string, i: number) => (
                                <motion.div
                                    key={i} variants={slideUp}
                                    className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-sm will-change-transform will-change-opacity"
                                >
                                    <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />
                                    <span className="font-semibold text-zinc-700 dark:text-zinc-300 text-sm">{skill}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </section>

                {/* PROJECTS SECTION */}
                <section id="projects" className="py-20 border-t border-zinc-200 dark:border-zinc-800 relative z-10 w-full">
                    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
                        <motion.div variants={slideUp} className="mb-12">
                            <h2 className="text-3xl font-bold tracking-tight mb-2">Capstone & Core Projects</h2>
                            <p className="text-zinc-500 dark:text-zinc-400">Full-stack applications built from scratch.</p>
                        </motion.div>

                        <div className="flex flex-col gap-8 w-full">
                            {data.projects?.map((project: any, i: number) => (
                                <StudentProjectCard key={i} project={project} index={i} />
                            ))}
                        </div>
                    </motion.div>
                </section>

                {/* EDUCATION SECTION */}
                <EducationSection education={data.education || []} />

                {/* FOOTER */}
                <footer className="py-10 border-t border-zinc-200 dark:border-zinc-800/50 flex flex-col md:flex-row items-center justify-between text-zinc-500 dark:text-zinc-400 text-sm font-medium mt-10 relative z-10">
                    <p>© {new Date().getFullYear()} {data.name}. Available for work.</p>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        {data.socials?.github && <a href={data.socials.github} className="hover:text-zinc-900 dark:hover:text-white transition-colors">GitHub</a>}
                        {data.socials?.linkedin && <a href={data.socials.linkedin} className="hover:text-zinc-900 dark:hover:text-white transition-colors">LinkedIn</a>}
                    </div>
                </footer>

            </main>
        </div>
    );
}

"use client";

import React from "react";
import { motion } from "framer-motion";
import StudentNavbar from "../portfolio-templates/shared/StudentNavbar";
import StudentProjectCard from "../portfolio-templates/shared/StudentProjectCard";
import EducationSection from "../portfolio-templates/shared/EducationSection";
import { Terminal, Award, Zap, Code } from "lucide-react";

export default function StudentHackathonTemplate({ data }: { data: any }) {
    const customEase = [0.16, 1, 0.3, 1] as any;

    const fadeUp = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: customEase } }
    };

    const staggerChildren = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    // Check if any project is a hackathon project
    const projects = data.projects?.map((p: any, i: number) => ({
        ...p,
        isHackathonWinner: i === 0 || p.title.toLowerCase().includes("hackathon"),
        award: i === 0 ? "1st Place Overall" : (p.title.toLowerCase().includes("hackathon") ? "Best UI/UX" : undefined)
    })) || [];

    return (
        <div className="min-h-screen bg-white dark:bg-[#0A0A0A] text-zinc-900 dark:text-zinc-50 font-sans selection:bg-violet-500/30 overflow-x-hidden">

            <StudentNavbar
                name={data.name}
                resumeUrl={data.socials?.resume || data.resumeUrl}
                githubUrl={data.socials?.github}
                linkedinUrl={data.socials?.linkedin}
                leetcodeUrl={data.socials?.leetcode}
            />

            <main className="pt-32 pb-20 px-6 max-w-5xl mx-auto w-full">

                {/* HERO SECTION */}
                <section className="min-h-[70vh] flex flex-col justify-center relative">
                    <motion.div variants={staggerChildren} initial="hidden" animate="show" className="max-w-3xl relative z-10">

                        <motion.div variants={fadeUp} className="mb-6 flex items-center gap-3">
                            <span className="px-3 py-1 flex items-center gap-2 rounded-full border border-violet-200 dark:border-violet-900/50 bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-400 text-xs font-bold tracking-widest uppercase will-change-transform">
                                <Zap size={14} className="animate-pulse" /> {data.role}
                            </span>
                            <span className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400 text-sm font-medium">
                                <Terminal size={14} /> available for internships
                            </span>
                        </motion.div>

                        <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl lg:text-[5.5rem] font-extrabold tracking-tighter leading-[1.05] mb-8 text-zinc-900 dark:text-white will-change-transform will-change-opacity">
                            Building things that <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-400 dark:to-indigo-400">actually scale.</span>
                        </motion.h1>

                        <motion.p variants={fadeUp} className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium max-w-2xl mb-12 will-change-transform will-change-opacity">
                            {data.bio}
                        </motion.p>

                        <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-x-8 gap-y-4 text-zinc-500 dark:text-zinc-400 text-sm font-medium will-change-transform will-change-opacity">
                            <div className="flex items-center gap-2">
                                <Award className="text-yellow-500" size={18} /> 3x Hackathon Winner
                            </div>
                            <div className="flex items-center gap-2">
                                <Code className="text-blue-500" size={18} /> Open Source Contributor
                            </div>
                        </motion.div>

                    </motion.div>

                    {/* Subtle background decoration */}
                    <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-violet-600/5 dark:bg-violet-500/10 blur-[100px] rounded-full pointer-events-none -z-10" />
                </section>

                {/* PROJECTS SECTION */}
                <section id="projects" className="py-24 border-t border-zinc-200 dark:border-zinc-800/50 relative z-10">
                    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={staggerChildren}>
                        <motion.div variants={fadeUp} className="mb-12">
                            <h2 className="text-3xl font-bold tracking-tight mb-4">Featured Builds</h2>
                            <p className="text-zinc-500 dark:text-zinc-400">Projects built during 48-hour sprints and late night sessions.</p>
                        </motion.div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
                            {projects.map((project: any, i: number) => (
                                <StudentProjectCard key={i} project={project} index={i} />
                            ))}
                        </div>
                    </motion.div>
                </section>

                {/* SKILLS SECTION */}
                <section className="py-24 border-t border-zinc-200 dark:border-zinc-800/50 relative z-10">
                    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={staggerChildren}>
                        <motion.h2 variants={fadeUp} className="text-3xl font-bold tracking-tight mb-12">Tech Stack</motion.h2>
                        <div className="flex flex-wrap gap-3">
                            {data.skills?.map((skill: string, i: number) => (
                                <motion.span
                                    key={i} variants={fadeUp}
                                    className="px-5 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm font-bold text-zinc-700 dark:text-zinc-300 hover:scale-105 transition-transform cursor-default will-change-transform will-change-opacity"
                                >
                                    {skill}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>
                </section>

                {/* EDUCATION SECTION using Shared Component */}
                <EducationSection education={data.education || []} />

                {/* FOOTER */}
                <footer className="py-12 border-t border-zinc-200 dark:border-zinc-800/50 text-center text-zinc-500 dark:text-zinc-400 text-sm font-medium mt-12 relative z-10">
                    <p>© {new Date().getFullYear()} {data.name}. Built with Next.js & Framer Motion.</p>
                </footer>

            </main>
        </div>
    );
}

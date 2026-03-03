"use client";

import React from "react";
import { motion } from "framer-motion";
import StudentNavbar from "../portfolio-templates/shared/StudentNavbar";
import StudentProjectCard from "../portfolio-templates/shared/StudentProjectCard";
import EducationSection from "../portfolio-templates/shared/EducationSection";
import { Sparkles, Palette, Layers } from "lucide-react";

export default function StudentCreativeTemplate({ data }: { data: any }) {
    const customEase = [0.16, 1, 0.3, 1] as any;

    const fadeUp = {
        hidden: { opacity: 0, scale: 0.95, y: 30 },
        show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.8, ease: customEase } }
    };

    const staggerChildren = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.15 } }
    };

    return (
        <div className="min-h-screen bg-[#FFF9F2] dark:bg-[#121010] text-[#2C2420] dark:text-[#EAE6E1] font-sans selection:bg-rose-500/30 overflow-x-hidden">

            <StudentNavbar
                name={data.name}
                resumeUrl={data.socials?.resume || data.resumeUrl}
                githubUrl={data.socials?.github}
                linkedinUrl={data.socials?.linkedin}
                leetcodeUrl={data.socials?.leetcode}
            />

            <main className="pt-32 pb-20 px-6 max-w-[1400px] mx-auto w-full">

                {/* HERO SECTION */}
                <section className="min-h-[75vh] flex flex-col justify-center relative items-center text-center">
                    <motion.div variants={staggerChildren} initial="hidden" animate="show" className="max-w-4xl relative z-10">

                        <motion.div variants={fadeUp} className="mb-8 flex justify-center">
                            <span className="px-6 py-2 rounded-full border border-rose-200 dark:border-rose-900/50 bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 text-sm font-medium tracking-wide flex items-center gap-2 will-change-transform shadow-sm">
                                <Sparkles size={16} className="animate-spin-slow" /> {data.role}
                            </span>
                        </motion.div>

                        <motion.h1 variants={fadeUp} className="text-6xl md:text-8xl lg:text-[7rem] font-bold tracking-tighter leading-[1] mb-8 text-[#2C2420] dark:text-white will-change-transform will-change-opacity">
                            Design <span className="italic font-light text-rose-500">&</span> Code.<br />
                            Beautifully.
                        </motion.h1>

                        <motion.p variants={fadeUp} className="text-xl md:text-2xl text-[#6B5A51] dark:text-[#A1958D] leading-relaxed font-light max-w-2xl mx-auto mb-12 will-change-transform will-change-opacity">
                            {data.bio}
                        </motion.p>

                    </motion.div>

                    {/* Decorative Blobs */}
                    <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-rose-400/20 dark:bg-rose-600/10 blur-[120px] rounded-full pointer-events-none -z-10 mix-blend-multiply dark:mix-blend-screen" />
                    <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange-400/20 dark:bg-orange-600/10 blur-[100px] rounded-full pointer-events-none -z-10 mix-blend-multiply dark:mix-blend-screen" />
                </section>

                {/* MASONRY PROJECTS SECTION */}
                <section id="projects" className="py-24 relative z-10 w-full">
                    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={staggerChildren}>
                        <motion.div variants={fadeUp} className="mb-16 text-center flex flex-col items-center">
                            <Palette className="text-rose-500 mb-4" size={32} />
                            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Selected Works</h2>
                            <p className="text-[#6B5A51] dark:text-[#A1958D] text-lg">Where aesthetics meet functionality.</p>
                        </motion.div>

                        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 w-full max-w-[1200px] mx-auto px-4">
                            {data.projects?.map((project: any, i: number) => (
                                <motion.div
                                    key={i} variants={fadeUp}
                                    className="break-inside-avoid bg-white dark:bg-[#1A1816]/80 backdrop-blur-sm border border-[#EBE5DE] dark:border-[#332C28] p-6 lg:p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 will-change-transform will-change-opacity"
                                >
                                    <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                                    <p className="text-[#6B5A51] dark:text-[#A1958D] mb-6 leading-relaxed bg-[#FFF9F2] dark:bg-[#121010] p-4 rounded-xl">
                                        {project.desc}
                                    </p>
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {project.tech?.map((t: string, idx: number) => (
                                            <span key={idx} className="text-xs font-medium text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-900/30 px-3 py-1 rounded-full border border-rose-100 dark:border-rose-800/50">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="flex gap-4">
                                        {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="text-sm font-bold hover:text-rose-500 transition-colors uppercase tracking-widest border-b border-rose-200 dark:border-rose-900 hover:border-rose-500 pb-1">Live Site</a>}
                                        {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="text-sm font-bold hover:text-rose-500 transition-colors uppercase tracking-widest border-b border-rose-200 dark:border-rose-900 hover:border-rose-500 pb-1">GitHub</a>}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </section>

                {/* SKILLS PILLS */}
                <section className="py-24 relative z-10 flex flex-col items-center text-center">
                    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={staggerChildren}>
                        <motion.div variants={fadeUp} className="mb-10 flex flex-col items-center">
                            <Layers className="text-rose-500 mb-4" size={32} />
                            <h2 className="text-3xl font-bold tracking-tight">Toolkit</h2>
                        </motion.div>
                        <div className="flex flex-wrap justify-center gap-3 max-w-3xl">
                            {data.skills?.map((skill: string, i: number) => (
                                <motion.div
                                    key={i} variants={fadeUp}
                                    className="px-6 py-3 rounded-full bg-white dark:bg-[#1A1816] border border-[#EBE5DE] dark:border-[#332C28] text-sm font-bold shadow-sm hover:border-rose-300 dark:hover:border-rose-700 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-default will-change-transform will-change-opacity"
                                >
                                    {skill}
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </section>

                {/* EDUCATION SECTION using Shared Component */}
                <div className="max-w-4xl mx-auto w-full">
                    <EducationSection education={data.education || []} />
                </div>

                {/* FOOTER */}
                <footer className="py-12 text-center text-[#6B5A51] dark:text-[#A1958D] text-sm font-medium mt-12 relative z-10 w-full flex flex-col items-center gap-4">
                    <p>Designed and built with ❤️ by {data.name}</p>
                </footer>

            </main>
        </div>
    );
}

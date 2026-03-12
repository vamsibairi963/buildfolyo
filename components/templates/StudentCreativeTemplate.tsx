"use client";

import React from "react";
import { motion } from "framer-motion";
import StudentNavbar from "../portfolio-templates/shared/StudentNavbar";
import StudentProjectCard from "../portfolio-templates/shared/StudentProjectCard";
import EducationSection from "../portfolio-templates/shared/EducationSection";
import { Sparkles, Palette, Layers, Briefcase, Github } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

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
                name={data?.name}
                resumeUrl={data?.socials?.resume || data?.resumeUrl}
                githubUrl={data?.socials?.github}
                linkedinUrl={data?.socials?.linkedin}
                leetcodeUrl={data?.socials?.leetcode}
            />

            <main className="pt-32 pb-20 px-6 max-w-[1400px] mx-auto w-full relative">

                {/* Decorative Blobs */}
                <div className="absolute top-1/4 left-1/4 -translate-y-1/2 w-96 h-96 bg-rose-400/20 dark:bg-rose-600/10 blur-[120px] rounded-full pointer-events-none -z-10 mix-blend-multiply dark:mix-blend-screen" />
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange-400/20 dark:bg-orange-600/10 blur-[100px] rounded-full pointer-events-none -z-10 mix-blend-multiply dark:mix-blend-screen" />

                {/* HERO SECTION */}
                <section className="min-h-[75vh] flex flex-col justify-center relative items-center text-center">
                    <motion.div variants={staggerChildren} initial="hidden" animate="show" className="max-w-4xl relative z-10">

                        {data?.role && (
                            <motion.div variants={fadeUp} className="mb-8 flex justify-center">
                                <span className="px-6 py-2 rounded-full border border-rose-200 dark:border-rose-900/50 bg-rose-50/80 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 text-sm font-bold tracking-widest uppercase flex items-center gap-2 shadow-sm backdrop-blur-sm">
                                    <Sparkles size={16} className="animate-pulse" /> {data.role}
                                </span>
                            </motion.div>
                        )}

                        <motion.h1 variants={fadeUp} className="text-6xl md:text-8xl lg:text-[7rem] font-bold tracking-tighter leading-[1] mb-8 text-[#2C2420] dark:text-white">
                            Design <span className="italic font-light text-rose-500">&</span> Code.<br />
                            Beautifully.
                        </motion.h1>

                        {data?.bio && (
                            <motion.p variants={fadeUp} className="text-xl md:text-2xl text-[#6B5A51] dark:text-[#A1958D] leading-relaxed font-light max-w-2xl mx-auto mb-12">
                                {data.bio}
                            </motion.p>
                        )}

                    </motion.div>
                </section>

                {/* MASONRY PROJECTS SECTION */}
                {Array.isArray(data?.projects) && data.projects.length > 0 && (
                    <section id="projects" className="py-24 relative z-10 w-full">
                        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-20px" }} variants={staggerChildren}>
                            <motion.div variants={fadeUp} className="mb-16 text-center flex flex-col items-center">
                                <Palette className="text-rose-500 mb-4" size={32} />
                                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Selected Works</h2>
                                <p className="text-[#6B5A51] dark:text-[#A1958D] text-lg">Where aesthetics meet functionality.</p>
                            </motion.div>

                            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 w-full max-w-[1200px] mx-auto px-4">
                                {data.projects.map((project: any, i: number) => (
                                    <motion.div
                                        key={i} variants={fadeUp}
                                        className="break-inside-avoid bg-white/60 dark:bg-[#1A1816]/60 backdrop-blur-md border border-[#EBE5DE] dark:border-[#332C28] p-6 lg:p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-500 group hover:-translate-y-2"
                                    >
                                        <h3 className="text-2xl font-bold mb-3 text-[#2C2420] dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">{project.title}</h3>
                                        <p className="text-[#6B5A51] dark:text-[#A1958D] mb-6 leading-relaxed bg-[#FFF9F2]/50 dark:bg-[#121010]/50 p-4 rounded-xl border border-[#EBE5DE]/50 dark:border-[#332C28]/50">
                                            {project.desc}
                                        </p>
                                        {Array.isArray(project.tech) && project.tech.length > 0 && (
                                            <div className="flex flex-wrap gap-2 mb-6">
                                                {project.tech.map((t: string, idx: number) => (
                                                    <span key={idx} className="text-xs font-bold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-900/30 px-3 py-1 rounded-full border border-rose-100 dark:border-rose-800/50">
                                                        {t}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                        <div className="flex gap-6">
                                            {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="text-sm font-bold hover:text-rose-500 transition-colors uppercase tracking-widest border-b-2 border-rose-200 dark:border-rose-900 hover:border-rose-500 pb-1">Live Site</a>}
                                            {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="text-sm font-bold hover:text-rose-500 transition-colors uppercase tracking-widest border-b-2 border-rose-200 dark:border-rose-900 hover:border-rose-500 pb-1">GitHub</a>}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </section>
                )}

                {/* EXPERIENCE SECTION */}
                {Array.isArray(data?.experience) && data.experience.length > 0 && (
                    <section className="py-24 relative z-10 w-full border-t border-[#EBE5DE] dark:border-[#332C28]">
                        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-20px" }} variants={staggerChildren} className="max-w-4xl mx-auto">
                            <motion.div variants={fadeUp} className="mb-16 text-center flex flex-col items-center">
                                <Briefcase className="text-rose-500 mb-4" size={32} />
                                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Experience</h2>
                                <p className="text-[#6B5A51] dark:text-[#A1958D] text-lg">Professional journey and creative collaborations.</p>
                            </motion.div>

                            <div className="space-y-6 px-4">
                                {data.experience.map((exp: any, i: number) => (
                                    <motion.div key={i} variants={fadeUp} className="group relative bg-white/60 dark:bg-[#1A1816]/60 backdrop-blur-md border border-[#EBE5DE] dark:border-[#332C28] p-8 rounded-3xl hover:border-rose-300 dark:hover:border-rose-700 transition-all duration-300 hover:shadow-lg">
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                                            <div>
                                                <h3 className="text-2xl font-bold text-[#2C2420] dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">{exp.role}</h3>
                                                <p className="text-rose-600 dark:text-rose-400 font-medium text-lg mt-1">{exp.company}</p>
                                            </div>
                                            <span className="text-xs font-bold uppercase tracking-widest bg-[#FFF9F2] dark:bg-[#121010] text-[#6B5A51] dark:text-[#A1958D] px-4 py-2 rounded-full border border-[#EBE5DE] dark:border-[#332C28] self-start md:self-auto">
                                                {exp.duration}
                                            </span>
                                        </div>
                                        <p className="text-[#6B5A51] dark:text-[#A1958D] leading-relaxed text-lg">
                                            {exp.description}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </section>
                )}

                {/* SKILLS PILLS */}
                {Array.isArray(data?.skills) && data.skills.length > 0 && (
                    <section className="py-24 relative z-10 flex flex-col items-center text-center border-t border-[#EBE5DE] dark:border-[#332C28]">
                        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-20px" }} variants={staggerChildren}>
                            <motion.div variants={fadeUp} className="mb-10 flex flex-col items-center">
                                <Layers className="text-rose-500 mb-4" size={32} />
                                <h2 className="text-3xl font-bold tracking-tight">Toolkit</h2>
                            </motion.div>
                            <div className="flex flex-wrap justify-center gap-3 max-w-3xl px-4">
                                {data.skills.map((skill: string, i: number) => (
                                    <motion.div
                                        key={i} variants={fadeUp}
                                        className="px-6 py-3 rounded-full bg-white/80 dark:bg-[#1A1816]/80 backdrop-blur-sm border border-[#EBE5DE] dark:border-[#332C28] text-sm font-bold shadow-sm hover:border-rose-400 dark:hover:border-rose-600 hover:text-rose-600 dark:hover:text-rose-400 hover:-translate-y-1 transition-all cursor-default"
                                    >
                                        {skill}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </section>
                )}

                {/* EDUCATION SECTION using Shared Component */}
                {Array.isArray(data?.education) && data.education.length > 0 && (
                    <div className="py-16 max-w-4xl mx-auto w-full border-t border-[#EBE5DE] dark:border-[#332C28]">
                        <EducationSection education={data.education} />
                    </div>
                )}

                {/* FOOTER */}
                <footer className="py-12 border-t border-[#EBE5DE] dark:border-[#332C28] text-center text-[#6B5A51] dark:text-[#A1958D] text-sm font-medium mt-12 relative z-10 w-full flex flex-col md:flex-row items-center justify-between gap-6 px-4">
                    <p suppressHydrationWarning>© {new Date().getFullYear()} Designed & built by {data?.name || "Developer"}</p>
                    <div className="flex items-center gap-6">
                        {data?.socials?.github && (
                            <a href={data.socials.github} target="_blank" rel="noreferrer" className="hover:text-rose-500 transition-colors flex items-center gap-2">
                                <Github size={18} /> GitHub
                            </a>
                        )}
                        {data?.socials?.leetcode && (
                            <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="hover:text-rose-500 transition-colors flex items-center gap-2">
                                <span className="w-5 h-5 flex items-center justify-center"><LeetCodeIcon className="w-full h-full fill-current" /></span> LeetCode
                            </a>
                        )}
                    </div>
                </footer>

            </main>
        </div>
    );
}
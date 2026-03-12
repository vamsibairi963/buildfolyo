"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import StudentNavbar from "../portfolio-templates/shared/StudentNavbar";
import StudentProjectCard from "../portfolio-templates/shared/StudentProjectCard";
import EducationSection from "../portfolio-templates/shared/EducationSection";
import { Telescope, Library, FileText, ArrowUpRight, Briefcase, Github } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function StudentResearchTemplate({ data }: { data: any }) {
    const customEase = [0.16, 1, 0.3, 1] as any;

    const fadeUp: Variants = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: customEase } }
    };

    const staggerChildren: Variants = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.15 } }
    };

    return (
        <div className="min-h-screen bg-[#F0F4F8] dark:bg-[#080B10] text-[#1A202C] dark:text-[#E2E8F0] font-sans selection:bg-blue-500/30 overflow-x-hidden">

            <StudentNavbar
                name={data?.name}
                resumeUrl={data?.socials?.resume || data?.resumeUrl}
                githubUrl={data?.socials?.github}
                linkedinUrl={data?.socials?.linkedin}
                leetcodeUrl={data?.socials?.leetcode}
            />

            <main className="pt-32 pb-20 px-6 max-w-4xl mx-auto w-full">

                {/* HERO SECTION */}
                <section className="min-h-[60vh] flex flex-col justify-center relative border-l-4 border-blue-600 dark:border-blue-500 pl-8 md:pl-12 my-10">
                    <motion.div variants={staggerChildren} initial="hidden" animate="show" className="max-w-3xl relative z-10">

                        <motion.div variants={fadeUp} className="mb-6 flex items-center gap-2">
                            <span className="text-blue-700 dark:text-blue-400 font-bold tracking-widest uppercase text-sm flex items-center gap-2 bg-blue-100/50 dark:bg-blue-900/20 px-4 py-1.5 rounded-full">
                                <Telescope size={18} /> Research & Development
                            </span>
                        </motion.div>

                        <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-serif font-bold tracking-tight leading-[1.1] mb-6 text-[#1A202C] dark:text-white">
                            {data?.name || "Researcher"} <br />
                            <span className="text-2xl md:text-4xl text-blue-700 dark:text-blue-400 font-sans font-semibold opacity-90 block mt-4">
                                {data?.role || "Academic Portfolio"}
                            </span>
                        </motion.h1>

                        {data?.bio && (
                            <motion.p variants={fadeUp} className="text-lg md:text-xl text-[#4A5568] dark:text-[#A0AEC0] leading-relaxed max-w-2xl mb-12 border-l-2 border-[#CBD5E0] dark:border-[#2D3748] pl-5">
                                {data.bio}
                            </motion.p>
                        )}

                        <motion.div variants={fadeUp} className="flex gap-4">
                            {(data?.socials?.resume || data?.resumeUrl) && (
                                <a href={data.socials?.resume || data.resumeUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded shadow-md transition-all hover:-translate-y-0.5">
                                    <FileText size={18} /> View Curriculum Vitae
                                </a>
                            )}
                        </motion.div>

                    </motion.div>
                </section>

                {/* ACADEMIC/RESEARCH PROJECTS SECTION */}
                {Array.isArray(data?.projects) && data.projects.length > 0 && (
                    <section id="projects" className="py-20 relative z-10">
                        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-20px" }} variants={staggerChildren}>
                            <motion.div variants={fadeUp} className="mb-12 flex items-center gap-4 border-b-2 border-gray-200 dark:border-gray-800 pb-4">
                                <Library className="text-blue-600 dark:text-blue-400" size={32} />
                                <h2 className="text-3xl font-serif font-bold tracking-tight text-[#1A202C] dark:text-white">Research & Publications</h2>
                            </motion.div>

                            <div className="grid grid-cols-1 gap-8 w-full">
                                {data.projects.map((project: any, i: number) => (
                                    <motion.div
                                        key={i}
                                        variants={fadeUp}
                                        className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-800 p-8 shadow-sm hover:shadow-lg transition-shadow relative rounded-sm group"
                                    >
                                        {/* Subtle accent line matching the academic theme */}
                                        <div className="absolute top-0 left-0 w-1.5 h-full bg-blue-600 dark:bg-blue-500 opacity-80 group-hover:opacity-100 transition-opacity rounded-l-sm" />
                                        
                                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4 gap-4">
                                            <h3 className="text-2xl font-bold font-serif text-[#1A202C] dark:text-gray-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">{project.title}</h3>
                                            {project.link && (
                                                <a href={project.link} target="_blank" rel="noreferrer" className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors flex items-center gap-1 text-sm font-bold uppercase tracking-wider shrink-0 bg-blue-50 dark:bg-blue-900/30 px-3 py-1.5 rounded">
                                                    Read Paper <ArrowUpRight size={16} />
                                                </a>
                                            )}
                                        </div>
                                        <p className="text-[#4A5568] dark:text-[#A0AEC0] mb-8 leading-relaxed text-lg">
                                            {project.desc}
                                        </p>

                                        {Array.isArray(project.tech) && project.tech.length > 0 && (
                                            <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-gray-100 dark:border-gray-800">
                                                <span className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-500 mr-2">Keywords:</span>
                                                {project.tech.map((t: string, idx: number) => (
                                                    <span key={idx} className="text-xs font-semibold text-blue-800 dark:text-blue-300 bg-blue-50 dark:bg-blue-900/40 border border-blue-100 dark:border-blue-800/50 px-2.5 py-1 rounded-sm">
                                                        {t}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </section>
                )}

                {/* EXPERIENCE SECTION */}
                {Array.isArray(data?.experience) && data.experience.length > 0 && (
                    <section className="py-20 relative z-10">
                        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-20px" }} variants={staggerChildren}>
                            <motion.div variants={fadeUp} className="mb-12 flex items-center gap-4 border-b-2 border-gray-200 dark:border-gray-800 pb-4">
                                <Briefcase className="text-blue-600 dark:text-blue-400" size={32} />
                                <h2 className="text-3xl font-serif font-bold tracking-tight text-[#1A202C] dark:text-white">Academic & Professional Experience</h2>
                            </motion.div>

                            <div className="space-y-10 pl-2">
                                {data.experience.map((exp: any, i: number) => (
                                    <motion.div key={i} variants={fadeUp} className="relative pl-6 border-l-2 border-gray-300 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400 transition-colors group">
                                        <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white dark:bg-[#080B10] border-4 border-gray-300 dark:border-gray-700 group-hover:border-blue-500 dark:group-hover:border-blue-400 transition-colors" />
                                        
                                        <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 mb-3">
                                            <h3 className="text-xl font-bold font-serif text-[#1A202C] dark:text-white">{exp.role}</h3>
                                            <span className="hidden md:inline text-gray-400 dark:text-gray-600">—</span>
                                            <p className="text-blue-700 dark:text-blue-400 font-semibold">{exp.company}</p>
                                        </div>
                                        <p className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4 inline-block bg-gray-200/50 dark:bg-gray-800/50 px-3 py-1 rounded-sm">
                                            {exp.duration}
                                        </p>
                                        <p className="text-[#4A5568] dark:text-[#A0AEC0] leading-relaxed text-base">
                                            {exp.description}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </section>
                )}

                {/* SKILLS AS RESEARCH AREAS */}
                {Array.isArray(data?.skills) && data.skills.length > 0 && (
                    <section className="py-20 border-t border-gray-200 dark:border-gray-800 relative z-10">
                        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-20px" }} variants={staggerChildren}>
                            <motion.h2 variants={fadeUp} className="text-2xl font-serif font-bold tracking-tight mb-8 text-[#1A202C] dark:text-white">Focus Areas & Methodology</motion.h2>
                            <div className="flex flex-wrap gap-3">
                                {data.skills.map((skill: string, i: number) => (
                                    <motion.span
                                        key={i} variants={fadeUp}
                                        className="px-5 py-2.5 bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-800 text-sm font-semibold text-[#4A5568] dark:text-[#E2E8F0] rounded-sm shadow-sm hover:border-blue-300 dark:hover:border-blue-700 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-default"
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    </section>
                )}

                {/* EDUCATION SECTION using Shared Component */}
                {Array.isArray(data?.education) && data.education.length > 0 && (
                    <div className="py-12 border-t border-gray-200 dark:border-gray-800">
                        <EducationSection education={data.education} />
                    </div>
                )}

                {/* FOOTER */}
                <footer className="py-12 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row items-center justify-between gap-6 text-gray-500 dark:text-gray-400 text-sm font-medium mt-12 relative z-10">
                    <p suppressHydrationWarning className="font-serif italic text-base">
                        © {new Date().getFullYear()} Curriculum Vitae — {data?.name || "Researcher"}
                    </p>
                    <div className="flex items-center gap-6">
                        {data?.socials?.github && (
                            <a href={data.socials.github} target="_blank" rel="noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-2">
                                <Github size={18} /> GitHub
                            </a>
                        )}
                        {data?.socials?.leetcode && (
                            <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-2">
                                <span className="w-5 h-5 flex items-center justify-center"><LeetCodeIcon className="w-full h-full fill-current" /></span> LeetCode
                            </a>
                        )}
                    </div>
                </footer>

            </main>
        </div>
    );
}
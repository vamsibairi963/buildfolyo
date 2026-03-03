"use client";

import React from "react";
import { motion } from "framer-motion";
import StudentNavbar from "../portfolio-templates/shared/StudentNavbar";
import StudentProjectCard from "../portfolio-templates/shared/StudentProjectCard";
import EducationSection from "../portfolio-templates/shared/EducationSection";
import { Telescope, Library, FileText, ArrowUpRight } from "lucide-react";

import { Variants } from "framer-motion";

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
                name={data.name}
                resumeUrl={data.socials?.resume || data.resumeUrl}
                githubUrl={data.socials?.github}
                linkedinUrl={data.socials?.linkedin}
                leetcodeUrl={data.socials?.leetcode}
            />

            <main className="pt-32 pb-20 px-6 max-w-4xl mx-auto w-full">

                {/* HERO SECTION */}
                <section className="min-h-[60vh] flex flex-col justify-center relative border-l-4 border-blue-500 pl-8 md:pl-12 my-10">
                    <motion.div variants={staggerChildren} initial="hidden" animate="show" className="max-w-3xl relative z-10">

                        <motion.div variants={fadeUp} className="mb-6 flex items-center gap-2">
                            <span className="text-blue-600 dark:text-blue-400 font-bold tracking-widest uppercase text-sm flex items-center gap-2 will-change-transform">
                                <Telescope size={18} /> Research & Development
                            </span>
                        </motion.div>

                        <motion.h1 variants={fadeUp} className="text-4xl md:text-6xl font-serif font-bold tracking-tight leading-[1.1] mb-8 text-[#1A202C] dark:text-white will-change-transform will-change-opacity">
                            {data.name} <br />
                            <span className="text-2xl md:text-4xl text-blue-600 dark:text-blue-400 font-sans font-medium opacity-80">{data.role}</span>
                        </motion.h1>

                        <motion.p variants={fadeUp} className="text-lg md:text-xl text-[#4A5568] dark:text-[#A0AEC0] leading-relaxed max-w-2xl mb-12 will-change-transform will-change-opacity border-l-2 border-inherit pl-4">
                            {data.bio}
                        </motion.p>

                        <motion.div variants={fadeUp} className="flex gap-4 will-change-transform will-change-opacity">
                            <a href={data.socials?.resume || data.resumeUrl || "#"} className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded shadow hover:bg-blue-700 transition-colors">
                                <FileText size={18} /> View Publications & CV
                            </a>
                        </motion.div>

                    </motion.div>
                </section>

                {/* ACADEMIC/RESEARCH PROJECTS SECTION */}
                <section id="projects" className="py-20 relative z-10">
                    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={staggerChildren}>
                        <motion.div variants={fadeUp} className="mb-12 flex items-center gap-3">
                            <Library className="text-blue-600 dark:text-blue-400" size={28} />
                            <h2 className="text-3xl font-serif font-bold tracking-tight">Research & Publications</h2>
                        </motion.div>

                        <div className="grid grid-cols-1 gap-8 w-full">
                            {data.projects?.map((project: any, i: number) => (
                                <motion.div
                                    key={i}
                                    variants={fadeUp}
                                    className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-800 p-8 shadow-sm hover:shadow-md transition-shadow relative will-change-transform will-change-opacity"
                                >
                                    <div className="absolute top-0 left-0 w-1 h-full bg-blue-500 rounded-l" />
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="text-2xl font-bold font-serif">{project.title}</h3>
                                        {project.link && (
                                            <a href={project.link} target="_blank" rel="noreferrer" className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors flex items-center gap-1 text-sm font-semibold">
                                                Read Paper <ArrowUpRight size={16} />
                                            </a>
                                        )}
                                    </div>
                                    <p className="text-[#4A5568] dark:text-[#A0AEC0] mb-6 leading-relaxed">
                                        {project.desc}
                                    </p>

                                    {project.tech && project.tech.length > 0 && (
                                        <div className="flex flex-wrap gap-2">
                                            <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 mr-2">Keywords/Tools:</span>
                                            {project.tech.map((t: string, idx: number) => (
                                                <span key={idx} className="text-sm text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded">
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

                {/* SKILLS AS RESEARCH AREAS */}
                <section className="py-20 border-t border-gray-200 dark:border-gray-800 relative z-10">
                    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={staggerChildren}>
                        <motion.h2 variants={fadeUp} className="text-2xl font-serif font-bold tracking-tight mb-8">Focus Areas & Methodology</motion.h2>
                        <div className="flex flex-wrap gap-2">
                            {data.skills?.map((skill: string, i: number) => (
                                <motion.span
                                    key={i} variants={fadeUp}
                                    className="px-4 py-2 bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-800 text-sm font-medium text-[#4A5568] dark:text-[#A0AEC0] rounded shadow-sm will-change-transform will-change-opacity"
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
                <footer className="py-12 border-t border-gray-200 dark:border-gray-800 text-center text-gray-500 dark:text-gray-400 text-sm font-medium mt-12 relative z-10 font-serif">
                    <p>Curriculum Vitae — {data.name}</p>
                </footer>

            </main>
        </div>
    );
}

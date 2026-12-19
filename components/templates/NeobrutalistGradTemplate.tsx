"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, MapPin, Briefcase, GraduationCap, Code2, Layers } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";
import { formatUrl } from "@/lib/utils";

export default function NeobrutalistGradTemplate({ data }: { data: PortfolioData }) {
    const accent = "bg-[#FFD600]"; // Bright Yellow
    const border = "border-4 border-black";
    const shadow = "shadow-[4px_4px_0_0_#000] hover:shadow-[8px_8px_0_0_#000] active:shadow-none hover:-translate-x-1 hover:-translate-y-1 active:translate-x-0 active:translate-y-0 transition-all";

    // Bulletproof section checks
    const hasEducation = Array.isArray(data?.education) && data.education.length > 0;
    const hasExperience = Array.isArray(data?.experience) && data.experience.length > 0;
    const hasProjects = Array.isArray(data?.projects) && data.projects.length > 0;
    const hasSkills = Array.isArray(data?.skills) && data.skills.length > 0;

    return (
        <div className="min-h-screen bg-[#F5F5F0] text-black font-sans selection:bg-[#FFD600] selection:text-black antialiased pb-20">
            
            {/* STICKY NAV */}
            <nav className={`${border} border-t-0 border-x-0 bg-white sticky top-0 z-50 px-4 md:px-8 py-4 flex items-center justify-between shadow-[0_4px_0_0_#000]`}>
                <span className={`font-black text-xl md:text-2xl uppercase tracking-tighter border-2 border-black px-3 py-1 ${accent} shadow-[2px_2px_0_0_#000]`}>
                    {data?.name?.split(" ")[0] || "DEV"}
                </span>
                
                <div className="flex gap-2 md:gap-3">
                    {data?.socials?.github && (
                        <a href={formatUrl(data.socials.github)} target="_blank" rel="noreferrer"
                           className={`${border} p-2 bg-white text-black hover:${accent} transition-colors shadow-[3px_3px_0_0_#000] active:shadow-none active:translate-x-[3px] active:translate-y-[3px]`}>
                            <Github className="w-5 h-5" />
                        </a>
                    )}
                    {data?.socials?.leetcode && (
                        <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noreferrer"
                           className={`${border} p-2 bg-white text-black hover:${accent} transition-colors shadow-[3px_3px_0_0_#000] active:shadow-none active:translate-x-[3px] active:translate-y-[3px]`}>
                            <LeetCodeIcon className="w-5 h-5" />
                        </a>
                    )}
                    {(data?.socials?.resume || data?.resumeUrl) && (
                        <a href={formatUrl(data.socials?.resume || data.resumeUrl || "")} target="_blank" rel="noreferrer"
                           className={`${border} hidden sm:flex items-center gap-2 px-4 py-2 font-black uppercase text-sm bg-black text-white hover:${accent} hover:text-black transition-all shadow-[3px_3px_0_0_#000] active:shadow-none active:translate-x-[3px] active:translate-y-[3px]`}>
                            <Download className="w-4 h-4" /> Resume
                        </a>
                    )}
                </div>
            </nav>

            <main className="max-w-6xl mx-auto px-4 md:px-8 pt-12 md:pt-20 space-y-20">
                
                {/* HERO SECTION */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-8 space-y-6">
                        <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="inline-block border-2 border-black px-4 py-1 bg-white font-bold text-sm uppercase tracking-wider shadow-[3px_3px_0_0_#000]">
                            Available for hire
                        </motion.div>
                        <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-5xl md:text-8xl font-black uppercase leading-[0.9] tracking-tighter">
                            {data?.name || "Fullstack Developer"}
                        </motion.h1>
                        <p className="text-xl md:text-3xl font-bold text-gray-700">{data?.role}</p>
                        {data?.bio && (
                            <div className={`${border} bg-white p-6 md:p-8 shadow-[8px_8px_0_0_#000] relative`}>
                                <div className="absolute -top-4 -right-4 w-12 h-12 bg-blue-400 border-4 border-black hidden md:block" />
                                <p className="text-lg md:text-xl font-medium leading-relaxed">{data.bio}</p>
                            </div>
                        )}
                        <div className="flex flex-wrap gap-4 pt-4">
                            {data?.email && (
                                <a href={`mailto:${data.email}`} className={`${border} ${accent} px-8 py-4 font-black uppercase text-lg ${shadow} flex items-center gap-3`}>
                                    <Mail className="w-6 h-6" /> Let&apos;s Talk
                                </a>
                            )}
                            {data?.location && (
                                <div className={`${border} bg-white px-6 py-4 font-bold flex items-center gap-2 shadow-[4px_4px_0_0_#000]`}>
                                    <MapPin className="w-5 h-5 text-red-500" /> {data.location}
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* SKILLS SECTION - FIXED BOX VISIBILITY */}
                {hasSkills && (
                    <section className="space-y-8">
                        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter flex items-center gap-4">
                            <Code2 className="w-10 h-10" /> Tech Stack
                        </h2>
                        <div className="flex flex-wrap gap-4">
                            {data.skills.map((skill: string, i: number) => (
                                <motion.div 
                                    key={i} 
                                    whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 2 : -2 }}
                                    className={`${border} px-6 py-3 font-black text-lg md:text-xl uppercase transition-all shadow-[4px_4px_0_0_#000] 
                                        ${i % 3 === 0 ? accent + ' text-black' : 'bg-white text-black'}`}
                                >
                                    {skill}
                                </motion.div>
                            ))}
                        </div>
                    </section>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* EXPERIENCE */}
                    {hasExperience && (
                        <section className="space-y-8">
                            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter flex items-center gap-3">
                                <Briefcase className="w-8 h-8" /> Experience
                            </h2>
                            <div className="space-y-6">
                                {data.experience.map((exp, i: number) => (
                                    <div key={i} className={`${border} bg-white p-6 shadow-[6px_6px_0_0_#000] group hover:bg-blue-50 transition-colors`}>
                                        <div className="flex flex-col md:flex-row justify-between mb-4 gap-2">
                                            <h3 className="font-black text-xl md:text-2xl uppercase leading-tight">{exp.role}</h3>
                                            <span className={`${border} bg-white text-black px-3 py-1 text-xs font-black uppercase h-fit whitespace-nowrap`}>
                                                {exp.duration}
                                            </span>
                                        </div>
                                        <p className="text-[#FF4D00] font-black uppercase tracking-wider mb-4">{exp.company}</p>
                                        <p className="text-gray-700 font-medium text-sm md:text-base">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* EDUCATION */}
                    {hasEducation && (
                        <section className="space-y-8">
                            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter flex items-center gap-3">
                                <GraduationCap className="w-8 h-8" /> Education
                            </h2>
                            <div className="space-y-6">
                                {data.education.map((edu, i: number) => (
                                    <div key={i} className={`${border} bg-white p-6 shadow-[6px_6px_0_0_#000] group hover:bg-green-50 transition-colors`}>
                                        <div className="flex flex-col md:flex-row justify-between mb-4 gap-2">
                                            <h3 className="font-black text-xl md:text-2xl uppercase leading-tight">{edu.school || edu.institution}</h3>
                                            <span className={`${border} bg-white text-black px-3 py-1 text-xs font-black uppercase h-fit`}>
                                                {edu.duration}
                                            </span>
                                        </div>
                                        <p className="text-blue-600 font-black uppercase tracking-wider mb-2">{edu.degree}</p>
                                        {edu.location && <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">{edu.location}</p>}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                {/* PROJECTS SECTION */}
                {hasProjects && (
                    <section className="space-y-10">
                        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter flex items-center gap-4">
                            <Layers className="w-10 h-10" /> Projects
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {data.projects.map((project, i: number) => (
                                <div key={i} className={`${border} bg-white overflow-hidden shadow-[10px_10px_0_0_#000] flex flex-col group`}>
                                    <div className={`p-6 md:p-8 flex-1`}>
                                        <div className="flex items-start justify-between gap-4 mb-4">
                                            <h3 className="font-black text-2xl md:text-3xl uppercase group-hover:underline decoration-4 underline-offset-4 decoration-[#FFD600]">
                                                {project.title}
                                            </h3>
                                            <div className="flex gap-2">
                                                {project.github && (
                                                    <a href={formatUrl(project.github)} target="_blank" rel="noreferrer"
                                                       className={`${border} p-2 bg-white text-black hover:${accent} transition-colors shadow-[3px_3px_0_0_#000] active:shadow-none`}>
                                                        <Github className="w-5 h-5" />
                                                    </a>
                                                )}
                                                {project.link && (
                                                    <a href={formatUrl(project.link)} target="_blank" rel="noreferrer"
                                                       className={`${border} p-2 ${accent} text-black hover:bg-black hover:text-white transition-colors shadow-[3px_3px_0_0_#000] active:shadow-none`}>
                                                        <ExternalLink className="w-5 h-5" />
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                        <p className="text-gray-600 text-base md:text-lg mb-6 leading-relaxed font-medium">
                                            {project.desc}
                                        </p>
                                        {Array.isArray(project.tech) && project.tech.length > 0 && (
                                            <div className="flex flex-wrap gap-2">
                                                {project.tech.map((t: string, j: number) => (
                                                    <span key={j} className="border-2 border-black px-3 py-1 text-xs font-black bg-black text-white uppercase tracking-tighter">
                                                        {t}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                <footer className="pt-20 border-t-4 border-black text-center">
                    <div className="mb-8">
                        <span className="text-xl md:text-2xl font-black uppercase tracking-tighter border-4 border-black px-4 py-2 bg-white shadow-[4px_4px_0_0_#000]">
                            {data?.name} &copy; {new Date().getFullYear()}
                        </span>
                    </div>
                    <p className="font-black uppercase tracking-widest text-sm text-gray-400">Handcrafted with Neobrutalism</p>
                </footer>
            </main>
        </div>
    );
}
"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion } from "framer-motion";
import { Github, Mail, Briefcase, GraduationCap, Code2, Globe } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";
import { formatUrl } from "@/lib/utils";

// Shared Animation Constants for Apple-style fluid movement
const fadeUp: import("framer-motion").MotionProps = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
};

export default function AppleEsqueTemplate({ data }: { data: PortfolioData }) {
    // 1. Logic to completely remove sections if data is missing (UI/UX Improvement)
    const hasProjects = Array.isArray(data?.projects) && data.projects.length > 0;
    const hasExp = Array.isArray(data?.experience) && data.experience.length > 0;
    const hasEdu = Array.isArray(data?.education) && data.education.length > 0;
    const hasSkills = Array.isArray(data?.skills) && data.skills.length > 0;

    return (
        <div className="min-h-screen bg-white dark:bg-[#000000] text-gray-900 dark:text-white font-sans selection:bg-blue-500 selection:text-white overflow-x-hidden">
            
            {/* --- GLASS NAV --- */}
            <nav className="sticky top-0 z-[100] bg-white/70 dark:bg-black/70 backdrop-blur-2xl border-b border-gray-200/50 dark:border-white/5 px-6 py-4">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <motion.span 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="font-black text-xl tracking-tighter"
                    >
                        {data?.name?.split(" ")[0] || "PRO"}.
                    </motion.span>
                    <div className="flex items-center gap-4 sm:gap-8 text-[11px] uppercase font-black tracking-widest text-gray-400 dark:text-white/40">
                        {hasExp && <a href="#experience" className="hover:text-blue-500 transition-colors">Exp</a>}
                        {hasProjects && <a href="#work" className="hover:text-blue-500 transition-colors">Work</a>}
                        {(data.resumeUrl || data.socials?.resume) && (
                            <a href={formatUrl(data.resumeUrl || data.socials?.resume)} target="_blank" className="bg-black dark:bg-white text-white dark:text-black px-4 py-2 rounded-full hidden sm:block">
                                Resume
                            </a>
                        )}
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-6 pt-20 pb-40">
                
                {/* --- HERO SECTION --- */}
                <section className="mb-32">
                    <motion.div {...fadeUp}>
                        <h2 className="text-blue-600 font-bold mb-4 flex items-center gap-2">
                             <span className="w-8 h-[2px] bg-blue-600"></span> {data.role || "Software Engineer"}
                        </h2>
                        {/* Heading Visibility Improvement: Large, bold, and high contrast */}
                        <h1 className="text-6xl md:text-[8rem] font-black leading-[0.9] tracking-tighter mb-8 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-400 dark:from-white dark:to-white/20 bg-clip-text text-transparent">
                            {data.name}
                        </h1>
                        <p className="max-w-2xl text-xl md:text-2xl text-gray-500 dark:text-white/50 leading-tight">
                            {data.bio || "Crafting digital experiences with precision and purpose."}
                        </p>
                        
                        <div className="flex flex-wrap gap-6 mt-12">
                            {data.socials?.github && (
                                <a href={formatUrl(data.socials.github)} target="_blank" className="flex items-center gap-2 font-black text-sm uppercase tracking-widest hover:text-blue-500 transition-colors">
                                    <Github size={18}/> GitHub
                                </a>
                            )}
                            {data.socials?.leetcode && (
                                <a href={formatUrl(data.socials.leetcode)} target="_blank" className="flex items-center gap-2 font-black text-sm uppercase tracking-widest hover:text-[#FFA116] transition-colors">
                                    <LeetCodeIcon className="w-[18px] h-[18px] fill-current"/> LeetCode
                                </a>
                            )}
                            {data.email && (
                                <a href={`mailto:${data.email}`} className="flex items-center gap-2 font-black text-sm uppercase tracking-widest hover:text-blue-500 transition-colors">
                                    <Mail size={18}/> Email
                                </a>
                            )}
                        </div>
                    </motion.div>
                </section>

                {/* --- SKILLS GRID --- */}
                {hasSkills && (
                    <section className="mb-40">
                        <motion.h3 {...fadeUp} className="text-4xl md:text-6xl font-black mb-12 tracking-tighter">Stack.</motion.h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                            {data.skills.map((skill: string, i: number) => (
                                <motion.div 
                                    key={i}
                                    {...fadeUp}
                                    transition={{ delay: i * 0.05 }}
                                    className="aspect-square bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/5 rounded-[2.5rem] flex flex-col items-center justify-center p-4 text-center hover:bg-white dark:hover:bg-white/[0.08] hover:shadow-2xl transition-all group"
                                >
                                    <Code2 className="mb-3 text-gray-300 group-hover:text-blue-500 transition-colors" size={24} />
                                    <span className="text-xs font-black uppercase tracking-widest text-gray-500 dark:text-white/40 group-hover:text-black dark:group-hover:text-white">
                                        {skill}
                                    </span>
                                </motion.div>
                            ))}
                        </div>
                    </section>
                )}

                {/* --- PROJECTS GRID --- */}
                {hasProjects && (
                    <section id="work" className="mb-40">
                        <div className="flex items-end justify-between mb-12">
                            <motion.h3 {...fadeUp} className="text-4xl md:text-6xl font-black tracking-tighter leading-none">Selected Work.</motion.h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {data.projects.map((project, i: number) => (
                                <motion.div 
                                    key={i}
                                    {...fadeUp}
                                    className="group relative bg-gray-50 dark:bg-zinc-900/50 rounded-[3rem] p-8 md:p-12 overflow-hidden border border-transparent hover:border-blue-500/50 transition-all cursor-pointer"
                                >
                                    <div className="relative z-10 flex flex-col h-full">
                                        <div className="flex justify-between items-start mb-12">
                                            <div className="w-12 h-12 bg-black dark:bg-white rounded-2xl flex items-center justify-center text-white dark:text-black font-bold">
                                                {i + 1}
                                            </div>
                                            <div className="flex gap-4">
                                                {project.github && <a href={formatUrl(project.github)} target="_blank" className="text-gray-400 hover:text-black dark:hover:text-white transition-colors"><Github size={20}/></a>}
                                                {project.link && <a href={formatUrl(project.link)} target="_blank" className="text-gray-400 hover:text-black dark:hover:text-white transition-colors"><Globe size={20}/></a>}
                                            </div>
                                        </div>
                                        <h4 className="text-3xl font-black mb-4 tracking-tight">{project.title}</h4>
                                        <p className="text-gray-500 dark:text-zinc-400 mb-8 line-clamp-3 leading-relaxed">
                                            {project.desc}
                                        </p>
                                        <div className="mt-auto flex flex-wrap gap-2">
                                            {project.tech?.map((t: string, j: number) => (
                                                <span key={j} className="text-[10px] font-black uppercase tracking-widest bg-black/5 dark:bg-white/5 px-3 py-1 rounded-full">
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    {/* Subtle Ambient Glow */}
                                    <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] group-hover:bg-blue-500/20 transition-all" />
                                </motion.div>
                            ))}
                        </div>
                    </section>
                )}

                {/* --- EXPERIENCE & EDUCATION --- */}
                {/* 2. Responsive Grid for Education/Experience: Stacks on mobile, side-by-side on tablet/desktop */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {hasExp && (
                        <section id="experience">
                            <motion.h3 {...fadeUp} className="text-4xl font-black mb-10 tracking-tighter italic">History.</motion.h3>
                            <div className="space-y-4">
                                {data.experience.map((job, i: number) => (
                                    <motion.div key={i} {...fadeUp} className="p-8 rounded-[2rem] bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/5">
                                        <div className="flex items-center gap-4 mb-4">
                                            <Briefcase className="text-blue-500" size={20} />
                                            <span className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">{job.duration}</span>
                                        </div>
                                        <h4 className="text-xl font-black mb-1">{job.role}</h4>
                                        <p className="text-blue-600 font-bold mb-4">{job.company}</p>
                                        <p className="text-sm text-gray-500 dark:text-white/40 leading-relaxed">{job.description}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </section>
                    )}

                    {hasEdu && (
                        <section id="education">
                            <motion.h3 {...fadeUp} className="text-4xl font-black mb-10 tracking-tighter italic">Growth.</motion.h3>
                            <div className="space-y-4">
                                {data.education.map((edu, i: number) => (
                                    <motion.div key={i} {...fadeUp} className="p-8 rounded-[2rem] bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/5">
                                        <div className="flex items-center gap-4 mb-4">
                                            <GraduationCap className="text-blue-500" size={22} />
                                            <span className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">{edu.duration}</span>
                                        </div>
                                        <h4 className="text-xl font-black mb-1">{edu.degree}</h4>
                                        <p className="text-gray-500 dark:text-white/60 font-medium">{edu.school || edu.institution}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

            </main>

            {/* --- BIG FOOTER --- */}
            <footer className="bg-gray-50 dark:bg-zinc-950 border-t border-gray-200 dark:border-white/5 py-32">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-12">Let&apos;s Connect.</h2>
                    <div className="flex flex-wrap justify-center gap-8">
                        {data.email && <a href={`mailto:${data.email}`} className="text-xl font-bold border-b-2 border-black dark:border-white pb-2">Email Me</a>}
                        {data.socials?.github && <a href={formatUrl(data.socials.github)} className="text-xl font-bold border-b-2 border-black dark:border-white pb-2">GitHub</a>}
                        {data.socials?.leetcode && <a href={formatUrl(data.socials.leetcode)} className="text-xl font-bold border-b-2 border-[#FFA116] text-[#FFA116] pb-2">LeetCode</a>}
                    </div>
                    {/* Consideration for Hydration Errors */}
                    <p suppressHydrationWarning className="mt-24 text-xs font-black uppercase tracking-[0.3em] text-gray-400">
                        © {new Date().getFullYear()} — {data.name} 
                    </p>
                </div>
            </footer>
        </div>
    );
}
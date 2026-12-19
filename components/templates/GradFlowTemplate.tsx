"use client";
import type { PortfolioData } from "@/types/portfolio";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { Github, Linkedin, ArrowRight, Download, Terminal, Briefcase, GraduationCap, Code, Mail } from "lucide-react";
import { formatUrl } from "@/lib/utils";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function GradFlowTemplate({ data }: { data: PortfolioData }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const timelineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    const fadeUp: Variants = {
        hidden: { opacity: 0, y: 50 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, type: "spring", bounce: 0.4 } }
    };

    // Combine timeline items smartly, sorting by category to create a logical flow
    const timelineItems = [
        ...(Array.isArray(data?.experience) ? data.experience.map((e) => ({ ...e, type: "experience" as const, title: e.role, subtitle: e.company, date: e.duration, icon: Briefcase, desc: e.description })) : []),
        ...(Array.isArray(data?.education) ? data.education.map((e) => ({ ...e, type: "education" as const, title: e.degree, subtitle: e.school || e.institution, date: e.duration, icon: GraduationCap, desc: e.description })) : []),
        ...(Array.isArray(data?.projects) ? data.projects.map((p) => ({ ...p, type: "project" as const, title: p.title, subtitle: Array.isArray(p.tech) ? p.tech.join(" • ") : "", date: "Project", icon: Code, desc: p.desc, github: p.github, link: p.link })) : [])
    ];

    return (
        <div ref={containerRef} className="min-h-screen bg-neutral-50 dark:bg-[#0a0a0a] text-neutral-900 dark:text-neutral-100 font-sans selection:bg-indigo-500/30 overflow-x-hidden">

            {/* Nav */}
            <nav className="fixed w-full z-50 bg-white/50 dark:bg-black/50 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 px-6 py-4 flex justify-between items-center transition-all">
                <span className="font-bold text-xl tracking-tight text-neutral-900 dark:text-white">{data?.name || "Portfolio"}</span>
                <div className="flex gap-4 items-center">
                    {data?.socials?.github && <a href={formatUrl(data.socials.github)} target="_blank" rel="noreferrer" className="text-neutral-600 dark:text-neutral-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"><Github className="w-5 h-5" /></a>}
                    {data?.socials?.linkedin && <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noreferrer" className="text-neutral-600 dark:text-neutral-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"><Linkedin className="w-5 h-5" /></a>}
                    {data?.socials?.leetcode && <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noreferrer" className="text-neutral-600 dark:text-neutral-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"><LeetCodeIcon className="w-5 h-5 fill-current" /></a>}
                </div>
            </nav>

            {/* Hero */}
            <section className="h-screen flex flex-col items-center justify-center text-center px-4 relative pt-16">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-500/5 via-transparent to-transparent dark:from-indigo-500/10 pointer-events-none" />
                
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: "easeOut" }} className="max-w-4xl z-10">
                    <span className="px-4 py-1.5 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-sm font-bold tracking-widest uppercase mb-6 inline-block shadow-sm">
                        {data?.role || "Software Engineer"}
                    </span>
                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-neutral-900 to-neutral-500 dark:from-white dark:to-neutral-500 mb-8 leading-[1.1]">
                        Building robust systems <br className="hidden md:block"/> & modern web apps.
                    </h1>
                    {data?.bio && (
                        <p className="text-xl md:text-2xl text-neutral-600 dark:text-neutral-400 font-medium max-w-2xl mx-auto mb-10 leading-relaxed">
                            {data.bio}
                        </p>
                    )}

                    <div className="flex flex-wrap justify-center gap-4">
                        {(data?.resumeUrl || data?.socials?.resume) && (
                            <a href={formatUrl(data?.socials?.resume || data?.resumeUrl)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-8 py-4 bg-indigo-600 text-white rounded-full font-bold hover:bg-indigo-700 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-indigo-600/20">
                                Download Resume <Download className="w-5 h-5" />
                            </a>
                        )}
                        {data?.email && (
                            <a href={`mailto:${data.email}`} className="flex items-center gap-2 px-8 py-4 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white border border-neutral-200 dark:border-neutral-800 rounded-full font-bold hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all shadow-sm">
                                Contact Me <Mail className="w-5 h-5" />
                            </a>
                        )}
                    </div>
                </motion.div>

                {/* Visual scroll indicator */}
                <div className="absolute bottom-0 w-px h-32 bg-gradient-to-b from-transparent to-indigo-500/50 dark:to-indigo-500/50"></div>
            </section>

            {/* Continuous Timeline */}
            {timelineItems.length > 0 && (
                <section className="max-w-5xl mx-auto px-6 py-24 relative">
                    {/* The central animated line */}
                    <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-neutral-200 dark:bg-neutral-800 md:-translate-x-1/2 rounded-full overflow-hidden">
                        <motion.div className="w-full bg-indigo-500 origin-top rounded-full" style={{ height: timelineHeight }} />
                    </div>

                    <div className="space-y-12 md:space-y-24">
                        {timelineItems.map((item, i: number) => {
                            const isEven = i % 2 === 0;
                            const Icon = item.icon;
                            
                            return (
                                <motion.div
                                    key={i}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, margin: "-100px" }}
                                    variants={fadeUp}
                                    className={`relative flex flex-col md:flex-row items-start ${isEven ? 'md:flex-row-reverse' : ''} group`}
                                >
                                    {/* Center Node with Icon */}
                                    <div className="absolute left-6 md:left-1/2 w-12 h-12 bg-white dark:bg-neutral-950 border-4 border-neutral-200 dark:border-neutral-800 rounded-full -translate-x-[22px] md:-translate-x-1/2 flex items-center justify-center z-10 group-hover:border-indigo-500 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/20 transition-all duration-500 shadow-sm">
                                        <Icon className="w-5 h-5 text-neutral-400 group-hover:text-indigo-500 transition-colors" />
                                    </div>

                                    {/* Content Box */}
                                    <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${isEven ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}>
                                        <div className="bg-white dark:bg-neutral-900/50 backdrop-blur-sm border border-neutral-200 dark:border-neutral-800 p-6 rounded-2xl shadow-sm hover:shadow-md hover:border-indigo-500/30 transition-all">
                                            <span className="inline-block px-3 py-1 mb-4 text-xs font-bold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-full">
                                                {item.date}
                                            </span>

                                            <h3 className="text-2xl font-black mb-1 text-neutral-900 dark:text-white">{item.title}</h3>
                                            <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400 mb-4">{item.subtitle}</p>

                                            {item.desc && <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">{item.desc}</p>}

                                            {item.type === 'project' && (item.github || item.link) && (
                                                <div className={`flex flex-wrap gap-4 mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800 ${isEven ? 'md:justify-end' : 'justify-start'}`}>
                                                    {item.github && <a href={formatUrl(item.github)} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-bold text-neutral-600 dark:text-neutral-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"><Github className="w-4 h-4" /> Source</a>}
                                                    {item.link && <a href={formatUrl(item.link)} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-bold text-neutral-600 dark:text-neutral-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Visit App <ArrowRight className="w-4 h-4" /></a>}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </section>
            )}

            {/* Skills Grid */}
            {Array.isArray(data?.skills) && data.skills.length > 0 && (
                <section className="max-w-5xl mx-auto px-6 py-24 text-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-3xl font-black mb-12 flex items-center justify-center gap-3">
                            <Terminal className="text-indigo-500" /> Technology Stack
                        </h2>
                        <div className="flex flex-wrap justify-center gap-3">
                            {data.skills.map((skill: string, i: number) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.03 }}
                                    className="px-6 py-3 bg-white dark:bg-neutral-900/80 border border-neutral-200 dark:border-neutral-800 rounded-xl font-bold text-sm shadow-sm hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:-translate-y-1 transition-all cursor-default"
                                >
                                    {skill}
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </section>
            )}

            {/* Footer */}
            <footer className="border-t border-neutral-200 dark:border-neutral-800 py-12 text-center text-neutral-500 dark:text-neutral-400 font-medium text-sm">
                <p suppressHydrationWarning>© {new Date().getFullYear()} {data?.name || "Developer"}. Built with React & Framer Motion.</p>
            </footer>
        </div>
    );
}
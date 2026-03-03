"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { Github, Linkedin, ArrowRight, Download, Terminal, Cpu } from "lucide-react";
import { formatUrl } from "@/lib/utils";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

/**
 * Category 1: Academic & Clean
 * Template 3: grad-flow
 * Vibe: Vertical timeline spanning the center, connecting education, experience, and projects.
 */

export default function GradFlowTemplate({ data }: { data: any }) {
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

    // Combine timeline items
    const timelineItems = [
        ...(data?.education || []).map((e: any) => ({ ...e, type: "education", title: e.degree, subtitle: e.school, date: e.duration })),
        ...(data?.experience || []).map((e: any) => ({ ...e, type: "experience", title: e.role, subtitle: e.company, date: e.duration })),
        ...(data?.projects || []).map((p: any) => ({ ...p, type: "project", title: p.title, subtitle: p.tech?.join(" • "), date: "Portfolio Project" }))
    ];

    return (
        <div ref={containerRef} className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 font-sans selection:bg-indigo-500/30">

            {/* Nav */}
            <nav className="fixed w-full z-50 mix-blend-difference px-6 py-6 flex justify-between items-center pointer-events-none">
                <span className="font-bold text-xl text-white pointer-events-auto">{data?.name}</span>
                <div className="flex gap-4 pointer-events-auto">
                    {data?.socials?.github && <a href={formatUrl(data.socials.github)} target="_blank" className="text-white hover:text-indigo-400"><Github className="w-6 h-6" /></a>}
                    {data?.socials?.linkedin && <a href={formatUrl(data.socials.linkedin)} target="_blank" className="text-white hover:text-indigo-400"><Linkedin className="w-6 h-6" /></a>}
                </div>
            </nav>

            {/* Hero */}
            <section className="h-screen flex flex-col items-center justify-center text-center px-4 relative">
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: "easeOut" }} className="max-w-3xl z-10">
                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-neutral-900 to-neutral-400 dark:from-neutral-100 dark:to-neutral-600 mb-6">
                        {data?.role || "Graduate Software Engineer"}
                    </h1>
                    <p className="text-xl md:text-2xl text-neutral-600 dark:text-neutral-400 font-medium max-w-2xl mx-auto mb-10">
                        {data?.bio || "Building robust systems and modern web applications."}
                    </p>

                    <div className="flex flex-wrap justify-center gap-4">
                        {data?.resumeUrl && (
                            <a href={formatUrl(data.resumeUrl)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-8 py-4 bg-indigo-600 text-white rounded-full font-bold hover:bg-indigo-700 hover:scale-105 transition-all shadow-xl shadow-indigo-600/20">
                                Download Resume <Download className="w-5 h-5" />
                            </a>
                        )}
                        {data?.socials?.leetcode && (
                            <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-8 py-4 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white border border-neutral-200 dark:border-neutral-800 rounded-full font-bold hover:border-indigo-500 hover:text-indigo-500 transition-all shadow-lg">
                                LeetCode Profile <LeetCodeIcon className="w-5 h-5" />
                            </a>
                        )}
                    </div>
                </motion.div>

                {/* Visual scroll indicator connecting to timeline */}
                <div className="absolute bottom-0 w-px h-32 bg-gradient-to-b from-transparent to-neutral-300 dark:to-neutral-700"></div>
            </section>

            {/* Continuous Timeline */}
            <section className="max-w-5xl mx-auto px-6 py-24 relative">

                {/* The central animated line */}
                <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-neutral-200 dark:bg-neutral-800 -translate-x-1/2 hidden md:block rounded-full">
                    <motion.div className="w-full bg-indigo-500 origin-top rounded-full" style={{ height: timelineHeight }} />
                </div>
                {/* Mobile line */}
                <div className="absolute left-6 top-0 bottom-0 w-1 bg-neutral-200 dark:bg-neutral-800 rounded-full md:hidden">
                    <motion.div className="w-full bg-indigo-500 origin-top rounded-full" style={{ height: timelineHeight }} />
                </div>

                <div className="space-y-24">
                    {timelineItems.map((item: any, i: number) => {
                        const isEven = i % 2 === 0;
                        return (
                            <motion.div
                                key={i}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, margin: "-150px" }}
                                variants={fadeUp}
                                className={`relative flex flex-col md:flex-row items-start ${isEven ? 'md:flex-row-reverse' : ''} group`}
                            >
                                {/* Center Node */}
                                <div className="absolute left-6 md:left-1/2 w-8 h-8 bg-white dark:bg-neutral-950 border-4 border-neutral-200 dark:border-neutral-800 rounded-full -translate-x-1/2 flex items-center justify-center z-10 group-hover:border-indigo-500 transition-colors duration-500">
                                    <div className="w-2 h-2 bg-indigo-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>

                                {/* Content Box */}
                                <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${isEven ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}>
                                    <span className="inline-block px-3 py-1 mb-4 text-xs font-bold uppercase tracking-wider bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-full text-indigo-600 dark:text-indigo-400">
                                        {item.date}
                                    </span>

                                    <h3 className="text-2xl font-black mb-2">{item.title}</h3>
                                    <p className="text-lg font-medium text-neutral-600 dark:text-neutral-400 mb-4">{item.subtitle}</p>

                                    {item.description && <p className="text-neutral-500 dark:text-neutral-500 leading-relaxed mb-4">{item.description}</p>}
                                    {item.desc && <p className="text-neutral-500 dark:text-neutral-500 leading-relaxed mb-4">{item.desc}</p>}

                                    {item.type === 'project' && (
                                        <div style={{ justifyContent: isEven ? 'flex-end' : 'flex-start' }} className={`flex gap-4 mt-4 ${isEven ? 'md:justify-end' : 'justify-start'}`}>
                                            {item.github && <a href={formatUrl(item.github)} target="_blank" className="flex items-center gap-2 text-sm font-bold text-neutral-600 hover:text-indigo-500 dark:text-neutral-400 dark:hover:text-indigo-400"><Github className="w-4 h-4" /> Repo</a>}
                                            {item.link && <a href={formatUrl(item.link)} target="_blank" className="flex items-center gap-2 text-sm font-bold text-neutral-600 hover:text-indigo-500 dark:text-neutral-400 dark:hover:text-indigo-400">Visit <ArrowRight className="w-4 h-4" /></a>}
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </section>

            {/* Skills Grid */}
            {data?.skills && data.skills.length > 0 && (
                <section className="max-w-5xl mx-auto px-6 py-24 border-t border-neutral-200 dark:border-neutral-800 text-center">
                    <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-3xl font-black mb-12 flex items-center justify-center gap-3"><Terminal className="text-indigo-500" /> Tech Stack</motion.h2>
                    <div className="flex flex-wrap justify-center gap-3">
                        {data.skills.map((skill: string, i: number) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05 }}
                                className="px-6 py-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-full font-bold shadow-sm hover:border-indigo-500 hover:-translate-y-1 transition-all cursor-default"
                            >
                                {skill}
                            </motion.div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}

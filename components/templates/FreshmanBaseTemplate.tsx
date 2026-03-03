"use client";

import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Download, BookOpen, User, FolderGit2 } from "lucide-react";
import { formatUrl } from "@/lib/utils";

/**
 * Category 1: Academic & Clean
 * Template 8: freshman-base
 * Vibe: Extremely simple, friendly, approachable layout. Heavy use of cards and soft shadows. Perfect for those with less content.
 */

export default function FreshmanBaseTemplate({ data }: { data: any }) {

    return (
        <div className="min-h-screen bg-[#fafaf9] dark:bg-[#1c1917] text-[#292524] dark:text-[#f5f5f4] font-sans">

            {/* Top Bar Navigation */}
            <nav className="w-full bg-white dark:bg-[#292524] border-b border-[#e7e5e4] dark:border-[#44403c] sticky top-0 z-50">
                <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="font-bold text-lg tracking-tight flex items-center gap-2">
                        <User className="w-5 h-5 text-[#f97316]" /> {data?.name || "Student Portfolio"}
                    </div>
                    {data?.resumeUrl && (
                        <a href={formatUrl(data.resumeUrl)} target="_blank" className="text-sm font-semibold flex items-center gap-2 bg-[#f97316] text-white px-4 py-2 rounded-full hover:bg-[#ea580c] transition-colors">
                            <Download className="w-4 h-4" /> Resume
                        </a>
                    )}
                </div>
            </nav>

            <main className="max-w-4xl mx-auto px-6 py-12 md:py-20 space-y-12">

                {/* Intro Section - Friendly & Approchable */}
                <motion.section initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }} className="bg-white dark:bg-[#292524] p-8 md:p-12 rounded-[2rem] shadow-sm border border-[#e7e5e4] dark:border-[#44403c] text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-[#1c1917] dark:text-white">
                        Hi, I'm {data?.name ? data.name.split(" ")[0] : "a Student"} 👋
                    </h1>
                    <p className="text-xl md:text-2xl font-medium text-[#78716c] dark:text-[#a8a29e] mb-8">
                        {data?.role || "Learning and building every day."}
                    </p>
                    {data?.bio && <p className="max-w-2xl mx-auto text-lg text-[#57534e] dark:text-[#d6d3d1] leading-relaxed mb-8">{data.bio}</p>}

                    <div className="flex justify-center gap-4">
                        {data?.socials?.github && (
                            <a href={formatUrl(data.socials.github)} target="_blank" className="p-3 bg-[#f5f5f4] dark:bg-[#1c1917] rounded-full hover:scale-110 transition-transform">
                                <Github className="w-6 h-6 text-[#44403c] dark:text-[#e7e5e4]" />
                            </a>
                        )}
                        {data?.socials?.linkedin && (
                            <a href={formatUrl(data.socials.linkedin)} target="_blank" className="p-3 bg-[#f5f5f4] dark:bg-[#1c1917] rounded-full hover:scale-110 transition-transform">
                                <Linkedin className="w-6 h-6 text-[#0077b5] dark:text-[#38bdf8]" />
                            </a>
                        )}
                        {data?.socials?.leetcode && (
                            <a href={formatUrl(data.socials.leetcode)} target="_blank" className="px-5 py-3 font-bold bg-[#f5f5f4] dark:bg-[#1c1917] text-[#f97316] rounded-full hover:scale-110 transition-transform">
                                LeetCode
                            </a>
                        )}
                    </div>
                </motion.section>

                {/* Grid for Edu & Skills */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Education */}
                    {data?.education && data.education.length > 0 && (
                        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white dark:bg-[#292524] p-8 rounded-[2rem] shadow-sm border border-[#e7e5e4] dark:border-[#44403c]">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><BookOpen className="text-[#f97316]" /> Education</h2>
                            <div className="space-y-6">
                                {data.education.map((edu: any, i: number) => (
                                    <div key={i} className="relative pl-6 border-l-2 border-[#e7e5e4] dark:border-[#44403c]">
                                        <div className="absolute w-3 h-3 bg-[#f97316] rounded-full -left-[7px] top-1.5 ring-4 ring-white dark:ring-[#292524]"></div>
                                        <h3 className="font-bold text-lg text-[#1c1917] dark:text-[#f5f5f4]">{edu.school}</h3>
                                        <p className="font-semibold text-[#78716c] dark:text-[#a8a29e] mb-1">{edu.degree}</p>
                                        <p className="text-sm font-medium text-[#a8a29e] dark:text-[#57534e]">{edu.duration}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.section>
                    )}

                    {/* Skills */}
                    {data?.skills && data.skills.length > 0 && (
                        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white dark:bg-[#292524] p-8 rounded-[2rem] shadow-sm border border-[#e7e5e4] dark:border-[#44403c]">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">⚙️ What I Know</h2>
                            <div className="flex flex-wrap gap-2">
                                {data.skills.map((skill: string, i: number) => (
                                    <span key={i} className="px-4 py-2 bg-[#fafaf9] dark:bg-[#1c1917] font-bold text-sm rounded-xl border border-[#e7e5e4] dark:border-[#44403c]">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.section>
                    )}
                </div>

                {/* Projects Section - Card Heavy */}
                {data?.projects && data.projects.length > 0 && (
                    <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                        <h2 className="text-2xl font-extrabold mb-6 flex items-center gap-3 px-4"><FolderGit2 className="text-[#f97316] w-8 h-8" /> Projects I'm Proud Of</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {data.projects.map((proj: any, i: number) => (
                                <div key={i} className="bg-white dark:bg-[#292524] p-6 rounded-[2rem] shadow-sm border border-[#e7e5e4] dark:border-[#44403c] flex flex-col hover:shadow-md transition-shadow">
                                    <h3 className="text-xl font-bold mb-2 text-[#1c1917] dark:text-[#f5f5f4]">{proj.title}</h3>
                                    {proj.desc && <p className="text-[#57534e] dark:text-[#d6d3d1] text-sm leading-relaxed mb-6 flex-1">{proj.desc}</p>}
                                    <div className="mt-auto border-t border-[#e7e5e4] dark:border-[#44403c] pt-4 flex justify-between items-center">
                                        {proj.tech && proj.tech.length > 0 && <span className="text-xs font-bold text-[#a8a29e] uppercase tracking-wider">{proj.tech[0]}</span>}
                                        <div className="flex gap-3">
                                            {proj.github && <a href={formatUrl(proj.github)} target="_blank" className="text-[#78716c] hover:text-[#1c1917] dark:hover:text-white font-semibold text-sm">Code</a>}
                                            {proj.link && <a href={formatUrl(proj.link)} target="_blank" className="text-[#f97316] font-bold text-sm">Live Demo</a>}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.section>
                )}
            </main>
        </div>
    );
}

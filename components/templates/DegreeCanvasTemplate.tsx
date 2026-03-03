"use client";

import React, { useState } from "react";
import { motion, Variants } from "framer-motion";
import { Github, Linkedin, Mail, ExternalLink, Download, FileText, GraduationCap, Briefcase } from "lucide-react";
import { formatUrl } from "@/lib/utils";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

/**
 * Category 1: Academic & Clean
 * Template 10: degree-canvas
 * Vibe: Tab-based interface to switch between Bio, Education, Experience, Projects. 
 * High interactivity, clean state, mimicking a digital canvas or modern native app.
 */

export default function DegreeCanvasTemplate({ data }: { data: any }) {
    const [activeTab, setActiveTab] = useState<"overview" | "projects" | "history">("overview");

    const tabVariants: Variants = {
        hidden: { opacity: 0, scale: 0.98, filter: "blur(4px)" },
        show: { opacity: 1, scale: 1, filter: "blur(0px)", transition: { duration: 0.4, ease: "easeOut" } }
    };

    const hasHistory = (data?.education && data.education.length > 0) || (data?.experience && data.experience.length > 0);
    const hasProjects = data?.projects && data.projects.length > 0;

    return (
        <div className="min-h-screen bg-[#f9fafb] text-slate-800 font-sans selection:bg-indigo-100">
            <div className="max-w-4xl mx-auto px-6 py-12 md:py-24">

                {/* Profile Card Fixed Header */}
                <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl shadow-slate-200/50 mb-8 border border-slate-100 flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
                    <div className="flex-1">
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2 text-slate-900">{data?.name}</h1>
                        <p className="text-xl font-medium text-indigo-600 mb-6">{data?.role}</p>

                        <div className="flex flex-wrap justify-center md:justify-start gap-4">
                            {data?.socials?.github && (
                                <a href={formatUrl(data.socials.github)} target="_blank" className="flex items-center gap-2 px-5 py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-full text-slate-700 font-semibold transition-colors">
                                    <Github className="w-4 h-4" /> GitHub
                                </a>
                            )}
                            {data?.socials?.linkedin && (
                                <a href={formatUrl(data.socials.linkedin)} target="_blank" className="flex items-center gap-2 px-5 py-2.5 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-full text-blue-700 font-semibold transition-colors">
                                    <Linkedin className="w-4 h-4" /> LinkedIn
                                </a>
                            )}
                            {data?.resumeUrl && (
                                <a href={formatUrl(data.resumeUrl)} target="_blank" className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-semibold transition-colors shadow-lg shadow-slate-900/20">
                                    Resume <Download className="w-4 h-4" />
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                {/* Tab Navigation */}
                <div className="flex flex-wrap gap-2 mb-8 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
                    <button
                        onClick={() => setActiveTab("overview")}
                        className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${activeTab === "overview" ? "bg-slate-100 text-slate-900" : "text-slate-500 hover:bg-slate-50"}`}
                    >
                        <FileText className="w-4 h-4" /> Overview
                    </button>
                    {hasProjects && (
                        <button
                            onClick={() => setActiveTab("projects")}
                            className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${activeTab === "projects" ? "bg-indigo-50 text-indigo-700" : "text-slate-500 hover:bg-slate-50"}`}
                        >
                            <LeetCodeIcon className="w-4 h-4" /> Works
                        </button>
                    )}
                    {hasHistory && (
                        <button
                            onClick={() => setActiveTab("history")}
                            className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${activeTab === "history" ? "bg-rose-50 text-rose-700" : "text-slate-500 hover:bg-slate-50"}`}
                        >
                            <Briefcase className="w-4 h-4" /> History
                        </button>
                    )}
                </div>

                {/* Tab Content Area */}
                <div className="min-h-[400px]">
                    {activeTab === "overview" && (
                        <motion.div key="overview" initial="hidden" animate="show" variants={tabVariants} className="space-y-8">
                            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-slate-100 text-lg leading-relaxed text-slate-600">
                                <p>{data?.bio || "No summary provided."}</p>
                            </div>

                            {data?.skills && data.skills.length > 0 && (
                                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                                    <h3 className="text-xl font-bold mb-6 text-slate-900">Technical Skills</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {data.skills.map((skill: string, i: number) => (
                                            <span key={i} className="px-4 py-2 bg-indigo-50 text-indigo-700 font-semibold rounded-lg text-sm">{skill}</span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {data?.socials?.leetcode && (
                                <a href={formatUrl(data.socials.leetcode)} target="_blank" className="block bg-[#fdfaf6] p-6 rounded-3xl shadow-sm border border-[#ffa116]/30 text-center hover:-translate-y-1 transition-transform">
                                    <span className="font-bold text-[#ffa116] flex items-center justify-center gap-2">View LeetCode Profile <ExternalLink className="w-4 h-4" /></span>
                                </a>
                            )}
                        </motion.div>
                    )}

                    {activeTab === "projects" && hasProjects && (
                        <motion.div key="projects" initial="hidden" animate="show" variants={tabVariants}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {data.projects.map((proj: any, i: number) => (
                                    <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col h-full group hover:shadow-lg hover:border-indigo-200 transition-all">
                                        <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                            <LeetCodeIcon className="w-6 h-6" />
                                        </div>
                                        <h3 className="text-xl font-bold mb-3 text-slate-900">{proj.title}</h3>
                                        {proj.desc && <p className="text-slate-600 mb-6 flex-1 text-sm leading-relaxed">{proj.desc}</p>}

                                        <div className="mt-auto border-t border-slate-100 pt-4 flex items-center justify-between">
                                            {proj.github && <a href={formatUrl(proj.github)} target="_blank" className="font-semibold text-sm text-slate-500 hover:text-slate-900 transition-colors">GitHub</a>}
                                            {proj.link && <a href={formatUrl(proj.link)} target="_blank" className="flex items-center gap-1 font-semibold text-sm text-indigo-600 hover:text-indigo-800 transition-colors">Play <ExternalLink className="w-4 h-4" /></a>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === "history" && hasHistory && (
                        <motion.div key="history" initial="hidden" animate="show" variants={tabVariants} className="space-y-6">

                            {data?.education && data.education.length > 0 && (
                                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                                    <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-slate-900"><GraduationCap className="text-rose-500" /> Education</h3>
                                    <div className="space-y-8">
                                        {data.education.map((edu: any, i: number) => (
                                            <div key={i} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 pb-8 border-b border-slate-100 last:border-0 last:pb-0">
                                                <div>
                                                    <h4 className="text-xl font-bold text-slate-900">{edu.school}</h4>
                                                    <p className="text-rose-600 font-medium">{edu.degree}</p>
                                                </div>
                                                <div className="text-left sm:text-right font-medium text-slate-500">
                                                    {edu.duration}
                                                    {edu.location && <span className="block text-sm text-slate-400 mt-1">{edu.location}</span>}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {data?.experience && data.experience.length > 0 && (
                                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                                    <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-slate-900"><Briefcase className="text-indigo-500" /> Experience</h3>
                                    <div className="space-y-8">
                                        {data.experience.map((exp: any, i: number) => (
                                            <div key={i} className="pb-8 border-b border-slate-100 last:border-0 last:pb-0">
                                                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-4">
                                                    <h4 className="text-xl font-bold text-slate-900">{exp.role}</h4>
                                                    <span className="px-3 py-1 bg-slate-100 text-slate-700 font-bold text-xs rounded-full uppercase tracking-wider">{exp.duration}</span>
                                                </div>
                                                <p className="text-indigo-600 font-bold mb-4">{exp.company}</p>
                                                {exp.description && <p className="text-slate-600 leading-relaxed text-sm">{exp.description}</p>}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                        </motion.div>
                    )}
                </div>

            </div>
        </div>
    );
}

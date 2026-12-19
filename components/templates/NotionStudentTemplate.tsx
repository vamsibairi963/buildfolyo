"use client";
import type { PortfolioData } from "@/types/portfolio";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Download, Mail, MapPin } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

const TABS = ["bio", "education", "experience", "projects"] as const;
type Tab = typeof TABS[number];

export default function NotionStudentTemplate({ data }: { data: PortfolioData }) {
    const [activeTab, setActiveTab] = useState<Tab>("bio");

    const coverEmoji = ["🚀", "💻", "🎓", "⚡", "🌟"][((data?.name?.length || 0) % 5)];

    return (
        <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-blue-100">
            {/* Notion-like top bar */}
            <div className="sticky top-0 z-20 h-10 border-b border-gray-200 bg-white flex items-center px-6 justify-between">
                <div className="flex items-center gap-2 text-xs text-gray-400">
                    <span>Portfolio</span>
                    <span>/</span>
                    <span className="font-medium text-gray-700">{data?.name || "Developer"}</span>
                </div>
                <div className="flex items-center gap-3">
                    {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-700"><Github className="w-4 h-4" /></a>}
                    {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-500/60 hover:text-yellow-600"><LeetCodeIcon className="w-4 h-4" /></a>}
                    {(data?.socials?.resume || data?.resumeUrl) && (
                        <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="text-xs border border-gray-200 px-3 py-1.5 rounded-md hover:bg-gray-50 font-medium text-gray-600 flex items-center gap-1">
                            <Download className="w-3 h-3" /> Export
                        </a>
                    )}
                </div>
            </div>

            {/* Cover emoji */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 h-28 flex items-center justify-center text-5xl select-none">
                {coverEmoji}
            </div>

            <div className="max-w-3xl mx-auto px-6 md:px-8 pb-20">
                {/* Page title */}
                <div className="py-8">
                    <h1 className="text-5xl font-black tracking-tight text-gray-900 mb-1">{data?.name || "Developer"}</h1>
                    <p className="text-xl text-gray-400 font-medium">{data?.role || "Software Engineer"}</p>
                </div>

                {/* Properties block — Notion style */}
                <div className="border border-gray-100 rounded-xl overflow-hidden mb-8 text-sm">
                    {data?.location && (
                        <div className="flex items-center border-b border-gray-100 px-4 py-3 hover:bg-gray-50 transition-colors">
                            <span className="w-36 text-gray-400 font-medium flex items-center gap-2"><MapPin className="w-3.5 h-3.5" /> Location</span>
                            <span className="text-gray-700">{data.location}</span>
                        </div>
                    )}
                    {data?.email && (
                        <div className="flex items-center border-b border-gray-100 px-4 py-3 hover:bg-gray-50 transition-colors">
                            <span className="w-36 text-gray-400 font-medium flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> Email</span>
                            <a href={`mailto:${data.email}`} className="text-blue-600 hover:underline">{data.email}</a>
                        </div>
                    )}
                    {data?.socials?.github && (
                        <div className="flex items-center border-b border-gray-100 px-4 py-3 hover:bg-gray-50 transition-colors">
                            <span className="w-36 text-gray-400 font-medium flex items-center gap-2"><Github className="w-3.5 h-3.5" /> GitHub</span>
                            <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">{data.socials.github}</a>
                        </div>
                    )}
                    {data?.socials?.leetcode && (
                        <div className="flex items-center border-b border-gray-100 px-4 py-3 hover:bg-gray-50 transition-colors">
                            <span className="w-36 text-gray-400 font-medium flex items-center gap-2"><LeetCodeIcon className="w-3.5 h-3.5" /> LeetCode</span>
                            <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">{data.socials.leetcode}</a>
                        </div>
                    )}
                    {(data?.socials?.resume || data?.resumeUrl) && (
                        <div className="flex items-center px-4 py-3 hover:bg-gray-50 transition-colors">
                            <span className="w-36 text-gray-400 font-medium flex items-center gap-2"><Download className="w-3.5 h-3.5" /> Resume</span>
                            <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">Download PDF</a>
                        </div>
                    )}
                </div>

                {/* Callout: bio */}
                {data?.bio && (
                    <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 mb-8 flex gap-3">
                        <span className="text-2xl flex-shrink-0">💡</span>
                        <p className="text-gray-700 leading-relaxed">{data.bio}</p>
                    </div>
                )}

                {/* Tabs */}
                <div className="flex gap-0 border-b border-gray-200 mb-8">
                    {TABS.map((tab) => (
                        <button key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-5 py-2.5 text-sm font-semibold capitalize border-b-2 transition-colors -mb-px ${activeTab === tab ? "border-gray-900 text-gray-900" : "border-transparent text-gray-400 hover:text-gray-600"
                                }`}
                        >
                            {tab === "bio" ? "🙋 About" : tab === "education" ? "🎓 Education" : tab === "experience" ? "💼 Experience" : "🚀 Projects"}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <motion.div key={activeTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>

                        {activeTab === "bio" && (
                            <div>
                                {data?.skills?.length > 0 && (
                                    <>
                                        <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">Tech Stack</h2>
                                        <div className="flex flex-wrap gap-2 mb-8">
                                            {data.skills.map((skill: string, i: number) => (
                                                <span key={i} className="text-sm bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg font-medium">{skill}</span>
                                            ))}
                                        </div>
                                    </>
                                )}
                                {data?.bio && <p className="text-gray-600 leading-relaxed">{data.bio}</p>}
                            </div>
                        )}

                        {activeTab === "education" && (
                            <div className="space-y-6">
                                {data?.education?.map((edu, i: number) => (
                                    <div key={i} className="border border-gray-100 rounded-xl p-5 hover:border-gray-200 transition-colors">
                                        <div className="flex justify-between items-start mb-1">
                                            <h3 className="font-bold text-lg">{edu.school}</h3>
                                            <span className="text-xs text-gray-400 font-mono">{edu.duration}</span>
                                        </div>
                                        <p className="text-gray-500 font-medium">{edu.degree}</p>
                                        {edu.location && <p className="text-xs text-gray-400 mt-1 flex items-center gap-1"><MapPin className="w-3 h-3" /> {edu.location}</p>}
                                    </div>
                                )) || <p className="text-gray-400 text-sm">No education added yet.</p>}
                            </div>
                        )}

                        {activeTab === "experience" && (
                            <div className="space-y-6">
                                {data?.experience?.map((job, i: number) => (
                                    <div key={i} className="border border-gray-100 rounded-xl p-5 hover:border-gray-200 transition-colors">
                                        <div className="flex justify-between items-start mb-1">
                                            <h3 className="font-bold text-lg">{job.role}</h3>
                                            <span className="text-xs text-gray-400 font-mono">{job.duration}</span>
                                        </div>
                                        <p className="text-blue-600 font-medium mb-2">{job.company}</p>
                                        {job.description && <p className="text-gray-500 text-sm leading-relaxed">{job.description}</p>}
                                    </div>
                                )) || <p className="text-gray-400 text-sm">No experience added yet.</p>}
                            </div>
                        )}

                        {activeTab === "projects" && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {data?.projects?.map((project, i: number) => (
                                    <div key={i} className="border border-gray-100 rounded-xl p-5 hover:border-gray-200 hover:shadow-sm transition-all group">
                                        <div className="flex items-start justify-between gap-2 mb-2">
                                            <h3 className="font-bold">{project.title}</h3>
                                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-900"><Github className="w-4 h-4" /></a>}
                                                {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-900"><ExternalLink className="w-4 h-4" /></a>}
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-500 leading-relaxed mb-3">{project.desc}</p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {project.tech?.map((t: string, j: number) => (
                                                <span key={j} className="text-[11px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-md font-medium">{t}</span>
                                            ))}
                                        </div>
                                    </div>
                                )) || <p className="text-gray-400 text-sm">No projects added yet.</p>}
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}

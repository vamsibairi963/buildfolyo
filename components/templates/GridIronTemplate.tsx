"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, MapPin } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function GridIronTemplate({ data }: { data: PortfolioData }) {
    return (
        <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-gray-200">
            {/* Strict grid nav */}
            <nav className="border-b border-gray-900 px-0 h-14 grid grid-cols-12 sticky top-0 z-20 bg-white">
                <div className="col-span-3 border-r border-gray-900 flex items-center px-6 font-black text-sm uppercase tracking-widest">
                    {data?.name?.split(" ")[0] || "Dev"}
                </div>
                <div className="col-span-6 border-r border-gray-900 flex items-center justify-center">
                    <span className="text-xs text-gray-400 uppercase tracking-widest">{data?.role || "Engineer"}</span>
                </div>
                <div className="col-span-3 flex items-center justify-end gap-3 px-6">
                    {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-900"><Github className="w-4 h-4" /></a>}
                    {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-500/60 hover:text-yellow-600"><LeetCodeIcon className="w-4 h-4" /></a>}
                </div>
            </nav>

            <div className="grid grid-cols-12 border-b border-gray-900">
                {/* Left: Identity */}
                <div className="col-span-12 md:col-span-4 border-r border-gray-900 p-8 md:p-12 border-b md:border-b-0">
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <div className="w-16 h-16 border border-gray-900 flex items-center justify-center text-3xl font-black mb-6">
                            {data?.name?.charAt(0) || "D"}
                        </div>
                        <h1 className="text-4xl font-black tracking-tighter uppercase leading-none mb-2">{data?.name || "Developer"}</h1>
                        {data?.location && <p className="flex items-center gap-1 text-xs text-gray-400 uppercase tracking-wider mb-6"><MapPin className="w-3 h-3" /> {data.location}</p>}
                        {data?.bio && <p className="text-sm text-gray-500 leading-relaxed mb-8">{data.bio}</p>}
                        <div className="space-y-2">
                            {data?.email && (
                                <a href={`mailto:${data.email}`} className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider border border-gray-900 px-4 py-2.5 hover:bg-gray-900 hover:text-white transition-colors">
                                    <Mail className="w-3.5 h-3.5" /> Contact
                                </a>
                            )}
                            {(data?.socials?.resume || data?.resumeUrl) && (
                                <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider border border-gray-900 bg-gray-900 text-white px-4 py-2.5 hover:bg-white hover:text-gray-900 transition-colors">
                                    <Download className="w-3.5 h-3.5" /> Resume
                                </a>
                            )}
                            {data?.socials?.leetcode && (
                                <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider border border-yellow-400 bg-yellow-400 text-gray-900 px-4 py-2.5 hover:bg-gray-900 hover:text-yellow-400 hover:border-gray-900 transition-colors">
                                    <LeetCodeIcon className="w-3.5 h-3.5" /> LeetCode
                                </a>
                            )}
                        </div>
                    </motion.div>
                </div>

                {/* Right: 8-col strict grid content */}
                <div className="col-span-12 md:col-span-8">
                    {/* Skills */}
                    {data?.skills?.length > 0 && (
                        <div className="border-b border-gray-900 p-8">
                            <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400 mb-4 font-bold">Stack</p>
                            <div className="grid grid-cols-3 md:grid-cols-4 gap-0">
                                {data.skills.map((skill: string, i: number) => (
                                    <div key={i} className="border border-gray-200 p-3 text-xs font-bold uppercase tracking-wide hover:bg-gray-50 transition-colors cursor-default">
                                        {skill}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Experience */}
                    {data?.experience?.length > 0 && (
                        <div className="border-b border-gray-900 p-8">
                            <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400 mb-6 font-bold">Experience</p>
                            <div className="space-y-0">
                                {data.experience.map((job, i: number) => (
                                    <div key={i} className="grid grid-cols-12 border-b border-gray-100 last:border-0 py-4 gap-4">
                                        <div className="col-span-3 text-[10px] text-gray-400 font-mono uppercase pt-0.5">{job.duration}</div>
                                        <div className="col-span-9">
                                            <p className="font-black text-sm uppercase">{job.role}</p>
                                            <p className="text-xs text-gray-500 font-medium mt-0.5">{job.company}</p>
                                            {job.description && <p className="text-xs text-gray-400 mt-2 leading-relaxed">{job.description}</p>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Education */}
                    {data?.education?.length > 0 && (
                        <div className="border-b border-gray-900 p-8">
                            <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400 mb-6 font-bold">Education</p>
                            {data.education.map((edu, i: number) => (
                                <div key={i} className="grid grid-cols-12 border-b border-gray-100 last:border-0 py-4 gap-4">
                                    <div className="col-span-3 text-[10px] text-gray-400 font-mono uppercase pt-0.5">{edu.duration}</div>
                                    <div className="col-span-9">
                                        <p className="font-black text-sm uppercase">{edu.school}</p>
                                        <p className="text-xs text-gray-500 font-medium mt-0.5">{edu.degree}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Projects */}
                    {data?.projects?.length > 0 && (
                        <div className="p-8">
                            <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400 mb-6 font-bold">Projects</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                                {data.projects.map((project, i: number) => (
                                    <div key={i} className="border border-gray-200 p-6 hover:bg-gray-50 transition-colors group">
                                        <div className="flex items-start justify-between gap-2 mb-2">
                                            <h3 className="font-black text-sm uppercase">{project.title}</h3>
                                            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-900"><Github className="w-3.5 h-3.5" /></a>}
                                                {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-900"><ExternalLink className="w-3.5 h-3.5" /></a>}
                                            </div>
                                        </div>
                                        <p className="text-xs text-gray-500 leading-relaxed mb-3">{project.desc}</p>
                                        <div className="flex flex-wrap gap-1">
                                            {project.tech?.map((t: string, j: number) => (
                                                <span key={j} className="text-[10px] text-gray-400 border border-gray-200 px-1.5 py-0.5 font-bold uppercase">{t}</span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

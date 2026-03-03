"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, ExternalLink as LinkIcon, Download, Mail } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function CodeBlockTemplate({ data }: { data: any }) {
    return (
        <div className="min-h-screen bg-[#f5f5f0] text-black font-mono selection:bg-black selection:text-white">
            {/* Top brutalist nav */}
            <nav className="border-b-4 border-black px-6 py-4 flex items-center justify-between bg-white sticky top-0 z-20">
                <span className="font-black text-xl uppercase tracking-tighter border-2 border-black px-3 py-1">
                    {data?.name?.split(" ")[0] || "DEV"}
                </span>
                <div className="flex gap-2">
                    {data?.socials?.github && (
                        <a href={data.socials.github} target="_blank" rel="noreferrer" className="border-2 border-black p-2 hover:bg-black hover:text-white transition-colors">
                            <Github className="w-4 h-4" />
                        </a>
                    )}
                    {data?.socials?.leetcode && (
                        <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="border-2 border-yellow-400 bg-yellow-400 p-2 hover:bg-black hover:border-black hover:text-white transition-colors">
                            <LeetCodeIcon className="w-4 h-4" />
                        </a>
                    )}
                    {(data?.socials?.resume || data?.resumeUrl) && (
                        <a href={data.socials?.resume || data.resumeUrl} target="_blank" rel="noreferrer" className="border-2 border-black px-3 py-1 font-black text-xs hover:bg-black hover:text-white transition-colors flex items-center gap-1">
                            <Download className="w-3 h-3" /> CV
                        </a>
                    )}
                </div>
            </nav>

            <main className="max-w-5xl mx-auto px-6 py-16 space-y-16">
                {/* Hero — code block style */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                    <div className="border-4 border-black bg-white shadow-[8px_8px_0px_0px_#000]">
                        <div className="bg-black text-white px-4 py-2 text-xs flex gap-1">
                            <span className="bg-white/20 px-2 py-0.5 rounded-sm">hero.tsx</span>
                        </div>
                        <div className="p-8">
                            <p className="text-gray-400 text-sm mb-2">{"// ABOUT ME"}</p>
                            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none mb-4 uppercase">
                                {data?.name || "Developer"}
                            </h1>
                            <p className="text-xl font-bold mb-4 text-gray-600">{data?.role || "Software Engineer"}</p>
                            <p className="text-gray-600 leading-relaxed max-w-2xl mb-8 text-sm">{data?.bio || "Building things for the web."}</p>
                            {data?.email && (
                                <a href={`mailto:${data.email}`} className="inline-flex items-center gap-2 border-4 border-black px-6 py-3 font-black uppercase text-sm bg-yellow-400 hover:bg-black hover:text-yellow-400 transition-colors shadow-[4px_4px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1">
                                    <Mail className="w-4 h-4" /> Contact Me
                                </a>
                            )}
                        </div>
                    </div>
                </motion.div>

                {/* Skills */}
                {data?.skills?.length > 0 && (
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <div className="border-4 border-black bg-white shadow-[8px_8px_0px_0px_#000]">
                            <div className="bg-black text-white px-4 py-2 text-xs">{"// TECH STACK"}</div>
                            <div className="p-6 flex flex-wrap gap-3">
                                {data.skills.map((skill: string, i: number) => (
                                    <span key={i} className="border-2 border-black px-3 py-1.5 font-bold text-sm bg-white hover:bg-black hover:text-white transition-colors cursor-default shadow-[2px_2px_0px_0px_#000]">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Experience */}
                {data?.experience?.length > 0 && (
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <div className="border-4 border-black bg-white shadow-[8px_8px_0px_0px_#000]">
                            <div className="bg-black text-white px-4 py-2 text-xs">{"// EXPERIENCE[]"}</div>
                            <div className="divide-y-2 divide-black">
                                {data.experience.map((job: any, i: number) => (
                                    <div key={i} className="p-6">
                                        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                                            <h3 className="text-xl font-black uppercase">{job.role}</h3>
                                            <span className="border-2 border-black px-2 py-0.5 text-xs font-bold">{job.duration}</span>
                                        </div>
                                        <p className="font-bold text-gray-600 mb-2">@ {job.company}</p>
                                        {job.description && <p className="text-sm text-gray-600 leading-relaxed">{job.description}</p>}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Education */}
                {data?.education?.length > 0 && (
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <div className="border-4 border-black bg-white shadow-[8px_8px_0px_0px_#000]">
                            <div className="bg-black text-white px-4 py-2 text-xs">{"// EDUCATION[]"}</div>
                            <div className="divide-y-2 divide-black">
                                {data.education.map((edu: any, i: number) => (
                                    <div key={i} className="p-6 flex flex-wrap items-center justify-between gap-4">
                                        <div>
                                            <h3 className="font-black text-lg uppercase">{edu.school}</h3>
                                            <p className="text-gray-600 font-bold text-sm">{edu.degree}</p>
                                        </div>
                                        <span className="border-2 border-black px-2 py-0.5 text-xs font-bold">{edu.duration}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Projects */}
                {data?.projects?.length > 0 && (
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <div className="border-4 border-black bg-white shadow-[8px_8px_0px_0px_#000]">
                            <div className="bg-black text-white px-4 py-2 text-xs">{"// PROJECTS[]"}</div>
                            <div className="divide-y-2 divide-black">
                                {data.projects.map((project: any, i: number) => (
                                    <div key={i} className="p-6">
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="flex-1">
                                                <h3 className="text-xl font-black uppercase mb-2">{project.title}</h3>
                                                <p className="text-sm text-gray-600 mb-3 leading-relaxed">{project.desc}</p>
                                                {project.tech?.length > 0 && (
                                                    <div className="flex flex-wrap gap-2">
                                                        {project.tech.map((t: string, j: number) => (
                                                            <span key={j} className="text-xs border border-black px-2 py-0.5 font-bold bg-yellow-100">{t}</span>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                            <div className="flex gap-2 shrink-0">
                                                {project.github && (
                                                    <a href={project.github} target="_blank" rel="noreferrer" className="border-2 border-black p-2 hover:bg-black hover:text-white transition-colors">
                                                        <Github className="w-4 h-4" />
                                                    </a>
                                                )}
                                                {project.link && (
                                                    <a href={project.link} target="_blank" rel="noreferrer" className="border-2 border-black p-2 bg-yellow-400 hover:bg-black hover:text-yellow-400 transition-colors">
                                                        <ExternalLink className="w-4 h-4" />
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </main>
        </div>
    );
}

"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, MapPin, Linkedin } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function NeobrutalistGradTemplate({ data }: { data: any }) {
    const accent = "bg-[#FFD600]";
    const border = "border-4 border-black";

    return (
        <div className="min-h-screen bg-[#F5F5F0] font-sans selection:bg-[#FFD600]">
            {/* Header */}
            <nav className={`${border} border-t-0 border-x-0 bg-white sticky top-0 z-20 px-6 py-4 flex items-center justify-between shadow-[0_4px_0_0_#000]`}>
                <span className={`font-black text-2xl uppercase tracking-tighter border-2 border-black px-3 py-1 ${accent}`}>
                    {data?.name?.split(" ")[0] || "DEV"}
                </span>
                <div className="flex gap-2">
                    {data?.socials?.github && (
                        <a href={data.socials.github} target="_blank" rel="noreferrer" className={`${border} p-2 bg-white hover:${accent} transition-colors shadow-[3px_3px_0_0_#000]`}>
                            <Github className="w-5 h-5" />
                        </a>
                    )}
                    {data?.socials?.leetcode && (
                        <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className={`${border} p-2 ${accent} hover:bg-black hover:text-yellow-400 transition-colors shadow-[3px_3px_0_0_#000]`}>
                            <LeetCodeIcon className="w-5 h-5" />
                        </a>
                    )}
                    {(data?.socials?.resume || data?.resumeUrl) && (
                        <a href={data.socials?.resume || data.resumeUrl} target="_blank" rel="noreferrer" className={`${border} px-4 py-2 ${accent} font-black text-sm uppercase hover:bg-black hover:text-[#FFD600] transition-colors shadow-[3px_3px_0_0_#000] flex items-center gap-1`}>
                            <Download className="w-4 h-4" /> CV
                        </a>
                    )}
                </div>
            </nav>

            <main className="max-w-5xl mx-auto px-4 md:px-6 py-12 space-y-8">
                {/* Hero */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                    className={`${border} bg-white p-8 md:p-12 shadow-[8px_8px_0_0_#000]`}
                >
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                        <div className={`w-24 h-24 md:w-32 md:h-32 ${border} ${accent} flex items-center justify-center text-5xl font-black flex-shrink-0`}>
                            {data?.name?.charAt(0) || "D"}
                        </div>
                        <div className="flex-1">
                            <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none mb-3">
                                {data?.name || "Developer"}
                            </h1>
                            <p className={`text-xl font-black uppercase ${accent} border-2 border-black inline-block px-3 py-1 mb-4`}>{data?.role || "Graduate"}</p>
                            {data?.location && <p className="flex items-center gap-1 text-sm text-gray-500 mb-4 font-medium"><MapPin className="w-4 h-4" /> {data.location}</p>}
                            {data?.bio && <p className="text-gray-700 leading-relaxed mb-6 max-w-2xl">{data.bio}</p>}
                            {data?.email && (
                                <a href={`mailto:${data.email}`} className={`inline-flex items-center gap-2 ${border} ${accent} hover:bg-black hover:text-[#FFD600] px-6 py-3 font-black uppercase text-sm transition-colors shadow-[4px_4px_0_0_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1`}>
                                    <Mail className="w-4 h-4" /> Hire Me
                                </a>
                            )}
                        </div>
                    </div>
                </motion.div>

                {/* 2-col: Experience + Skills */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {data?.experience?.length > 0 && (
                        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                            className={`${border} bg-white p-6 shadow-[6px_6px_0_0_#000]`}
                        >
                            <h2 className={`text-2xl font-black uppercase mb-6 ${accent} border-2 border-black inline-block px-3 py-1`}>Experience</h2>
                            <div className="space-y-6">
                                {data.experience.map((job: any, i: number) => (
                                    <div key={i} className="border-l-4 border-black pl-4">
                                        <p className="font-black text-lg uppercase">{job.role}</p>
                                        <p className="font-bold text-gray-600">{job.company}</p>
                                        <p className="text-sm text-gray-400 font-medium mb-1">{job.duration}</p>
                                        {job.description && <p className="text-sm text-gray-600 leading-relaxed">{job.description}</p>}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                    <div className="space-y-8">
                        {data?.skills?.length > 0 && (
                            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                                className={`${border} bg-white p-6 shadow-[6px_6px_0_0_#000]`}
                            >
                                <h2 className={`text-2xl font-black uppercase mb-6 ${accent} border-2 border-black inline-block px-3 py-1`}>Stack</h2>
                                <div className="flex flex-wrap gap-2">
                                    {data.skills.map((skill: string, i: number) => (
                                        <span key={i} className={`${i % 3 === 0 ? accent : "bg-white"} border-2 border-black px-3 py-1.5 font-bold text-sm shadow-[2px_2px_0_0_#000] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-default`}>
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                        {data?.education?.length > 0 && (
                            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                                className={`${border} bg-white p-6 shadow-[6px_6px_0_0_#000]`}
                            >
                                <h2 className={`text-2xl font-black uppercase mb-6 ${accent} border-2 border-black inline-block px-3 py-1`}>School</h2>
                                <div className="space-y-4">
                                    {data.education.map((edu: any, i: number) => (
                                        <div key={i} className="border-l-4 border-black pl-4">
                                            <p className="font-black uppercase">{edu.school}</p>
                                            <p className="text-gray-600 font-bold text-sm">{edu.degree}</p>
                                            <p className="text-gray-400 text-xs font-medium">{edu.duration}</p>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>

                {/* Projects */}
                {data?.projects?.length > 0 && (
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className={`text-3xl font-black uppercase mb-6 ${accent} border-4 border-black inline-block px-4 py-2`}>Projects</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {data.projects.map((project: any, i: number) => (
                                <div key={i} className={`${border} bg-white p-6 shadow-[6px_6px_0_0_#000] hover:shadow-none hover:translate-x-1.5 hover:translate-y-1.5 transition-all`}>
                                    <div className="flex items-start justify-between gap-2 mb-3">
                                        <h3 className="font-black text-xl uppercase">{project.title}</h3>
                                        <div className="flex gap-1">
                                            {project.github && <a href={project.github} target="_blank" rel="noreferrer" className={`${border} p-1.5 hover:${accent} transition-colors`}><Github className="w-4 h-4" /></a>}
                                            {project.link && <a href={project.link} target="_blank" rel="noreferrer" className={`${border} p-1.5 ${accent} hover:bg-black hover:text-yellow-400 transition-colors`}><ExternalLink className="w-4 h-4" /></a>}
                                        </div>
                                    </div>
                                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{project.desc}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech?.map((t: string, j: number) => (
                                            <span key={j} className="border-2 border-black px-2 py-0.5 text-xs font-black bg-black text-white">{t}</span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </main>
        </div>
    );
}

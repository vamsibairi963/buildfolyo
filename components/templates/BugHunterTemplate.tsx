"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Shield, Skull, AlertTriangle, Terminal, Mail } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function BugHunterTemplate({ data }: { data: any }) {
    return (
        <div className="min-h-screen bg-black text-[#FF0040] font-mono selection:bg-[#FF0040] selection:text-black overflow-hidden">
            {/* Scanlines overlay */}
            <div className="fixed inset-0 pointer-events-none z-0"
                style={{
                    backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px)",
                }}
            />

            {/* Header */}
            <div className="sticky top-0 z-20 bg-black border-b-2 border-[#FF0040] px-6 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Skull className="w-6 h-6 text-[#FF0040]" />
                    <span className="text-[#FF0040] font-black text-xl tracking-widest uppercase">
                        {data?.name?.toUpperCase() || "ANON_HACKER"}
                    </span>
                    <span className="text-xs text-[#FF0040]/50 animate-pulse">● ACTIVE</span>
                </div>
                <div className="flex gap-3">
                    {data?.socials?.github && (
                        <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-[#FF0040]/60 hover:text-[#FF0040] transition-colors">
                            <Github className="w-5 h-5" />
                        </a>
                    )}
                    {data?.socials?.leetcode && (
                        <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="w-5 h-5 text-yellow-500/60 hover:text-yellow-400 transition-colors">
                            <LeetCodeIcon className="w-5 h-5" />
                        </a>
                    )}
                    {(data?.socials?.resume || data?.resumeUrl) && (
                        <a href={data.socials?.resume || data.resumeUrl} target="_blank" rel="noreferrer" className="text-xs border border-[#FF0040]/40 px-3 py-1 hover:bg-[#FF0040]/10 transition-colors flex items-center gap-1">
                            <Download className="w-3 h-3" /> DOSSIER
                        </a>
                    )}
                </div>
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-6 py-10 space-y-10">
                {/* Hero */}
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                    <p className="text-[#FF0040]/40 text-xs mb-2 uppercase tracking-[0.3em]">TARGET PROFILE</p>
                    <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-white mb-2 drop-shadow-[0_0_20px_rgba(255,0,64,0.5)]">
                        {data?.name || "HACKER"}
                    </h1>
                    <p className="text-[#FF0040] font-bold text-xl uppercase tracking-widest">{data?.role || "Cyber Security Engineer"}</p>
                    {data?.location && <p className="text-[#FF0040]/50 text-sm mt-1 uppercase">📍 {data.location}</p>}

                    {data?.bio && (
                        <div className="mt-6 border border-[#FF0040]/30 bg-[#FF0040]/5 p-4">
                            <div className="flex items-center gap-2 mb-2 text-xs text-[#FF0040]/50 uppercase">
                                <AlertTriangle className="w-3 h-3" /> SELF REPORT
                            </div>
                            <p className="text-gray-300 leading-relaxed text-sm">{data.bio}</p>
                        </div>
                    )}

                    <div className="flex flex-wrap gap-3 mt-6">
                        {data?.email && (
                            <a href={`mailto:${data.email}`} className="flex items-center gap-2 text-sm border border-[#FF0040] px-4 py-2 text-[#FF0040] hover:bg-[#FF0040] hover:text-black transition-colors font-bold uppercase tracking-wider">
                                <Mail className="w-4 h-4" /> INITIATE CONTACT
                            </a>
                        )}
                    </div>
                </motion.div>

                {/* Skills — threat matrix */}
                {data?.skills?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                        <div className="flex items-center gap-2 mb-4 text-[#FF0040]/60 text-xs uppercase tracking-widest">
                            <Shield className="w-4 h-4" /> ARSENAL / THREAT MATRIX
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                            {data.skills.map((skill: string, i: number) => (
                                <div key={i} className="border border-[#FF0040]/30 bg-[#FF0040]/5 p-3 hover:border-[#FF0040]/80 hover:bg-[#FF0040]/10 transition-all group cursor-default">
                                    <p className="text-xs text-[#FF0040]/40 mb-1 uppercase">LEVEL {(i % 5) + 1}</p>
                                    <p className="text-white font-bold text-sm group-hover:text-[#FF0040] transition-colors">{skill}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Experience */}
                {data?.experience?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                        <div className="flex items-center gap-2 mb-4 text-[#FF0040]/60 text-xs uppercase tracking-widest">
                            <Terminal className="w-4 h-4" /> OPERATION LOG
                        </div>
                        <div className="space-y-4">
                            {data.experience.map((job: any, i: number) => (
                                <div key={i} className="border-l-2 border-[#FF0040]/50 pl-4">
                                    <div className="flex flex-wrap justify-between gap-2 mb-1">
                                        <p className="font-bold text-white uppercase">{job.role}</p>
                                        <span className="text-xs text-[#FF0040]/50 border border-[#FF0040]/20 px-2 py-0.5">{job.duration}</span>
                                    </div>
                                    <p className="text-[#FF0040]/70 text-sm uppercase">@ {job.company}</p>
                                    {job.description && <p className="text-gray-500 text-xs mt-2 leading-relaxed">{job.description}</p>}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Education */}
                {data?.education?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                        <div className="flex items-center gap-2 mb-4 text-[#FF0040]/60 text-xs uppercase tracking-widest">
                            🎓 TRAINING RECORDS
                        </div>
                        <div className="space-y-3">
                            {data.education.map((edu: any, i: number) => (
                                <div key={i} className="flex flex-wrap justify-between gap-2 border border-[#FF0040]/20 p-3 bg-[#FF0040]/5">
                                    <div>
                                        <p className="font-bold text-white">{edu.school}</p>
                                        <p className="text-[#FF0040]/60 text-sm">{edu.degree}</p>
                                    </div>
                                    <span className="text-xs text-[#FF0040]/40 self-center">{edu.duration}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Projects */}
                {data?.projects?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                        <div className="flex items-center gap-2 mb-4 text-[#FF0040]/60 text-xs uppercase tracking-widest">
                            ⚡ EXPLOITS & TOOLS
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {data.projects.map((project: any, i: number) => (
                                <div key={i} className="border border-[#FF0040]/30 bg-black p-4 hover:border-[#FF0040]/70 transition-colors group">
                                    <div className="flex items-start justify-between gap-2 mb-2">
                                        <h3 className="font-black text-white uppercase group-hover:text-[#FF0040] transition-colors">{project.title}</h3>
                                        <div className="flex gap-2 shrink-0">
                                            {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="text-[#FF0040]/40 hover:text-[#FF0040]"><Github className="w-4 h-4" /></a>}
                                            {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="text-[#FF0040]/40 hover:text-[#FF0040]"><ExternalLink className="w-4 h-4" /></a>}
                                        </div>
                                    </div>
                                    <p className="text-gray-500 text-xs mb-3 leading-relaxed">{project.desc}</p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {project.tech?.map((t: string, j: number) => (
                                            <span key={j} className="text-[10px] text-[#FF0040]/60 border border-[#FF0040]/20 px-1.5 py-0.5 uppercase">{t}</span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Footer */}
                <div className="border-t border-[#FF0040]/20 pt-6 text-[#FF0040]/20 text-xs uppercase tracking-widest flex justify-between">
                    <span>END OF PROFILE</span>
                    <span>© {new Date().getFullYear()} {data?.name || "ANON"}</span>
                </div>
            </div>
        </div>
    );
}

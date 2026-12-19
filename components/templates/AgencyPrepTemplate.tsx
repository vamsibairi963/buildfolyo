"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, MapPin } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function AgencyPrepTemplate({ data }: { data: PortfolioData }) {
    return (
        <div className="min-h-screen bg-[#0A0A0A] text-white font-sans">
            {/* Bold agency nav */}
            <div className="sticky top-0 z-20 bg-[#0A0A0A] border-b border-white/10 px-6 py-4 flex items-center justify-between">
                <span className="font-black text-lg tracking-tighter">{data?.name?.toUpperCase() || "AGENCY"}</span>
                <div className="flex items-center gap-4">
                    {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-white/40 hover:text-white text-xs font-bold uppercase tracking-wider">GitHub</a>}
                    {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-400/60 hover:text-yellow-400 flex items-center gap-1 text-xs font-bold uppercase tracking-wider"><LeetCodeIcon className="w-3.5 h-3.5" /> LeetCode</a>}
                    {(data?.socials?.resume || data?.resumeUrl) && <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="text-xs bg-white text-black font-black px-5 py-2 hover:bg-gray-100 transition-colors flex items-center gap-1"><Download className="w-3 h-3" /> RESUME</a>}
                </div>
            </div>

            <div className="px-4 md:px-8 py-0">
                {/* Full-bleed hero */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-white/10 py-20 md:py-28">
                    <p className="text-white/30 text-xs uppercase tracking-[0.5em] mb-6">{data?.role || "Creative Developer"}</p>
                    <h1 className="text-[12vw] md:text-[10vw] font-black tracking-tighter leading-none mb-6 text-white" style={{ lineHeight: 0.9 }}>
                        {data?.name || "Creative\nMaker"}
                    </h1>
                    <div className="flex flex-wrap items-center gap-6 mt-10">
                        {data?.location && <span className="text-white/40 text-sm flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {data.location}</span>}
                        {data?.email && <a href={`mailto:${data.email}`} className="text-white font-bold text-sm hover:text-gray-300 flex items-center gap-1.5"><Mail className="w-4 h-4" /> {data.email}</a>}
                    </div>
                </motion.div>

                {/* Bio strip */}
                {data?.bio && (
                    <div className="border-b border-white/10 py-12 max-w-3xl">
                        <p className="text-2xl text-white/70 leading-relaxed font-light">{data.bio}</p>
                    </div>
                )}

                {/* Skills marquee-style */}
                {data?.skills?.length > 0 && (
                    <div className="border-b border-white/10 py-8">
                        <div className="flex flex-wrap gap-3">
                            {data.skills.map((s: string, i: number) => (
                                <motion.span key={i} whileHover={{ backgroundColor: "#fff", color: "#000" }}
                                    className="will-change-transform text-sm font-bold border border-white/20 text-white/60 px-5 py-2.5 transition-colors cursor-default uppercase tracking-wider">
                                    {s}
                                </motion.span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Projects — large cards */}
                {data?.projects?.length > 0 && (
                    <div className="py-12">
                        <p className="text-white/30 text-xs uppercase tracking-[0.3em] mb-8">Selected Work</p>
                        <div className="space-y-4">
                            {data.projects.map((p, i: number) => (
                                <motion.div key={i} whileHover={{ paddingLeft: "1.5rem" }}
                                    className="will-change-transform border border-white/10 py-6 px-0 hover:border-white/30 transition-all group cursor-default">
                                    <div className="px-6">
                                        <div className="flex justify-between items-start gap-4 mb-2">
                                            <h3 className="text-xl font-black">{p.title}</h3>
                                            <div className="flex gap-3">
                                                {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-white/20 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"><Github className="w-5 h-5" /></a>}
                                                {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-white/20 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"><ExternalLink className="w-5 h-5" /></a>}
                                            </div>
                                        </div>
                                        <p className="text-white/40 text-sm mb-3">{p.desc}</p>
                                        <div className="flex flex-wrap gap-3">{p.tech?.map((t: string, j: number) => <span key={`${t}-${j}`} className="text-[11px] text-white/30 font-bold uppercase tracking-wider">{t}</span>)}</div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Experience + Education 2-col */}
                <div className="grid md:grid-cols-2 gap-0 border-t border-white/10 py-12">
                    {data?.experience?.length > 0 && (
                        <div className="md:border-r border-white/10 md:pr-8">
                            <p className="text-white/30 text-xs uppercase tracking-[0.3em] mb-6">Experience</p>
                            {data.experience.map((j, i: number) => (
                                <div key={i} className="mb-5 border-b border-white/5 pb-5">
                                    <div className="flex justify-between flex-wrap gap-2 mb-0.5"><p className="font-black">{j.role}</p><span className="text-white/30 text-xs">{j.duration}</span></div>
                                    <p className="text-white/50 text-sm">{j.company}</p>
                                    {j.description && <p className="text-white/30 text-xs mt-2 leading-relaxed">{j.description}</p>}
                                </div>
                            ))}
                        </div>
                    )}
                    {data?.education?.length > 0 && (
                        <div className="md:pl-8">
                            <p className="text-white/30 text-xs uppercase tracking-[0.3em] mb-6">Education</p>
                            {data.education.map((e, i: number) => (
                                <div key={i} className="mb-5 border-b border-white/5 pb-5">
                                    <p className="font-black">{e.school}</p>
                                    <p className="text-white/50 text-sm">{e.degree}</p>
                                    <p className="text-white/30 text-xs">{e.duration}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

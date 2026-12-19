"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function TimelineFlowTemplate({ data }: { data: PortfolioData }) {
    type TimelineEntry = { date: string; title: string; sub: string; type: "edu" | "work" | "project"; desc?: string; tech?: string[]; github?: string; link?: string };

    const entries: TimelineEntry[] = [
        ...(data?.education || []).map((e) => ({ date: e.duration, title: e.school, sub: e.degree, type: "edu" as const })),
        ...(data?.experience || []).map((j) => ({ date: j.duration, title: j.role, sub: j.company, type: "work" as const, desc: j.description })),
        ...(data?.projects || []).map((p) => ({ date: "Project", title: p.title, sub: p.desc, type: "project" as const, tech: p.tech, github: p.github, link: p.link })),
    ];

    const typeColor: Record<"edu" | "work" | "project", string> = {
        edu: "bg-sky-500 ring-sky-200",
        work: "bg-violet-500 ring-violet-200",
        project: "bg-rose-500 ring-rose-200",
    };
    const typeBorder: Record<"edu" | "work" | "project", string> = {
        edu: "border-sky-100",
        work: "border-violet-100",
        project: "border-rose-100",
    };

    return (
        <div className="min-h-screen bg-[#FAFAFA] font-sans text-gray-900">
            <div className="sticky top-0 z-20 bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between">
                <span className="font-black">{data?.name || "Developer"}</span>
                <div className="flex items-center gap-3">
                    {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-900"><Github className="w-4 h-4" /></a>}
                    {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-500"><LeetCodeIcon className="w-4 h-4" /></a>}
                    {(data?.socials?.resume || data?.resumeUrl) && <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="text-xs bg-gray-900 text-white px-4 py-1.5 rounded-full font-bold hover:bg-gray-700 flex items-center gap-1"><Download className="w-3 h-3" />Resume</a>}
                </div>
            </div>

            <div className="max-w-3xl mx-auto px-6 py-12">
                {/* Hero */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2">{data?.name || "Developer"}</h1>
                    <p className="text-gray-400 text-lg mb-2">{data?.role || "Engineer"}</p>
                    {data?.location && <p className="text-gray-400 text-sm mb-4">📍 {data.location}</p>}
                    {data?.bio && <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">{data.bio}</p>}
                    <div className="flex flex-wrap justify-center gap-3 mt-6">
                        {data?.email && <a href={`mailto:${data.email}`} className="flex items-center gap-1.5 bg-gray-900 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-gray-700"><Mail className="w-4 h-4" /> Contact</a>}
                        {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 bg-yellow-400 text-gray-900 px-5 py-2 rounded-full text-sm font-black hover:bg-yellow-300"><LeetCodeIcon className="w-4 h-4" /> LeetCode</a>}
                        {(data?.socials?.resume || data?.resumeUrl) && <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 border-2 border-gray-200 px-5 py-2 rounded-full text-sm font-bold hover:border-gray-900 transition-colors"><Download className="w-4 h-4" /> Resume</a>}
                    </div>

                    {/* Legend */}
                    <div className="flex justify-center gap-5 mt-8 text-xs">
                        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-sky-500" />Education</span>
                        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-violet-500" />Experience</span>
                        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-500" />Projects</span>
                    </div>
                </motion.div>

                {/* Skills */}
                {data?.skills?.length > 0 && (
                    <div className="flex flex-wrap gap-2 justify-center mb-12">
                        {data.skills.map((s: string, i: number) => <span key={`${s}-${i}`} className="text-sm bg-white border border-gray-200 text-gray-600 px-4 py-1.5 rounded-full hover:border-gray-400 hover:text-gray-900 transition-colors cursor-default">{s}</span>)}
                    </div>
                )}

                {/* Timeline */}
                <div className="relative">
                    <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-sky-400 via-violet-400 to-rose-400" />
                    <div className="space-y-8 pl-14">
                        {entries.map((entry, i) => (
                            <motion.div key={i} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                                <div className={`absolute left-0 w-8 h-8 rounded-full ${typeColor[entry.type]} ring-4 flex items-center justify-center`}
                                    style={{ top: undefined, transform: "none", position: "static", display: "inline-flex" }}>
                                </div>
                                <div className="relative">
                                    {/* Dot */}
                                    <div className={`absolute -left-14 top-1 w-8 h-8 rounded-full ${typeColor[entry.type]} ring-4 flex-shrink-0`}
                                        style={{ position: "absolute" }} />
                                    <div className={`bg-white rounded-2xl p-5 border-2 ${typeBorder[entry.type]} shadow-sm hover:shadow-md transition-shadow`}>
                                        <div className="flex justify-between items-start flex-wrap gap-2 mb-1">
                                            <h3 className="font-black text-gray-900">{entry.title}</h3>
                                            <div className="flex gap-2">
                                                {entry.github && <a href={entry.github} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-gray-700"><Github className="w-4 h-4" /></a>}
                                                {entry.link && <a href={entry.link} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-gray-700"><ExternalLink className="w-4 h-4" /></a>}
                                            </div>
                                        </div>
                                        <p className="text-sm font-medium text-gray-500 mb-0.5">{entry.sub}</p>
                                        <p className="text-xs text-gray-400 mb-2">{entry.date}</p>
                                        {entry.desc && <p className="text-sm text-gray-500 leading-relaxed">{entry.desc}</p>}
                                        {entry.tech?.length && <div className="flex flex-wrap gap-1.5 mt-2">{entry.tech.map((t, j) => <span key={`${t}-${j}`} className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{t}</span>)}</div>}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, Battery, Wifi } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";
import { useState } from "react";

type Tab = "home" | "exp" | "projects" | "skills";

export default function MobileFirstTemplate({ data }: { data: PortfolioData }) {
    const [tab, setTab] = useState<Tab>("home");

    const tabs: { id: Tab; label: string; icon: string }[] = [
        { id: "home", label: "Home", icon: "🏠" },
        { id: "exp", label: "Work", icon: "💼" },
        { id: "projects", label: "Apps", icon: "🚀" },
        { id: "skills", label: "Skills", icon: "⚡" },
    ];

    return (
        <div className="min-h-screen bg-[#1C1C1E] flex items-start justify-center py-8 font-sans">
            {/* Phone shell */}
            <div className="w-full max-w-[390px] mx-auto bg-[#1C1C1E] rounded-[2.8rem] shadow-[0_40px_80px_rgba(0,0,0,0.6)] overflow-hidden border-[5px] border-[#3A3A3C] relative min-h-[780px] flex flex-col">

                {/* Status bar */}
                <div className="bg-black flex items-center justify-between px-5 pt-3 pb-2 flex-shrink-0">
                    <span className="text-white text-[11px] font-bold">9:41</span>
                    <div className="flex items-center gap-1.5">
                        <Wifi className="w-3.5 h-3.5 text-white" />
                        <Battery className="w-4 h-4 text-white" />
                    </div>
                </div>

                {/* Dynamic Island */}
                <div className="bg-black flex justify-center pb-3">
                    <div className="w-28 h-7 bg-[#111] rounded-full border border-[#2A2A2A]" />
                </div>

                {/* Content area */}
                <div className="flex-1 overflow-y-auto bg-[#F2F2F7]">

                    {/* ── HOME TAB ── */}
                    {tab === "home" && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 space-y-3">
                            {/* Hero card */}
                            <div className="bg-gradient-to-br from-violet-600 to-blue-600 rounded-2xl p-5 text-white shadow-lg shadow-violet-500/30">
                                <div className="w-16 h-16 rounded-2xl bg-white/25 flex items-center justify-center text-3xl font-black mb-3 border border-white/20">
                                    {data?.name?.charAt(0) || "D"}
                                </div>
                                <h1 className="text-2xl font-black mb-0.5 text-white drop-shadow">{data?.name || "Developer"}</h1>
                                <p className="text-violet-100 text-sm font-semibold">{data?.role || "Mobile Developer"}</p>
                                {data?.location && <p className="text-violet-200 text-xs mt-1">📍 {data.location}</p>}
                            </div>

                            {/* Bio */}
                            {data?.bio && (
                                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">About</p>
                                    <p className="text-gray-800 text-sm leading-relaxed font-medium">{data.bio}</p>
                                </div>
                            )}

                            {/* Quick actions */}
                            <div className="grid grid-cols-2 gap-3">
                                {data?.email && (
                                    <a href={`mailto:${data.email}`} className="bg-blue-500 rounded-2xl p-4 flex flex-col gap-2 active:scale-95 transition-transform shadow-sm">
                                        <Mail className="w-5 h-5 text-white" />
                                        <span className="text-xs font-bold text-white">Email</span>
                                    </a>
                                )}
                                {data?.socials?.github && (
                                    <a href={data.socials.github} target="_blank" rel="noreferrer" className="bg-gray-900 rounded-2xl p-4 flex flex-col gap-2 active:scale-95 transition-transform shadow-sm">
                                        <Github className="w-5 h-5 text-white" />
                                        <span className="text-xs font-bold text-white">GitHub</span>
                                    </a>
                                )}
                                {data?.socials?.leetcode && (
                                    <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="bg-yellow-400 rounded-2xl p-4 flex flex-col gap-2 active:scale-95 transition-transform shadow-sm">
                                        <LeetCodeIcon className="w-5 h-5 text-gray-900" />
                                        <span className="text-xs font-bold text-gray-900">LeetCode</span>
                                    </a>
                                )}
                                {(data?.socials?.resume || data?.resumeUrl) && (
                                    <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="bg-violet-600 rounded-2xl p-4 flex flex-col gap-2 active:scale-95 transition-transform shadow-sm">
                                        <Download className="w-5 h-5 text-white" />
                                        <span className="text-xs font-bold text-white">Resume</span>
                                    </a>
                                )}
                            </div>

                            {/* Education */}
                            {data?.education?.length > 0 && (
                                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-3">Education</p>
                                    {data.education.map((e, i: number) => (
                                        <div key={i} className="py-2.5 border-b border-gray-100 last:border-0">
                                            <p className="font-bold text-gray-900 text-sm">{e.school}</p>
                                            <p className="text-xs text-gray-500 font-medium mt-0.5">{e.degree} · {e.duration}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    )}

                    {/* ── WORK TAB ── */}
                    {tab === "exp" && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 space-y-3">
                            <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider px-1">Experience</p>
                            {data?.experience?.length > 0 ? data.experience.map((j, i: number) => (
                                <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                                    <p className="font-bold text-gray-900">{j.role}</p>
                                    <p className="text-blue-600 text-sm font-bold mt-0.5">{j.company}</p>
                                    <p className="text-gray-500 text-xs font-medium mt-0.5">{j.duration}</p>
                                    {j.description && <p className="text-gray-700 text-xs mt-2 leading-relaxed">{j.description}</p>}
                                </div>
                            )) : (
                                <div className="bg-white rounded-2xl p-6 text-center text-gray-400 text-sm">No experience added yet</div>
                            )}
                        </motion.div>
                    )}

                    {/* ── PROJECTS TAB ── */}
                    {tab === "projects" && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 space-y-3">
                            <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider px-1">Projects</p>
                            {data?.projects?.length > 0 ? data.projects.map((p, i: number) => (
                                <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                                    <div className="flex justify-between items-start gap-2 mb-2">
                                        <h3 className="font-bold text-gray-900">{p.title}</h3>
                                        <div className="flex gap-2">
                                            {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="w-8 h-8 bg-gray-100 rounded-xl flex items-center justify-center active:bg-gray-200"><Github className="w-4 h-4 text-gray-700" /></a>}
                                            {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="w-8 h-8 bg-blue-50 rounded-xl flex items-center justify-center active:bg-blue-100"><ExternalLink className="w-4 h-4 text-blue-600" /></a>}
                                        </div>
                                    </div>
                                    <p className="text-gray-700 text-xs leading-relaxed mb-3">{p.desc}</p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {p.tech?.map((t: string, j: number) => (
                                            <span key={j} className="text-[11px] font-bold bg-violet-100 text-violet-700 px-2.5 py-1 rounded-lg border border-violet-200">{t}</span>
                                        ))}
                                    </div>
                                </div>
                            )) : (
                                <div className="bg-white rounded-2xl p-6 text-center text-gray-400 text-sm">No projects added yet</div>
                            )}
                        </motion.div>
                    )}

                    {/* ── SKILLS TAB ── */}
                    {tab === "skills" && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 space-y-3">
                            <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider px-1">Skills & Technologies</p>
                            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                                {data?.skills?.length > 0 ? (
                                    <div className="flex flex-wrap gap-2">
                                        {data.skills.map((s: string, i: number) => (
                                            <span key={i} className="text-sm font-bold bg-violet-600 text-white px-4 py-2 rounded-2xl shadow-sm shadow-violet-200">
                                                {s}
                                            </span>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-gray-400 text-sm text-center py-4">No skills added yet</p>
                                )}
                            </div>
                        </motion.div>
                    )}
                </div>

                {/* Tab bar */}
                <div className="bg-white border-t border-gray-200 px-2 py-1.5 flex items-center justify-around flex-shrink-0 shadow-[0_-1px_8px_rgba(0,0,0,0.07)]">
                    {tabs.map(t => (
                        <button
                            key={t.id}
                            onClick={() => setTab(t.id)}
                            className={`flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-2xl transition-all ${tab === t.id ? "bg-violet-50" : ""
                                }`}
                        >
                            <span className="text-lg leading-none">{t.icon}</span>
                            <span className={`text-[10px] font-bold ${tab === t.id ? "text-violet-600" : "text-gray-500"}`}>{t.label}</span>
                        </button>
                    ))}
                </div>

                {/* Home indicator */}
                <div className="bg-white flex justify-center pb-2 pt-0.5 flex-shrink-0">
                    <div className="w-32 h-1 bg-gray-300 rounded-full" />
                </div>
            </div>
        </div>
    );
}

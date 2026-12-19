"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, GitCommit, CheckCircle2, Circle, ArrowRight } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

type Stage = { label: string; status: "done" | "running" | "pending"; detail?: string };

export default function DevOpsPipelineTemplate({ data }: { data: PortfolioData }) {
    const expStages: Stage[] = (data?.experience || []).map((j) => ({
        label: j.company || "Company",
        status: "done",
        detail: `${j.role} · ${j.duration}`,
    }));

    const eduStages: Stage[] = (data?.education || []).map((e) => ({
        label: e.school || "School",
        status: "done",
        detail: `${e.degree} · ${e.duration}`,
    }));

    const allStages: Stage[] = [
        { label: "Education", status: "done" },
        ...eduStages,
        { label: "First Job", status: "done" },
        ...expStages,
        { label: "Available", status: "running", detail: "Hiring → Open" },
    ];

    const StatusIcon = ({ s }: { s: Stage["status"] }) =>
        s === "done" ? <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" /> :
            s === "running" ? <div className="w-4 h-4 rounded-full border-2 border-blue-400 border-t-transparent animate-spin flex-shrink-0" /> :
                <Circle className="w-4 h-4 text-gray-600 flex-shrink-0" />;

    return (
        <div className="min-h-screen bg-[#0D1117] text-white font-mono">
            {/* Header */}
            <div className="sticky top-0 z-20 bg-[#161B22] border-b border-[#30363D] px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <span className="text-green-400 text-xs font-bold">● CI/CD</span>
                    <span className="text-[#8B949E] text-xs">{data?.name || "Developer"} / career-pipeline</span>
                </div>
                <div className="flex items-center gap-3">
                    {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-[#8B949E] hover:text-white"><Github className="w-4 h-4" /></a>}
                    {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-500/60 hover:text-yellow-400"><LeetCodeIcon className="w-4 h-4" /></a>}
                    {(data?.socials?.resume || data?.resumeUrl) && <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="text-xs bg-green-600 text-white px-3 py-1.5 rounded hover:bg-green-700 flex items-center gap-1"><Download className="w-3 h-3" /> Resume</a>}
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 py-8">
                {/* Identity */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="border border-[#30363D] rounded-xl p-6 mb-6 bg-[#161B22]">
                    <h1 className="text-2xl font-black mb-1">{data?.name || "DevOps Engineer"}</h1>
                    <p className="text-green-400 text-sm mb-2">{data?.role || "DevOps / Platform Engineer"}</p>
                    {data?.location && <p className="text-[#8B949E] text-xs mb-3">📍 {data.location}</p>}
                    {data?.bio && <p className="text-[#8B949E] text-sm leading-relaxed">{data.bio}</p>}
                    <div className="flex flex-wrap gap-2 mt-4">
                        {data?.email && <a href={`mailto:${data.email}`} className="flex items-center gap-1.5 text-xs border border-[#30363D] px-3 py-1.5 rounded hover:bg-[#21262D]"><Mail className="w-3 h-3" /> {data.email}</a>}
                    </div>
                </motion.div>

                {/* Pipeline visualizer */}
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="border border-[#30363D] rounded-xl bg-[#161B22] mb-6 overflow-hidden">
                    <div className="border-b border-[#30363D] px-4 py-3 flex items-center gap-2">
                        <GitCommit className="w-4 h-4 text-[#8B949E]" />
                        <span className="text-xs text-[#8B949E] font-bold uppercase tracking-wider">Career Pipeline</span>
                    </div>
                    <div className="p-4">
                        {allStages.map((stage, i) => (
                            <div key={i} className="flex items-start gap-3 mb-3">
                                <div className="flex flex-col items-center">
                                    <StatusIcon s={stage.status} />
                                    {i < allStages.length - 1 && <div className="w-px h-6 bg-[#30363D] mt-1" />}
                                </div>
                                <div className={`flex-1 pb-2 ${stage.status === "running" ? "text-blue-300" : stage.status === "done" ? "text-[#E6EDF3]" : "text-[#8B949E]"}`}>
                                    <p className="text-sm font-bold">{stage.label}</p>
                                    {stage.detail && <p className="text-xs text-[#8B949E]">{stage.detail}</p>}
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Skills as env vars */}
                {data?.skills?.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="border border-[#30363D] rounded-xl bg-[#161B22] mb-6 overflow-hidden">
                        <div className="border-b border-[#30363D] px-4 py-3 text-xs text-[#8B949E] font-bold uppercase tracking-wider">Environment Variables (Skills)</div>
                        <div className="p-4 space-y-1.5">
                            {data.skills.map((s: string, i: number) => (
                                <div key={i} className="flex items-center gap-2 font-mono text-xs">
                                    <span className="text-blue-400">SKILL_{String(i).padStart(2, "0")}</span>
                                    <ArrowRight className="w-3 h-3 text-[#30363D]" />
                                    <span className="text-green-300">&quot;{s}&quot;</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Projects as jobs */}
                {data?.projects?.length > 0 && (
                    <div>
                        <div className="text-xs text-[#8B949E] font-bold uppercase tracking-wider mb-3">Workflow Jobs (Projects)</div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {data.projects.map((p, i: number) => (
                                <motion.div key={i} whileHover={{ borderColor: "#238636" }} className="will-change-transform border border-[#30363D] rounded-xl p-4 bg-[#161B22] hover:bg-[#21262D] transition-all group">
                                    <div className="flex items-start justify-between gap-2 mb-2">
                                        <div className="flex items-center gap-2">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-green-400 flex-shrink-0" />
                                            <h3 className="text-sm font-bold text-[#E6EDF3]">{p.title}</h3>
                                        </div>
                                        <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                            {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-[#8B949E] hover:text-white"><Github className="w-3.5 h-3.5" /></a>}
                                            {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-[#8B949E] hover:text-white"><ExternalLink className="w-3.5 h-3.5" /></a>}
                                        </div>
                                    </div>
                                    <p className="text-[#8B949E] text-xs leading-relaxed mb-2">{p.desc}</p>
                                    <div className="flex flex-wrap gap-1.5">{p.tech?.map((t: string, j: number) => <span key={`${t}-${j}`} className="text-[10px] border border-[#30363D] px-2 py-0.5 text-[#8B949E]">{t}</span>)}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

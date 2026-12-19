"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, BookOpen, Brain } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

const ModelCard = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="border border-gray-200 rounded-xl overflow-hidden mb-4">
        <div className="bg-gray-50 border-b border-gray-200 px-4 py-2.5 flex items-center gap-2">
            <BookOpen className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">{title}</span>
        </div>
        <div className="p-4">{children}</div>
    </div>
);

export default function AIResearcherTemplate({ data }: { data: PortfolioData }) {
    return (
        <div className="min-h-screen bg-white text-gray-900 font-sans">
            {/* Simple top bar */}
            <div className="sticky top-0 z-20 bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Brain className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-bold text-gray-800">{data?.name || "AI Researcher"}</span>
                </div>
                <div className="flex items-center gap-3">
                    {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-gray-900"><Github className="w-4 h-4" /></a>}
                    {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-600 hover:text-yellow-700"><LeetCodeIcon className="w-4 h-4" /></a>}
                    {(data?.socials?.resume || data?.resumeUrl) && <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 flex items-center gap-1"><Download className="w-3 h-3" /> CV</a>}
                </div>
            </div>

            <div className="max-w-3xl mx-auto px-4 py-10">
                {/* Model Card: Identity */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                    <div className="flex items-start gap-1 mb-1">
                        <span className="text-2xl font-black text-gray-900">{data?.name || "Researcher"}</span>
                    </div>
                    <p className="text-blue-600 font-semibold text-sm mb-3">{data?.role || "AI Researcher"}</p>
                    <div className="flex flex-wrap gap-3 mb-4 text-xs text-gray-500">
                        {data?.location && <span className="flex items-center gap-1">📍 {data.location}</span>}
                        {data?.email && <a href={`mailto:${data.email}`} className="flex items-center gap-1 hover:text-blue-600"><Mail className="w-3 h-3" />{data.email}</a>}
                    </div>
                    {data?.bio && <p className="text-gray-600 leading-relaxed border-l-2 border-blue-200 pl-4 italic text-sm">{data.bio}</p>}
                </motion.div>

                <ModelCard title="Model Details">
                    <div className="grid grid-cols-2 gap-3 text-sm">
                        <div><p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Specializations</p>
                            <div className="flex flex-wrap gap-1.5">{data?.skills?.slice(0, 6).map((s: string, i: number) => <span key={`${s}-${i}`} className="text-xs bg-blue-50 text-blue-700 border border-blue-100 px-2 py-0.5 rounded">{s}</span>)}</div>
                        </div>
                        <div><p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Full Stack</p>
                            <div className="flex flex-wrap gap-1.5">{data?.skills?.slice(6).map((s: string, i: number) => <span key={`${s}-${i + 6}`} className="text-xs bg-gray-100 text-gray-600 border border-gray-200 px-2 py-0.5 rounded">{s}</span>)}</div>
                        </div>
                    </div>
                </ModelCard>

                <ModelCard title="Training Data (Education)">
                    {data?.education?.length > 0 ? data.education.map((e, i: number) => (
                        <div key={i} className="flex justify-between items-start py-2 border-b border-gray-100 last:border-0">
                            <div><p className="font-bold text-sm text-gray-900">{e.school}</p><p className="text-xs text-gray-500">{e.degree}</p></div>
                            <span className="text-xs text-gray-400 font-mono">{e.duration}</span>
                        </div>
                    )) : <p className="text-gray-400 text-sm">No data</p>}
                </ModelCard>

                <ModelCard title="Deployment History (Experience)">
                    {data?.experience?.length > 0 ? data.experience.map((j, i: number) => (
                        <div key={i} className="py-3 border-b border-gray-100 last:border-0">
                            <div className="flex justify-between items-baseline gap-2"><p className="font-bold text-sm">{j.role}</p><span className="text-xs text-gray-400 font-mono">{j.duration}</span></div>
                            <p className="text-blue-600 text-xs font-medium">{j.company}</p>
                            {j.description && <p className="text-gray-500 text-xs mt-1 leading-relaxed">{j.description}</p>}
                        </div>
                    )) : <p className="text-gray-400 text-sm">No data</p>}
                </ModelCard>

                <ModelCard title="Research & Projects">
                    <div className="space-y-4">
                        {data?.projects?.map((p, i: number) => (
                            <div key={i} className="hover:bg-gray-50 p-2 rounded-lg transition-colors group">
                                <div className="flex items-start justify-between gap-2 mb-1">
                                    <h3 className="font-bold text-sm text-gray-900">{p.title}</h3>
                                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                                        {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-700"><Github className="w-4 h-4" /></a>}
                                        {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-700"><ExternalLink className="w-4 h-4" /></a>}
                                    </div>
                                </div>
                                <p className="text-xs text-gray-500 leading-relaxed mb-2">{p.desc}</p>
                                <div className="flex flex-wrap gap-1.5">{p.tech?.map((t: string, j: number) => <span key={`${t}-${j}`} className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded font-mono">{t}</span>)}</div>
                            </div>
                        ))}
                    </div>
                </ModelCard>

                {/* Links */}
                <div className="flex flex-wrap gap-3 mt-6">
                    {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"><Github className="w-4 h-4" /> GitHub Profile</a>}
                    {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm border border-yellow-200 bg-yellow-50 text-yellow-700 px-4 py-2 rounded-lg hover:bg-yellow-100 transition-colors"><LeetCodeIcon className="w-4 h-4" /> LeetCode</a>}
                    {data?.email && <a href={`mailto:${data.email}`} className="flex items-center gap-2 text-sm border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"><Mail className="w-4 h-4" /> Email</a>}
                </div>
            </div>
        </div>
    );
}

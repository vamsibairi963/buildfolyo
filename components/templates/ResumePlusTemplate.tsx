"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion } from "framer-motion";
import { Github, ExternalLink, Download } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

const ResumeSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="mb-6">
        <div className="grid grid-cols-[140px_1fr] gap-4">
            <div className="text-right"><h2 className="text-[11px] font-black uppercase tracking-widest text-gray-500 pt-0.5">{title}</h2></div>
            <div className="border-l-2 border-gray-200 pl-5">{children}</div>
        </div>
    </div>
);

export default function ResumePlusTemplate({ data }: { data: PortfolioData }) {
    return (
        <div className="min-h-screen bg-white font-sans text-gray-900">
            <div className="max-w-3xl mx-auto px-8 py-12">
                {/* Resume header */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-3">
                        <div>
                            <h1 className="text-4xl font-black tracking-tight">{data?.name || "Full Name"}</h1>
                            <p className="text-gray-500 font-medium mt-0.5">{data?.role || "Professional Title"}</p>
                        </div>
                        <div className="text-right text-sm text-gray-500 space-y-0.5">
                            {data?.email && <div><a href={`mailto:${data.email}`} className="hover:text-blue-600">{data.email}</a></div>}
                            {data?.location && <div>{data.location}</div>}
                            {data?.socials?.github && <div><a href={data.socials.github} target="_blank" rel="noreferrer" className="hover:text-blue-600">{data.socials.github.replace("https://", "")}</a></div>}
                            {data?.socials?.leetcode && <div><a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="hover:text-yellow-600 flex items-center justify-end gap-1"><LeetCodeIcon className="w-3 h-3" /> LeetCode</a></div>}
                        </div>
                    </div>
                    <div className="border-t-4 border-gray-900 mb-1" />
                    <div className="border-t border-gray-300" />
                    {(data?.socials?.resume || data?.resumeUrl) && (
                        <div className="mt-3 flex justify-end">
                            <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="text-xs flex items-center gap-1 text-blue-600 hover:text-blue-800 font-semibold"><Download className="w-3 h-3" /> Download PDF</a>
                        </div>
                    )}
                </motion.div>

                {data?.bio && (
                    <ResumeSection title="Summary">
                        <p className="text-sm text-gray-600 leading-relaxed">{data.bio}</p>
                    </ResumeSection>
                )}

                {data?.experience?.length > 0 && (
                    <ResumeSection title="Experience">
                        <div className="space-y-5">
                            {data.experience.map((j, i: number) => (
                                <div key={i}>
                                    <div className="flex justify-between flex-wrap gap-2 mb-0.5">
                                        <p className="font-bold text-sm text-gray-900">{j.role}</p>
                                        <span className="text-xs text-gray-500">{j.duration}</span>
                                    </div>
                                    <p className="text-xs text-gray-500 mb-1">{j.company}{j.location ? `, ${j.location}` : ""}</p>
                                    {j.description && <p className="text-sm text-gray-600 leading-relaxed">{j.description}</p>}
                                </div>
                            ))}
                        </div>
                    </ResumeSection>
                )}

                {data?.education?.length > 0 && (
                    <ResumeSection title="Education">
                        <div className="space-y-3">
                            {data.education.map((e, i: number) => (
                                <div key={i}>
                                    <div className="flex justify-between flex-wrap gap-2">
                                        <p className="font-bold text-sm">{e.school}</p>
                                        <span className="text-xs text-gray-500">{e.duration}</span>
                                    </div>
                                    <p className="text-xs text-gray-500">{e.degree}{e.location ? `, ${e.location}` : ""}</p>
                                </div>
                            ))}
                        </div>
                    </ResumeSection>
                )}

                {data?.skills?.length > 0 && (
                    <ResumeSection title="Skills">
                        <p className="text-sm text-gray-700 leading-relaxed">{data.skills.join("  ·  ")}</p>
                    </ResumeSection>
                )}

                {data?.projects?.length > 0 && (
                    <ResumeSection title="Projects">
                        <div className="space-y-4">
                            {data.projects.map((p, i: number) => (
                                <div key={i}>
                                    <div className="flex items-baseline justify-between flex-wrap gap-2 mb-0.5">
                                        <p className="font-bold text-sm">{p.title}</p>
                                        <div className="flex gap-3">
                                            {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline flex items-center gap-0.5"><Github className="w-3 h-3" /> Source</a>}
                                            {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline flex items-center gap-0.5"><ExternalLink className="w-3 h-3" /> Demo</a>}
                                        </div>
                                    </div>
                                    {p.tech?.length > 0 && <p className="text-xs text-gray-400 mb-0.5 italic">{p.tech.join(", ")}</p>}
                                    <p className="text-sm text-gray-600 leading-relaxed">{p.desc}</p>
                                </div>
                            ))}
                        </div>
                    </ResumeSection>
                )}
            </div>
        </div>
    );
}

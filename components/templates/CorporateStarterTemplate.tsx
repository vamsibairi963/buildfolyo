"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, MapPin } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="mb-6">
        <div className="flex items-center gap-3 mb-3">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gray-700">{title}</h2>
            <div className="flex-1 h-px bg-gray-300" />
        </div>
        {children}
    </div>
);

export default function CorporateStarterTemplate({ data }: { data: PortfolioData }) {
    return (
        <div className="min-h-screen bg-white text-gray-900 font-serif">
            <div className="max-w-3xl mx-auto px-8 py-12">
                {/* Header */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center border-b-2 border-gray-900 pb-6 mb-8">
                    <h1 className="text-4xl font-black tracking-tight mb-1">{data?.name || "Full Name"}</h1>
                    <p className="text-lg text-gray-600 font-sans font-medium">{data?.role || "Professional Title"}</p>
                    <div className="flex flex-wrap justify-center gap-4 mt-3 text-sm text-gray-500 font-sans">
                        {data?.email && <a href={`mailto:${data.email}`} className="flex items-center gap-1 hover:text-gray-900"><Mail className="w-3.5 h-3.5" /> {data.email}</a>}
                        {data?.location && <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {data.location}</span>}
                        {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-gray-900"><Github className="w-3.5 h-3.5" /> GitHub</a>}
                        {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-yellow-600 text-yellow-500"><LeetCodeIcon className="w-3.5 h-3.5" /> LeetCode</a>}
                        {(data?.socials?.resume || data?.resumeUrl) && <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-blue-700 hover:text-blue-900 font-semibold"><Download className="w-3.5 h-3.5" /> Download CV</a>}
                    </div>
                </motion.div>

                {data?.bio && <Section title="Professional Summary"><p className="text-gray-600 leading-relaxed font-sans">{data.bio}</p></Section>}

                {data?.experience?.length > 0 && (
                    <Section title="Professional Experience">
                        {data.experience.map((j, i: number) => (
                            <div key={i} className="mb-4 font-sans">
                                <div className="flex justify-between items-baseline flex-wrap gap-2">
                                    <h3 className="font-bold text-gray-900">{j.role}</h3>
                                    <span className="text-sm text-gray-500">{j.duration}</span>
                                </div>
                                <p className="text-sm font-semibold text-gray-600 mb-1">{j.company}{j.location ? ` — ${j.location}` : ""}</p>
                                {j.description && <p className="text-sm text-gray-600 leading-relaxed">{j.description}</p>}
                            </div>
                        ))}
                    </Section>
                )}

                {data?.education?.length > 0 && (
                    <Section title="Education">
                        {data.education.map((e, i: number) => (
                            <div key={i} className="mb-3 font-sans flex justify-between items-baseline flex-wrap gap-2">
                                <div><h3 className="font-bold text-gray-900">{e.school}</h3><p className="text-sm text-gray-600">{e.degree}</p></div>
                                <span className="text-sm text-gray-500">{e.duration}</span>
                            </div>
                        ))}
                    </Section>
                )}

                {data?.skills?.length > 0 && (
                    <Section title="Core Competencies">
                        <div className="font-sans grid grid-cols-2 md:grid-cols-3 gap-1">
                            {data.skills.map((s: string, i: number) => <div key={`${s}-${i}`} className="flex items-start gap-2 text-sm text-gray-700"><span className="text-gray-400 mt-0.5">▸</span>{s}</div>)}
                        </div>
                    </Section>
                )}

                {data?.projects?.length > 0 && (
                    <Section title="Notable Projects">
                        {data.projects.map((p, i: number) => (
                            <div key={i} className="mb-3 font-sans">
                                <div className="flex items-baseline justify-between gap-2 flex-wrap">
                                    <h3 className="font-bold text-gray-900">{p.title}</h3>
                                    <div className="flex gap-3">
                                        {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-xs text-blue-700 hover:underline flex items-center gap-1"><Github className="w-3 h-3" /> Source</a>}
                                        {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-xs text-blue-700 hover:underline flex items-center gap-1"><ExternalLink className="w-3 h-3" /> Live</a>}
                                    </div>
                                </div>
                                <p className="text-sm text-gray-600 leading-relaxed">{p.desc}</p>
                                {p.tech?.length > 0 && <p className="text-xs text-gray-400 mt-1">{p.tech.join(" · ")}</p>}
                            </div>
                        ))}
                    </Section>
                )}
            </div>
        </div>
    );
}

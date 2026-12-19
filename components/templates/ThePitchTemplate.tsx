"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";
import { useState } from "react";

type Slide = { label: string; content: React.ReactNode };

export default function ThePitchTemplate({ data }: { data: PortfolioData }) {
    const [current, setCurrent] = useState(0);

    const slides: Slide[] = [
        // Slide 0: Title
        {
            label: "Intro",
            content: (
                <div className="flex flex-col items-center justify-center h-full text-center px-12">
                    <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-violet-600 to-blue-500 flex items-center justify-center text-4xl font-black text-white mb-8">
                        {data?.name?.charAt(0) || "D"}
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black tracking-tighter mb-3">{data?.name || "Developer"}</h1>
                    <p className="text-2xl text-gray-400 mb-4">{data?.role || "Software Engineer"}</p>
                    {data?.location && <p className="text-gray-400 text-sm mb-6 flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {data.location}</p>}
                    <div className="flex flex-wrap justify-center gap-3 mt-2">
                        {data?.email && <a href={`mailto:${data.email}`} className="flex items-center gap-2 bg-gray-900 text-white font-bold px-6 py-3 rounded-2xl hover:bg-gray-700"><Mail className="w-4 h-4" /> Contact</a>}
                        {(data?.socials?.resume || data?.resumeUrl) && <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="flex items-center gap-2 border-2 border-gray-200 font-bold px-6 py-3 rounded-2xl hover:border-gray-400"><Download className="w-4 h-4" /> Resume</a>}
                        {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-yellow-400 text-gray-900 font-black px-6 py-3 rounded-2xl hover:bg-yellow-300"><LeetCodeIcon className="w-4 h-4" /> LeetCode</a>}
                    </div>
                </div>
            ),
        },
        // Slide 1: Bio
        ...(data?.bio ? [{
            label: "About",
            content: (
                <div className="flex flex-col justify-center h-full px-12 max-w-3xl mx-auto">
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">About Me</p>
                    <p className="text-3xl leading-relaxed text-gray-700 font-light">{data.bio}</p>
                </div>
            ),
        }] : []),
        // Slide 2: Skills
        ...(data?.skills?.length ? [{
            label: "Skills",
            content: (
                <div className="flex flex-col justify-center h-full px-12">
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-8 text-center">Technical Skills</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        {data.skills.map((s: string, i: number) => (
                            <motion.div key={i} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: i * 0.05 }}
                                className="bg-white border-2 border-gray-100 text-gray-800 font-black text-lg px-6 py-3 rounded-2xl shadow-sm">
                                {s}
                            </motion.div>
                        ))}
                    </div>
                </div>
            ),
        }] : []),
        // Slide 3: Experience
        ...(data?.experience?.length ? [{
            label: "Experience",
            content: (
                <div className="flex flex-col justify-center h-full px-12">
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-8">Work Experience</p>
                    <div className="space-y-6">
                        {data.experience.map((j, i: number) => (
                            <motion.div key={i} initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.1 }}
                                className="flex gap-5 items-start bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                                <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-blue-500 rounded-xl flex items-center justify-center text-white font-black text-lg flex-shrink-0">
                                    {j.company?.charAt(0)}
                                </div>
                                <div>
                                    <div className="flex justify-between flex-wrap gap-2"><p className="font-black">{j.role}</p><span className="text-gray-400 text-sm">{j.duration}</span></div>
                                    <p className="text-violet-600 font-semibold text-sm">{j.company}</p>
                                    {j.description && <p className="text-gray-500 text-sm mt-1 leading-relaxed">{j.description}</p>}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            ),
        }] : []),
        // Projects slides (one per project)
        ...(data?.projects || []).map((p) => ({
            label: p.title,
            content: (
                <div className="flex flex-col justify-center h-full px-12 max-w-3xl mx-auto">
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Project</p>
                    <h2 className="text-4xl font-black mb-3">{p.title}</h2>
                    <p className="text-xl text-gray-500 leading-relaxed mb-6">{p.desc}</p>
                    <div className="flex flex-wrap gap-3 mb-6">
                        {p.tech?.map((t: string, j: number) => <span key={`${t}-${j}`} className="text-sm bg-violet-50 text-violet-700 font-bold px-4 py-2 rounded-xl">{t}</span>)}
                    </div>
                    <div className="flex gap-4">
                        {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 border-2 border-gray-200 font-bold px-5 py-2.5 rounded-xl hover:border-gray-400"><Github className="w-4 h-4" /> Source Code</a>}
                        {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-violet-600 text-white font-bold px-5 py-2.5 rounded-xl hover:bg-violet-700"><ExternalLink className="w-4 h-4" /> Live Demo</a>}
                    </div>
                </div>
            ),
        })),
        // Last slide: CTA
        {
            label: "Hire Me",
            content: (
                <div className="flex flex-col items-center justify-center h-full text-center px-12">
                    <h2 className="text-5xl font-black mb-4">Let&apos;s Build Something.</h2>
                    <p className="text-gray-400 text-xl mb-8">Open to full-time roles, internships, and freelance work.</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        {data?.email && <a href={`mailto:${data.email}`} className="bg-gray-900 text-white font-black px-8 py-4 rounded-2xl text-lg hover:bg-gray-700"><Mail className="inline w-5 h-5 mr-2" />{data.email}</a>}
                        {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="bg-yellow-400 text-gray-900 font-black px-8 py-4 rounded-2xl text-lg hover:bg-yellow-300 flex items-center gap-2"><LeetCodeIcon className="w-5 h-5" /> LeetCode</a>}
                        {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="border-2 border-gray-900 font-black px-8 py-4 rounded-2xl text-lg hover:bg-gray-900 hover:text-white transition-colors flex items-center gap-2"><Github className="w-5 h-5" /> GitHub</a>}
                    </div>
                </div>
            ),
        },
    ];

    const go = (dir: 1 | -1) => setCurrent(c => Math.max(0, Math.min(slides.length - 1, c + dir)));

    return (
        <div className="h-screen flex flex-col bg-[#F8F9FA] font-sans text-gray-900 overflow-hidden">
            {/* Deck toolbar */}
            <div className="bg-white border-b border-gray-100 px-4 py-2.5 flex items-center justify-between flex-shrink-0">
                <div className="flex items-center gap-2">
                    {slides.map((_, i) => (
                        <button key={i} onClick={() => setCurrent(i)} className={`w-2 h-2 rounded-full transition-all ${i === current ? "bg-gray-900 w-5" : "bg-gray-300"}`} />
                    ))}
                </div>
                <span className="text-xs text-gray-400 font-mono">{current + 1} / {slides.length}</span>
                <div className="flex items-center gap-2">
                    {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-900"><Github className="w-4 h-4" /></a>}
                    {(data?.socials?.resume || data?.resumeUrl) && <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="text-xs bg-gray-900 text-white px-4 py-1.5 rounded-lg font-bold hover:bg-gray-700 flex items-center gap-1"><Download className="w-3 h-3" /> Resume</a>}
                </div>
            </div>

            {/* Slide area */}
            <div className="flex-1 relative overflow-hidden">
                <motion.div key={current} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.25 }}
                    className="absolute inset-0 overflow-y-auto py-8">
                    {slides[current].content}
                </motion.div>
            </div>

            {/* Nav arrows */}
            <div className="bg-white border-t border-gray-100 px-6 py-3 flex items-center justify-between flex-shrink-0">
                <button onClick={() => go(-1)} disabled={current === 0} className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
                    <ChevronLeft className="w-5 h-5" /> Previous
                </button>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{slides[current].label}</span>
                <button onClick={() => go(1)} disabled={current === slides.length - 1} className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
                    Next <ChevronRight className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}

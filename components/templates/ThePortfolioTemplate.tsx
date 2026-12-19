"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, MapPin } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function ThePortfolioTemplate({ data }: { data: PortfolioData }) {
    return (
        <div className="min-h-screen bg-white font-sans text-gray-900">
            {/* Standard portfolio nav */}
            <nav className="sticky top-0 z-20 bg-white/90 backdrop-blur-xl border-b border-gray-100 px-6 py-4 flex items-center justify-between shadow-sm">
                <span className="font-black text-gray-900">{data?.name || "Portfolio"}</span>
                <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-500">
                    <a href="#about" className="hover:text-gray-900 transition-colors">About</a>
                    <a href="#experience" className="hover:text-gray-900 transition-colors">Experience</a>
                    <a href="#projects" className="hover:text-gray-900 transition-colors">Projects</a>
                </div>
                <div className="flex items-center gap-3">
                    {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-900"><Github className="w-4 h-4" /></a>}
                    {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-500"><LeetCodeIcon className="w-4 h-4" /></a>}
                    {data?.email && <a href={`mailto:${data.email}`} className="text-xs border border-gray-200 px-4 py-1.5 rounded-full font-bold hover:bg-gray-50 transition-colors">Hire Me</a>}
                    {(data?.socials?.resume || data?.resumeUrl) && <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="text-xs bg-gray-900 text-white px-4 py-1.5 rounded-full font-bold hover:bg-gray-700 flex items-center gap-1"><Download className="w-3 h-3" /> Resume</a>}
                </div>
            </nav>

            {/* Hero */}
            <section id="about" className="max-w-5xl mx-auto px-6 py-24">
                <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
                    <p className="text-sm font-semibold text-gray-400 mb-4">👋 Hello, I&apos;m</p>
                    <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none mb-4">{data?.name || "Developer"}</h1>
                    <p className="text-2xl text-gray-400 font-light mb-6">{data?.role || "Software Engineer"}</p>
                    {data?.bio && <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-2xl">{data.bio}</p>}
                    <div className="flex flex-wrap items-center gap-4">
                        {data?.email && <motion.a whileHover={{ scale: 1.02 }} href={`mailto:${data.email}`} className="will-change-transform bg-gray-900 text-white font-bold px-6 py-3 rounded-2xl hover:bg-gray-700 transition-colors flex items-center gap-2"><Mail className="w-4 h-4" /> Get In Touch</motion.a>}
                        {(data?.socials?.resume || data?.resumeUrl) && <motion.a whileHover={{ scale: 1.02 }} href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="will-change-transform border-2 border-gray-200 font-bold px-6 py-3 rounded-2xl hover:border-gray-400 transition-colors flex items-center gap-2"><Download className="w-4 h-4" /> Download Resume</motion.a>}
                    </div>
                    {data?.location && <p className="text-gray-400 text-sm mt-4 flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {data.location}</p>}
                </motion.div>
            </section>

            {/* Skills */}
            {data?.skills?.length > 0 && (
                <section className="border-y border-gray-100 bg-gray-50 py-12">
                    <div className="max-w-5xl mx-auto px-6">
                        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6 text-center">Technologies & Skills</p>
                        <div className="flex flex-wrap justify-center gap-3">
                            {data.skills.map((s: string, i: number) => (
                                <motion.span key={i} whileHover={{ scale: 1.05, backgroundColor: "#111827", color: "#ffffff" }}
                                    className="will-change-transform font-semibold text-sm bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl shadow-sm transition-all cursor-default">
                                    {s}
                                </motion.span>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Experience */}
            {data?.experience?.length > 0 && (
                <section id="experience" className="max-w-5xl mx-auto px-6 py-20">
                    <h2 className="text-2xl font-black mb-10">Work Experience</h2>
                    <div className="space-y-8">
                        {data.experience.map((j, i: number) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                                className="flex gap-6 items-start">
                                <div className="flex-shrink-0 w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-lg font-black text-gray-400">
                                    {j.company?.charAt(0) || "C"}
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between flex-wrap gap-2 mb-0.5">
                                        <h3 className="font-black text-gray-900">{j.role}</h3>
                                        <span className="text-sm text-gray-400">{j.duration}</span>
                                    </div>
                                    <p className="text-gray-500 font-semibold text-sm mb-2">{j.company}</p>
                                    {j.description && <p className="text-gray-600 leading-relaxed text-sm">{j.description}</p>}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>
            )}

            {/* Education */}
            {data?.education?.length > 0 && (
                <section className="bg-gray-50 border-y border-gray-100 py-16">
                    <div className="max-w-5xl mx-auto px-6">
                        <h2 className="text-2xl font-black mb-8">Education</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {data.education.map((e, i: number) => (
                                <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                                    className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                                    <p className="font-black text-gray-900 mb-0.5">{e.school}</p>
                                    <p className="text-gray-500 text-sm">{e.degree}</p>
                                    <p className="text-gray-400 text-xs mt-1">{e.duration}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Projects */}
            {data?.projects?.length > 0 && (
                <section id="projects" className="max-w-5xl mx-auto px-6 py-20">
                    <h2 className="text-2xl font-black mb-10">Featured Projects</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {data.projects.map((p, i: number) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                                whileHover={{ y: -6, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                                className="will-change-transform bg-white rounded-2xl p-6 border border-gray-100 shadow-sm group transition-all">
                                <div className="flex justify-between items-start gap-2 mb-3">
                                    <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-lg font-black text-gray-500">
                                        {p.title?.charAt(0)}
                                    </div>
                                    <div className="flex gap-2">
                                        {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-gray-700 opacity-0 group-hover:opacity-100 transition-opacity"><Github className="w-4 h-4" /></a>}
                                        {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-gray-700 opacity-0 group-hover:opacity-100 transition-opacity"><ExternalLink className="w-4 h-4" /></a>}
                                    </div>
                                </div>
                                <h3 className="font-black text-gray-900 mb-2">{p.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed mb-3">{p.desc}</p>
                                <div className="flex flex-wrap gap-2">{p.tech?.map((t: string, j: number) => <span key={`${t}-${j}`} className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-lg font-semibold">{t}</span>)}</div>
                            </motion.div>
                        ))}
                    </div>
                </section>
            )}

            {/* Footer CTA */}
            <footer className="bg-gray-900 text-white py-20 text-center px-6">
                <h2 className="text-3xl font-black mb-3">Let&apos;s Work Together</h2>
                <p className="text-gray-400 mb-6">Open to full-time roles and freelance projects</p>
                <div className="flex flex-wrap justify-center gap-4">
                    {data?.email && <a href={`mailto:${data.email}`} className="bg-white text-gray-900 font-black px-8 py-3 rounded-2xl hover:bg-gray-100">Email Me</a>}
                    {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="bg-yellow-400 text-gray-900 font-black px-8 py-3 rounded-2xl hover:bg-yellow-300 flex items-center gap-2"><LeetCodeIcon className="w-5 h-5" /> LeetCode</a>}
                </div>
            </footer>
        </div>
    );
}

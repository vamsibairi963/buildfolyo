"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Download, Mail, Github, ExternalLink, MapPin, Linkedin, Twitter, ArrowRight } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

// Scale-on-enter reveal — Apple's signature animation
function ScaleReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });
    return (
        <motion.div ref={ref}
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}>
            {children}
        </motion.div>
    );
}

// Fade-up — used for body text
function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-50px" });
    return (
        <motion.div ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay, ease: "easeOut" }}>
            {children}
        </motion.div>
    );
}

export default function AppleKeynoteTemplate({ data }: { data: PortfolioData }) {
    const containerRef = useRef<HTMLDivElement>(null);

    return (
        <div ref={containerRef} className="bg-white text-[#1d1d1f] font-sans overflow-x-hidden selection:bg-blue-100">
            {/* ── Fixed top nav ── */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-black/5">
                <div className="max-w-5xl mx-auto px-6 h-12 flex items-center justify-between">
                    <span className="text-sm font-bold text-[#1d1d1f]">{data?.name?.split(" ")[0] || "Portfolio"}</span>
                    <div className="flex items-center gap-6">
                        {data?.email && <a href={`mailto:${data.email}`} className="text-xs text-[#6e6e73] hover:text-[#1d1d1f] transition-colors font-medium">Contact</a>}
                        {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-xs text-[#6e6e73] hover:text-[#1d1d1f] transition-colors font-medium">GitHub</a>}
                        {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-xs text-yellow-600 hover:text-yellow-500 transition-colors font-bold flex items-center gap-1"><LeetCodeIcon className="w-3 h-3" />LeetCode</a>}
                        {(data?.socials?.resume || data?.resumeUrl) && (
                            <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer"
                                className="text-xs bg-[#0071e3] text-white px-3.5 py-1.5 rounded-full font-bold hover:bg-[#0077ed] transition-colors">
                                Resume
                            </a>
                        )}
                    </div>
                </div>
            </nav>

            {/* ── HERO ── */}
            <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-12 pb-24">
                <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.5 }}
                    className="text-[#6e6e73] text-sm font-semibold uppercase tracking-widest mb-6">
                    {data?.role || "Software Engineer"}
                </motion.p>

                <div className="overflow-hidden mb-8">
                    <motion.h1
                        initial={{ y: "100%" }} animate={{ y: 0 }}
                        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        className="font-black text-[#1d1d1f] tracking-tighter leading-none"
                        style={{ fontSize: "clamp(3rem, 10vw, 8rem)" }}>
                        {data?.name || "Your Name"}
                    </motion.h1>
                </div>

                {data?.bio && (
                    <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }}
                        className="text-[#6e6e73] text-lg md:text-xl max-w-2xl leading-relaxed mb-12 font-light">
                        {data.bio}
                    </motion.p>
                )}

                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }}
                    className="flex flex-wrap justify-center gap-3">
                    {(data?.socials?.resume || data?.resumeUrl) && (
                        <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer"
                            className="flex items-center gap-2 bg-[#0071e3] text-white font-bold px-7 py-3.5 rounded-2xl text-sm hover:bg-[#0077ed] transition-colors shadow-lg shadow-blue-500/20">
                            <Download className="w-4 h-4" /> Download Resume
                        </a>
                    )}
                    {data?.email && (
                        <a href={`mailto:${data.email}`}
                            className="flex items-center gap-2 border border-[#d2d2d7] text-[#1d1d1f] font-bold px-7 py-3.5 rounded-2xl text-sm hover:bg-[#f5f5f7] transition-colors">
                            <Mail className="w-4 h-4" /> Say Hello
                        </a>
                    )}
                    {data?.socials?.leetcode && (
                        <a href={data.socials.leetcode} target="_blank" rel="noreferrer"
                            className="flex items-center gap-2 bg-yellow-400 text-gray-900 font-bold px-7 py-3.5 rounded-2xl text-sm hover:bg-yellow-300 transition-colors">
                            <LeetCodeIcon className="w-4 h-4" /> LeetCode
                        </a>
                    )}
                </motion.div>

                {data?.location && (
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
                        className="text-[#86868b] text-sm mt-8 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" /> {data.location}
                    </motion.p>
                )}
            </section>

            {/* ── SKILLS — pill grid ── */}
            {data?.skills?.length > 0 && (
                <section className="py-24 bg-[#f5f5f7] px-6">
                    <div className="max-w-5xl mx-auto">
                        <ScaleReveal>
                            <p className="text-center text-[#1d1d1f] text-[10px] font-black uppercase tracking-[0.4em] mb-12">Technical Stack</p>
                        </ScaleReveal>
                        <div className="flex flex-wrap justify-center gap-3">
                            {data.skills.map((s: string, i: number) => (
                                <ScaleReveal key={i} delay={i * 0.04}>
                                    <motion.span whileHover={{ scale: 1.07, backgroundColor: "#e8f0fe", borderColor: "#0071e3", color: "#0071e3" }}
                                        transition={{ type: "spring", stiffness: 400, damping: 20 }}
                                        className="will-change-transform inline-block border border-[#d2d2d7] bg-white text-[#1d1d1f] font-bold text-sm px-5 py-2.5 rounded-2xl cursor-default shadow-sm transition-all">
                                        {s}
                                    </motion.span>
                                </ScaleReveal>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ── EXPERIENCE ── */}
            {data?.experience?.length > 0 && (
                <section className="py-24 px-6 max-w-5xl mx-auto">
                    <ScaleReveal>
                        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#86868b] mb-16">Career</p>
                    </ScaleReveal>
                    <div className="space-y-0 divide-y divide-[#d2d2d7]">
                        {data.experience.map((j, i: number) => (
                            <FadeUp key={i} delay={i * 0.08}>
                                <div className="py-10 group flex flex-col md:flex-row md:items-center gap-4 md:justify-between">
                                    <div className="flex-1">
                                        <h3 className="text-2xl font-black text-[#1d1d1f] mb-0.5 group-hover:text-[#0071e3] transition-colors">{j.role}</h3>
                                        <p className="text-[#0071e3] font-bold mb-2">{j.company}</p>
                                        {j.description && <p className="text-[#6e6e73] text-sm leading-relaxed max-w-xl">{j.description}</p>}
                                    </div>
                                    <div className="flex-shrink-0 text-right">
                                        <span className="text-[#86868b] text-sm font-mono">{j.duration}</span>
                                        {j.location && <p className="text-[#86868b] text-xs mt-0.5">{j.location}</p>}
                                    </div>
                                </div>
                            </FadeUp>
                        ))}
                    </div>
                </section>
            )}

            {/* ── EDUCATION ── */}
            {data?.education?.length > 0 && (
                <section className="py-24 bg-[#f5f5f7] px-6">
                    <div className="max-w-5xl mx-auto">
                        <ScaleReveal>
                            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#86868b] mb-12">Education</p>
                        </ScaleReveal>
                        <div className="grid md:grid-cols-2 gap-4">
                            {data.education.map((e, i: number) => (
                                <ScaleReveal key={i} delay={i * 0.1}>
                                    <div className="bg-white rounded-3xl p-7 border border-[#d2d2d7] shadow-sm hover:shadow-md transition-shadow">
                                        <p className="font-black text-[#1d1d1f] text-lg mb-0.5">{e.school}</p>
                                        <p className="text-[#0071e3] font-bold text-sm">{e.degree}</p>
                                        <p className="text-[#86868b] text-xs mt-2 font-mono">{e.duration}</p>
                                    </div>
                                </ScaleReveal>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ── PROJECTS ── */}
            {data?.projects?.length > 0 && (
                <section className="py-24 px-6 max-w-5xl mx-auto">
                    <ScaleReveal>
                        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#86868b] mb-16">Selected Work</p>
                    </ScaleReveal>
                    <div className="grid md:grid-cols-2 gap-5">
                        {data.projects.map((p, i: number) => (
                            <ScaleReveal key={i} delay={i * 0.08}>
                                <motion.div whileHover={{ y: -6, boxShadow: "0 20px 60px rgba(0,0,0,0.10)" }}
                                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                                    className="will-change-transform bg-[#f5f5f7] rounded-3xl p-7 group border border-transparent hover:border-[#d2d2d7] transition-all cursor-default">
                                    <div className="flex justify-between items-start gap-3 mb-3">
                                        <h3 className="font-black text-[#1d1d1f] text-xl group-hover:text-[#0071e3] transition-colors">{p.title}</h3>
                                        <div className="flex gap-2">
                                            {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-[#86868b] hover:text-[#1d1d1f] transition-colors"><Github className="w-5 h-5" /></a>}
                                            {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-[#86868b] hover:text-[#0071e3] transition-colors"><ExternalLink className="w-5 h-5" /></a>}
                                        </div>
                                    </div>
                                    <p className="text-[#6e6e73] text-sm leading-relaxed mb-4">{p.desc}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {p.tech?.map((t: string, j: number) => (
                                            <span key={j} className="text-xs font-bold bg-white text-[#1d1d1f] border border-[#d2d2d7] px-3 py-1.5 rounded-xl">{t}</span>
                                        ))}
                                    </div>
                                </motion.div>
                            </ScaleReveal>
                        ))}
                    </div>
                </section>
            )}

            {/* ── FOOTER ── */}
            <footer className="bg-[#f5f5f7] border-t border-[#d2d2d7] py-16 px-6">
                <div className="max-w-5xl mx-auto">
                    <ScaleReveal>
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                            <div>
                                <h2 className="font-black text-3xl text-[#1d1d1f] mb-1">Let&apos;s work together.</h2>
                                {data?.email && <a href={`mailto:${data.email}`} className="text-[#0071e3] font-bold text-sm flex items-center gap-1 hover:underline">{data.email} <ArrowRight className="w-3.5 h-3.5" /></a>}
                            </div>
                            <div className="flex gap-4">
                                {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-[#86868b] hover:text-[#1d1d1f] transition-colors"><Github className="w-5 h-5" /></a>}
                                {data?.socials?.linkedin && <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="text-[#86868b] hover:text-[#0071e3] transition-colors"><Linkedin className="w-5 h-5" /></a>}
                                {data?.socials?.twitter && <a href={data.socials.twitter} target="_blank" rel="noreferrer" className="text-[#86868b] hover:text-sky-500 transition-colors"><Twitter className="w-5 h-5" /></a>}
                                {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-500 hover:text-yellow-400 transition-colors"><LeetCodeIcon className="w-5 h-5" /></a>}
                            </div>
                        </div>
                        <div className="border-t border-[#d2d2d7] mt-10 pt-6 text-[#86868b] text-xs">
                            © {new Date().getFullYear()} {data?.name || "Portfolio"} · {data?.role || "Developer"}
                        </div>
                    </ScaleReveal>
                </div>
            </footer>
        </div>
    );
}

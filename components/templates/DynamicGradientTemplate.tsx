"use client";
import type { PortfolioData } from "@/types/portfolio";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import { Download, Mail, Github, ExternalLink, MapPin, Linkedin, Twitter, ArrowRight } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-70px" });
    return (
        <motion.div ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}>
            {children}
        </motion.div>
    );
}

// Section color mapping
const sectionColors: Record<string, string[]> = {
    hero: ["#0f0c29", "#302b63", "#24243e"],
    skills: ["#1a1a2e", "#16213e", "#0f3460"],
    experience: ["#0d0d0d", "#1a0533", "#0f0c29"],
    education: ["#051937", "#004d7a", "#008793"],
    projects: ["#0f2027", "#203a43", "#2c5364"],
    footer: ["#000000", "#0f0c29", "#0d0d0d"],
};

function SectionWrapper({ sectionKey, children }: { sectionKey: string; children: React.ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const colors = sectionColors[sectionKey] || sectionColors.hero;
    const bg1 = useTransform(scrollYProgress, [0, 0.5, 1], colors);
    return (
        <motion.section ref={ref} style={{ backgroundColor: bg1 }} className="relative py-20 px-6 md:px-16 border-t border-white/5 transition-colors duration-200">
            <div className="max-w-6xl mx-auto">
                {children}
            </div>
        </motion.section>
    );
}

export default function DynamicGradientTemplate({ data }: { data: PortfolioData }) {
    const heroRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
    const heroOpacity = useTransform(heroScroll, [0, 0.8], [1, 0]);
    const heroY = useTransform(heroScroll, [0, 1], [0, -50]);

    return (
        <div className="bg-[#0f0c29] text-white font-sans overflow-x-hidden">

            {/* ── HERO — deep purple/black start ── */}
            <motion.section ref={heroRef} className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 max-w-6xl mx-auto"
                style={{ background: "linear-gradient(160deg, #0f0c29, #302b63, #24243e)" }}>
                <motion.div style={{ opacity: heroOpacity, y: heroY }} className="will-change-transform">
                    <motion.p initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                        className="text-white/30 text-xs font-black uppercase tracking-[0.45em] mb-8">
                        {data?.role || "Software Engineer"}
                    </motion.p>

                    <div className="overflow-hidden mb-5">
                        <motion.h1 initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            className="font-black tracking-tighter leading-none text-white"
                            style={{ fontSize: "clamp(3rem, 11vw, 9rem)" }}>
                            {data?.name || "Developer"}
                        </motion.h1>
                    </div>

                    <motion.div initial={{ width: 0 }} animate={{ width: "5rem" }} transition={{ delay: 0.9, duration: 0.6 }}
                        className="h-[2px] bg-gradient-to-r from-purple-400 to-transparent rounded-full mb-6" />

                    {data?.bio && (
                        <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                            className="text-white/50 text-base md:text-xl max-w-2xl leading-relaxed mb-10 font-light">
                            {data.bio}
                        </motion.p>
                    )}

                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }}
                        className="flex flex-wrap gap-3">
                        {(data?.socials?.resume || data?.resumeUrl) && (
                            <motion.a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer"
                                whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.97 }}
                                className="will-change-transform flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-black text-sm px-7 py-3.5 rounded-2xl transition-colors shadow-lg shadow-purple-600/30">
                                <Download className="w-4 h-4" /> Resume
                            </motion.a>
                        )}
                        {data?.socials?.leetcode && (
                            <motion.a href={data.socials.leetcode} target="_blank" rel="noreferrer"
                                whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.97 }}
                                className="will-change-transform flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-black text-sm px-7 py-3.5 rounded-2xl transition-colors">
                                <LeetCodeIcon className="w-4 h-4" /> LeetCode
                            </motion.a>
                        )}
                        {data?.email && (
                            <motion.a href={`mailto:${data.email}`}
                                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                                className="will-change-transform flex items-center gap-2 border border-white/20 text-white font-bold text-sm px-7 py-3.5 rounded-2xl hover:bg-white/10 transition-colors">
                                <Mail className="w-4 h-4" /> Contact
                            </motion.a>
                        )}
                        {data?.socials?.github && (
                            <motion.a href={data.socials.github} target="_blank" rel="noreferrer"
                                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                                className="will-change-transform flex items-center gap-2 border border-white/15 text-white font-bold text-sm px-7 py-3.5 rounded-2xl hover:bg-white/8 transition-colors">
                                <Github className="w-4 h-4" /> GitHub
                            </motion.a>
                        )}
                    </motion.div>
                    {data?.location && (
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}
                            className="text-white/20 text-sm mt-8 flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5" /> {data.location}
                        </motion.p>
                    )}
                </motion.div>
            </motion.section>

            {/* ── SKILLS — dark navy morph ── */}
            {data?.skills?.length > 0 && (
                <SectionWrapper sectionKey="skills">
                    <Reveal><p className="text-white/20 text-[10px] font-black uppercase tracking-[0.45em] mb-10">Stack</p></Reveal>
                    <div className="flex flex-wrap gap-3">
                        {data.skills.map((s: string, i: number) => (
                            <Reveal key={i} delay={i * 0.03}>
                                <motion.span
                                    whileHover={{ scale: 1.08, backgroundColor: "rgba(168,85,247,0.4)", borderColor: "rgba(168,85,247,0.6)", color: "#e9d5ff" }}
                                    transition={{ type: "spring", stiffness: 350, damping: 18 }}
                                    className="will-change-transform inline-block border border-white/10 bg-white/[0.05] text-white/60 font-bold text-sm px-5 py-2.5 rounded-2xl cursor-default">
                                    {s}
                                </motion.span>
                            </Reveal>
                        ))}
                    </div>
                </SectionWrapper>
            )}

            {/* ── EXPERIENCE — burgundy/purple ── */}
            {data?.experience?.length > 0 && (
                <SectionWrapper sectionKey="experience">
                    <Reveal><p className="text-white/20 text-[10px] font-black uppercase tracking-[0.45em] mb-14">Career</p></Reveal>
                    {data.experience.map((j, i: number) => (
                        <Reveal key={i} delay={i * 0.1}>
                            <div className="py-8 border-b border-white/5 group">
                                <div className="flex flex-wrap justify-between items-baseline gap-3 mb-1">
                                    <h3 className="font-black text-xl text-white group-hover:text-purple-300 transition-colors">{j.role}</h3>
                                    <span className="text-white/25 text-xs font-mono">{j.duration}</span>
                                </div>
                                <p className="text-purple-400 font-bold text-sm mb-2">{j.company}</p>
                                {j.description && <p className="text-white/40 text-sm leading-relaxed">{j.description}</p>}
                            </div>
                        </Reveal>
                    ))}
                </SectionWrapper>
            )}

            {/* ── EDUCATION — deep teal morph ── */}
            {data?.education?.length > 0 && (
                <SectionWrapper sectionKey="education">
                    <Reveal><p className="text-white/20 text-[10px] font-black uppercase tracking-[0.45em] mb-12">Education</p></Reveal>
                    <div className="grid md:grid-cols-2 gap-4">
                        {data.education.map((e, i: number) => (
                            <Reveal key={i} delay={i * 0.1}>
                                <div className="border border-white/10 bg-white/5 backdrop-blur-sm rounded-2xl p-6 hover:border-cyan-500/30 transition-colors">
                                    <p className="font-black text-white">{e.school}</p>
                                    <p className="text-cyan-400 text-sm font-semibold mt-0.5">{e.degree}</p>
                                    <p className="text-white/20 text-xs mt-2 font-mono">{e.duration}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </SectionWrapper>
            )}

            {/* ── PROJECTS — dark teal/slate ── */}
            {data?.projects?.length > 0 && (
                <SectionWrapper sectionKey="projects">
                    <Reveal><p className="text-white/20 text-[10px] font-black uppercase tracking-[0.45em] mb-12">Projects</p></Reveal>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {data.projects.map((p, i: number) => (
                            <Reveal key={i} delay={i * 0.07}>
                                <motion.div whileHover={{ y: -6, borderColor: "rgba(34,211,238,0.4)" }}
                                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                                    className="will-change-transform border border-white/10 bg-white/5 backdrop-blur-sm rounded-2xl p-6 h-full flex flex-col group">
                                    <div className="flex justify-between items-start gap-3 mb-3">
                                        <h3 className="font-black text-white group-hover:text-cyan-300 transition-colors">{p.title}</h3>
                                        <div className="flex gap-2">
                                            {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-white/20 hover:text-white transition-colors"><Github className="w-4 h-4" /></a>}
                                            {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-white/20 hover:text-cyan-400 transition-colors"><ExternalLink className="w-4 h-4" /></a>}
                                        </div>
                                    </div>
                                    <p className="text-white/45 text-sm leading-relaxed flex-1 mb-4">{p.desc}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {p.tech?.map((t: string, j: number) => <span key={`${t}-${j}`} className="text-[11px] font-bold bg-cyan-500/10 text-cyan-300/70 border border-cyan-500/20 px-2.5 py-1 rounded-lg">{t}</span>)}
                                    </div>
                                </motion.div>
                            </Reveal>
                        ))}
                    </div>
                </SectionWrapper>
            )}

            {/* ── FOOTER ── */}
            <SectionWrapper sectionKey="footer">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h2 className="font-black text-4xl text-white mb-1">Let&apos;s connect.</h2>
                        {data?.email && (
                            <a href={`mailto:${data.email}`} className="flex items-center gap-1.5 text-white/40 hover:text-white text-sm font-bold transition-colors">
                                {data.email} <ArrowRight className="w-3.5 h-3.5" />
                            </a>
                        )}
                    </div>
                    <div className="flex gap-4">
                        {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-white/25 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>}
                        {data?.socials?.linkedin && <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="text-white/25 hover:text-blue-400 transition-colors"><Linkedin className="w-5 h-5" /></a>}
                        {data?.socials?.twitter && <a href={data.socials.twitter} target="_blank" rel="noreferrer" className="text-white/25 hover:text-sky-400 transition-colors"><Twitter className="w-5 h-5" /></a>}
                        {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-400/50 hover:text-yellow-400 transition-colors"><LeetCodeIcon className="w-5 h-5" /></a>}
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
}

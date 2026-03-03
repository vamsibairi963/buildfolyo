"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import { Download, Mail, Github, ExternalLink, MapPin, Linkedin, Twitter, User, Briefcase, GraduationCap, FolderOpen } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";


// Text unscramble effect on entry
function ScrambleText({ text, trigger }: { text: string; trigger: boolean }) {
    const [displayed, setDisplayed] = useState(text);
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%";

    useEffect(() => {
        if (!trigger) return;
        let iteration = 0;
        const total = text.length;
        const interval = setInterval(() => {
            setDisplayed(
                text.split("").map((ch, i) => {
                    if (ch === " ") return " ";
                    if (i < iteration) return text[i];
                    return chars[Math.floor(Math.random() * chars.length)];
                }).join("")
            );
            iteration += 0.7;
            if (iteration >= total) {
                setDisplayed(text);
                clearInterval(interval);
            }
        }, 28);
        return () => clearInterval(interval);
    }, [trigger, text]);

    return <span className="font-mono">{displayed}</span>;
}

function ScrambleReveal({ text, className = "" }: { text: string; className?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-40px" });
    return <span ref={ref} className={className}><ScrambleText text={text} trigger={inView} /></span>;
}

// Left sticky profile card
function ProfileCard({ data, activeSection }: { data: any; activeSection: string }) {
    const scrollTo = useCallback((id: string) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, []);

    const navItems = [
        { icon: <User className="w-3.5 h-3.5" />, label: "Bio", id: "section-bio" },
        { icon: <Briefcase className="w-3.5 h-3.5" />, label: "Experience", id: "section-experience" },
        { icon: <GraduationCap className="w-3.5 h-3.5" />, label: "Education", id: "section-education" },
        { icon: <FolderOpen className="w-3.5 h-3.5" />, label: "Projects", id: "section-projects" },
    ];

    return (
        <div className="sticky top-0 h-screen flex flex-col justify-center p-8 border-r border-white/8">
            {/* Avatar placeholder with initials */}
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center mb-6 shadow-xl shadow-violet-500/20">
                <span className="text-white font-black text-xl">
                    {(data?.name || "?").split(" ").map((n: string) => n[0]).join("").slice(0, 2).toUpperCase()}
                </span>
            </div>

            <h2 className="font-black text-white text-xl leading-tight mb-1">{data?.name || "Your Name"}</h2>
            <p className="text-violet-400 font-bold text-sm mb-4">{data?.role || "Developer"}</p>

            {data?.location && <p className="text-white/25 text-xs flex items-center gap-1.5 mb-6"><MapPin className="w-3 h-3" />{data.location}</p>}

            {/* Nav pills — clickable, scroll to section */}
            <div className="space-y-1 mb-8">
                {navItems.map(({ icon, label, id }) => {
                    const isActive = activeSection === id;
                    return (
                        <button key={id} onClick={() => scrollTo(id)}
                            className={`w-full flex items-center gap-2.5 text-xs font-bold py-2 px-3 rounded-lg text-left transition-all ${isActive
                                    ? "bg-violet-500/20 text-violet-300"
                                    : "text-white/30 hover:text-white hover:bg-white/5"
                                }`}>
                            <span className={isActive ? "text-violet-400" : "text-white/30"}>{icon}</span>
                            {label}
                            {isActive && <span className="ml-auto w-1 h-1 rounded-full bg-violet-400" />}
                        </button>
                    );
                })}
            </div>

            {/* CTAs */}
            <div className="space-y-2">
                {(data?.socials?.resume || data?.resumeUrl) && (
                    <a href={data.socials?.resume || data.resumeUrl} target="_blank" rel="noreferrer"
                        className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-black text-xs px-4 py-2.5 rounded-xl transition-colors w-full justify-center">
                        <Download className="w-3.5 h-3.5" /> Resume
                    </a>
                )}
                {data?.socials?.leetcode && (
                    <a href={data.socials.leetcode} target="_blank" rel="noreferrer"
                        className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-black text-xs px-4 py-2.5 rounded-xl transition-colors w-full justify-center">
                        <LeetCodeIcon className="w-3.5 h-3.5" /> LeetCode
                    </a>
                )}
                {data?.email && (
                    <a href={`mailto:${data.email}`}
                        className="flex items-center gap-2 border border-white/15 text-white/60 hover:text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-colors w-full justify-center">
                        <Mail className="w-3.5 h-3.5" /> {data.email}
                    </a>
                )}
            </div>

            {/* Socials row */}
            <div className="flex gap-3 mt-6">
                {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-white/20 hover:text-white transition-colors"><Github className="w-4 h-4" /></a>}
                {data?.socials?.linkedin && <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="text-white/20 hover:text-blue-400 transition-colors"><Linkedin className="w-4 h-4" /></a>}
                {data?.socials?.twitter && <a href={data.socials.twitter} target="_blank" rel="noreferrer" className="text-white/20 hover:text-sky-400 transition-colors"><Twitter className="w-4 h-4" /></a>}
            </div>
        </div>
    );
}

// Chapter block: title + scrolled content with unscramble + section ID for nav
function Chapter({ title, icon, sectionId, children }: { title: string; icon: React.ReactNode; sectionId: string; children: React.ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });
    return (
        <motion.div ref={ref} id={sectionId}
            initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="py-16 border-b border-white/5 scroll-mt-8">
            <div className="flex items-center gap-3 mb-8">
                <span className="text-violet-400/50">{icon}</span>
                <span className="text-[11px] font-black uppercase tracking-[0.4em] text-white/25">{title}</span>
            </div>
            {children}
        </motion.div>
    );
}

export default function ScrollyTellerTemplate({ data }: { data: any }) {
    const [activeSection, setActiveSection] = useState("section-bio");

    // Track which section is currently in view
    useEffect(() => {
        const sectionIds = ["section-bio", "section-experience", "section-education", "section-projects"];
        const observers: IntersectionObserver[] = [];
        sectionIds.forEach((id) => {
            const el = document.getElementById(id);
            if (!el) return;
            const obs = new IntersectionObserver(
                ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
                { root: null, rootMargin: "-30% 0px -60% 0px", threshold: 0 }
            );
            obs.observe(el);
            observers.push(obs);
        });
        return () => observers.forEach((o) => o.disconnect());
    }, []);

    return (
        <div className="bg-[#06060E] text-white font-sans overflow-x-hidden">
            <div className="flex min-h-screen">

                {/* ── LEFT: Fixed profile card (hidden on mobile) ── */}
                <div className="hidden md:block w-64 lg:w-72 flex-shrink-0">
                    <ProfileCard data={data} activeSection={activeSection} />
                </div>

                {/* ── RIGHT: Scrollable chapters ── */}
                <div className="flex-1 px-6 md:px-12 py-12">

                    {/* Mobile hero (shown only on mobile) */}
                    <div className="md:hidden mb-12">
                        <h1 className="font-black text-3xl text-white mb-1">{data?.name || "Developer"}</h1>
                        <p className="text-violet-400 font-bold text-sm mb-4">{data?.role}</p>
                        <div className="flex flex-wrap gap-2">
                            {(data?.socials?.resume || data?.resumeUrl) && (
                                <a href={data.socials?.resume || data.resumeUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 bg-violet-600 text-white text-xs font-bold px-4 py-2 rounded-xl"><Download className="w-3 h-3" /> Resume</a>
                            )}
                            {data?.socials?.leetcode && (
                                <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 bg-yellow-400 text-gray-900 text-xs font-bold px-4 py-2 rounded-xl"><LeetCodeIcon className="w-3 h-3" /> LeetCode</a>
                            )}
                        </div>
                    </div>

                    {/* BIO chapter */}
                    {data?.bio && (
                        <Chapter title="About" sectionId="section-bio" icon={<User className="w-4 h-4" />}>
                            <p className="text-white/60 text-lg leading-relaxed font-light">
                                <ScrambleReveal text={data.bio} />
                            </p>
                            {data?.skills?.length > 0 && (
                                <div className="flex flex-wrap gap-2 mt-6">
                                    {data.skills.map((s: string, i: number) => (
                                        <span key={i} className="text-sm font-bold border border-white/10 bg-white/[0.04] text-white/55 px-4 py-2 rounded-2xl">
                                            <ScrambleReveal text={s} />
                                        </span>
                                    ))}
                                </div>
                            )}
                        </Chapter>
                    )}

                    {/* EXPERIENCE chapter */}
                    {data?.experience?.length > 0 && (
                        <Chapter title="Experience" sectionId="section-experience" icon={<Briefcase className="w-4 h-4" />}>
                            <div className="space-y-8">
                                {data.experience.map((j: any, i: number) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="mt-2 w-1.5 flex-shrink-0">
                                            <div className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                                        </div>
                                        <div>
                                            <h3 className="font-black text-white text-lg">
                                                <ScrambleReveal text={j.role} />
                                            </h3>
                                            <p className="text-violet-400 font-bold text-sm mb-0.5">{j.company}</p>
                                            <p className="text-white/25 text-xs font-mono mb-2">{j.duration}</p>
                                            {j.description && <p className="text-white/45 text-sm leading-relaxed">{j.description}</p>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Chapter>
                    )}

                    {/* EDUCATION chapter */}
                    {data?.education?.length > 0 && (
                        <Chapter title="Education" sectionId="section-education" icon={<GraduationCap className="w-4 h-4" />}>
                            <div className="space-y-5">
                                {data.education.map((e: any, i: number) => (
                                    <div key={i} className="border border-white/8 bg-white/[0.03] rounded-2xl p-5">
                                        <p className="font-black text-white">
                                            <ScrambleReveal text={e.school} />
                                        </p>
                                        <p className="text-violet-400 text-sm font-semibold mt-0.5">{e.degree}</p>
                                        <p className="text-white/20 text-xs mt-1 font-mono">{e.duration}</p>
                                    </div>
                                ))}
                            </div>
                        </Chapter>
                    )}

                    {/* PROJECTS chapter */}
                    {data?.projects?.length > 0 && (
                        <Chapter title="Projects" sectionId="section-projects" icon={<FolderOpen className="w-4 h-4" />}>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {data.projects.map((p: any, i: number) => (
                                    <motion.div key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, margin: "-40px" }}
                                        transition={{ delay: i * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                                        whileHover={{ y: -4, borderColor: "rgba(139,92,246,0.4)" }}
                                        className="will-change-transform border border-white/8 bg-white/[0.04] rounded-2xl p-5 group flex flex-col">
                                        <div className="flex justify-between items-start gap-3 mb-2">
                                            <h3 className="font-black text-white group-hover:text-violet-300 transition-colors">
                                                <ScrambleReveal text={p.title} />
                                            </h3>
                                            <div className="flex gap-1.5 flex-shrink-0">
                                                {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-white/20 hover:text-white transition-colors"><Github className="w-4 h-4" /></a>}
                                                {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-white/20 hover:text-violet-400 transition-colors"><ExternalLink className="w-4 h-4" /></a>}
                                            </div>
                                        </div>
                                        <p className="text-white/40 text-sm leading-relaxed flex-1 mb-3">{p.desc}</p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {p.tech?.map((t: string, j: number) => <span key={j} className="text-[11px] font-bold bg-violet-500/10 text-violet-300/70 border border-violet-500/20 px-2.5 py-1 rounded-lg">{t}</span>)}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </Chapter>
                    )}

                    {/* FOOTER */}
                    <div className="py-16">
                        <h2 className="font-black text-3xl md:text-4xl text-white mb-3">Let's build something.</h2>
                        <p className="text-white/30 mb-6 font-light">Open to opportunities and collaborations.</p>
                        <div className="flex flex-wrap gap-3">
                            {data?.email && (
                                <a href={`mailto:${data.email}`} className="flex items-center gap-2 bg-white text-gray-900 font-black text-sm px-6 py-3 rounded-2xl hover:bg-gray-100 transition-colors shadow-lg">
                                    <Mail className="w-4 h-4" /> {data.email}
                                </a>
                            )}
                            {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-white/25 hover:text-white transition-colors mt-3"><Github className="w-5 h-5" /></a>}
                            {data?.socials?.linkedin && <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="text-white/25 hover:text-blue-400 transition-colors mt-3"><Linkedin className="w-5 h-5" /></a>}
                            {data?.socials?.twitter && <a href={data.socials.twitter} target="_blank" rel="noreferrer" className="text-white/25 hover:text-sky-400 transition-colors mt-3"><Twitter className="w-5 h-5" /></a>}
                            {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-400/50 hover:text-yellow-400 transition-colors mt-3"><LeetCodeIcon className="w-5 h-5" /></a>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

"use client";
import type { PortfolioData } from "@/types/portfolio";
import { useMounted } from "@/lib/hooks/useMounted";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect, useCallback, useMemo } from "react";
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

// Left fixed profile card (Desktop/Tablet)
function ProfileCard({ data, activeSection, scrollTo, navItems }: { data: PortfolioData; activeSection: string, scrollTo: (id: string) => void, navItems: { icon: React.ReactNode; label: string; id: string }[] }) {
    return (
        <div className="h-full flex flex-col justify-center p-8 bg-[#06060E]">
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
                    <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer"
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

export default function ScrollyTellerTemplate({ data }: { data: PortfolioData }) {
    const mounted = useMounted();
    const [visibleSection, setActiveSection] = useState("");


    // Strict existence checks for conditional rendering
    const hasData = (arr: unknown) => Array.isArray(arr) && arr.length > 0;
    
    const hasBio = Boolean(data?.bio);
    const hasExperience = hasData(data?.experience);
    const hasEducation = hasData(data?.education);
    const hasProjects = hasData(data?.projects);

    // Dynamic Navigation Generation - ONLY creates links for sections that exist
    const navItems = useMemo(() => {
        const items = [];
        if (hasBio) items.push({ icon: <User className="w-4 h-4" />, label: "Bio", id: "section-bio" });
        if (hasExperience) items.push({ icon: <Briefcase className="w-4 h-4" />, label: "Experience", id: "section-experience" });
        if (hasEducation) items.push({ icon: <GraduationCap className="w-4 h-4" />, label: "Education", id: "section-education" });
        if (hasProjects) items.push({ icon: <FolderOpen className="w-4 h-4" />, label: "Projects", id: "section-projects" });
        return items;
    }, [hasBio, hasExperience, hasEducation, hasProjects]);

    const scrollTo = useCallback((id: string) => {
        const el = document.getElementById(id);
        if (el) {
            // Offset for mobile so the header/footer doesn't cover content
            const yOffset = -20; 
            const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
            window.scrollTo({ top: y, behavior: "smooth" });
        }
    }, []);

    const activeSection = navItems.some(item => item.id === visibleSection) ? visibleSection : navItems[0]?.id;

    // Track which section is currently in view
    useEffect(() => {
        if (!mounted || navItems.length === 0) return;


        const observers: IntersectionObserver[] = [];
        navItems.forEach(({ id }) => {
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
    }, [mounted, navItems]);

    if (!mounted || !data) return null;

    return (
        <div className="bg-[#06060E] text-white font-sans overflow-x-hidden min-h-screen relative">
            
            {/* ── MOBILE FIXED BOTTOM NAVIGATION ── */}
            {navItems.length > 0 && (
                <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm bg-black/60 backdrop-blur-2xl border border-white/10 rounded-full p-2 flex justify-between shadow-2xl">
                    {navItems.map(({ icon, label, id }) => {
                        const isActive = activeSection === id;
                        return (
                            <button 
                                key={id} 
                                onClick={() => scrollTo(id)}
                                className={`flex flex-col items-center justify-center gap-1 w-16 h-12 rounded-full transition-all ${
                                    isActive ? "bg-violet-500/20 text-violet-400" : "text-white/40 hover:text-white"
                                }`}
                                aria-label={label}
                            >
                                {icon}
                            </button>
                        );
                    })}
                </div>
            )}

            <div className="flex w-full">

                {/* ── LEFT: Fixed Profile Sidebar (Hidden on Mobile) ── */}
                <aside className="hidden md:flex flex-col w-64 lg:w-80 fixed top-0 left-0 h-screen border-r border-white/10 z-40 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                    <ProfileCard 
                        data={data} 
                        activeSection={activeSection} 
                        scrollTo={scrollTo} 
                        navItems={navItems} 
                    />
                </aside>

                {/* ── RIGHT: Scrollable Content Area ── */}
                {/* ml-0 on mobile, shifts right on desktop to clear the fixed sidebar */}
                <main className="ml-0 md:ml-64 lg:ml-80 flex-1 px-6 md:px-12 lg:px-24 py-12 md:py-20 pb-32">

                    {/* Mobile Hero (Shown only on mobile since sidebar is hidden) */}
                    <div className="md:hidden mb-16 pt-4">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center mb-6 shadow-xl shadow-violet-500/20">
                            <span className="text-white font-black text-xl">
                                {(data?.name || "?").split(" ").map((n: string) => n[0]).join("").slice(0, 2).toUpperCase()}
                            </span>
                        </div>
                        <h1 className="font-black text-4xl text-white mb-2 leading-tight">{data?.name || "Developer"}</h1>
                        <p className="text-violet-400 font-bold text-base mb-6">{data?.role}</p>
                        
                        <div className="flex flex-wrap gap-3">
                            {(data?.socials?.resume || data?.resumeUrl) && (
                                <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-violet-600 text-white text-sm font-bold px-5 py-3 rounded-xl shadow-lg shadow-violet-500/20"><Download className="w-4 h-4" /> Resume</a>
                            )}
                            {data?.socials?.leetcode && (
                                <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-yellow-400 text-gray-900 text-sm font-bold px-5 py-3 rounded-xl shadow-lg shadow-yellow-400/20"><LeetCodeIcon className="w-4 h-4" /> LeetCode</a>
                            )}
                        </div>
                    </div>

                    {/* DYNAMIC SECTIONS - Strictly rendered based on data existence */}
                    
                    {/* BIO */}
                    {hasBio && (
                        <Chapter title="About" sectionId="section-bio" icon={<User className="w-4 h-4" />}>
                            <p className="text-white/60 text-lg lg:text-xl leading-relaxed font-light">
                                <ScrambleReveal text={data.bio} />
                            </p>
                            {hasData(data.skills) && (
                                <div className="flex flex-wrap gap-2 mt-8">
                                    {data.skills.map((s: string, i: number) => (
                                        <span key={i} className="text-sm font-bold border border-white/10 bg-white/[0.04] text-white/60 px-4 py-2 rounded-2xl transition-colors hover:bg-white/10">
                                            <ScrambleReveal text={s} />
                                        </span>
                                    ))}
                                </div>
                            )}
                        </Chapter>
                    )}

                    {/* EXPERIENCE */}
                    {hasExperience && (
                        <Chapter title="Experience" sectionId="section-experience" icon={<Briefcase className="w-4 h-4" />}>
                            <div className="space-y-10">
                                {data.experience.map((j, i: number) => (
                                    <div key={i} className="flex gap-5">
                                        <div className="mt-2 w-1.5 flex-shrink-0 flex flex-col items-center">
                                            <div className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                                            {i !== data.experience.length - 1 && <div className="w-[1px] h-full bg-white/10 mt-2" />}
                                        </div>
                                        <div className="pb-4">
                                            <h3 className="font-black text-white text-xl">
                                                <ScrambleReveal text={j.role} />
                                            </h3>
                                            <p className="text-violet-400 font-bold text-base mt-1 mb-1">{j.company}</p>
                                            <p className="text-white/30 text-xs font-mono mb-3">{j.duration}</p>
                                            {j.description && <p className="text-white/50 text-base leading-relaxed max-w-2xl">{j.description}</p>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Chapter>
                    )}

                    {/* EDUCATION */}
                    {hasEducation && (
                        <Chapter title="Education" sectionId="section-education" icon={<GraduationCap className="w-4 h-4" />}>
                            <div className="space-y-5">
                                {data.education.map((e, i: number) => (
                                    <div key={i} className="border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition-colors rounded-3xl p-6 md:p-8">
                                        <p className="font-black text-white text-xl">
                                            <ScrambleReveal text={e.degree} />
                                        </p>
                                        <p className="text-violet-400 text-base font-semibold mt-1">{e.school || e.institution}</p>
                                        <div className="flex items-center gap-4 mt-3">
                                            <p className="text-white/30 text-xs font-mono bg-white/5 px-3 py-1 rounded-md">{e.year || e.duration}</p>
                                            {e.grade && <p className="text-white/40 text-xs font-mono">Grade: {e.grade}</p>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Chapter>
                    )}

                    {/* PROJECTS */}
                    {hasProjects && (
                        <Chapter title="Projects" sectionId="section-projects" icon={<FolderOpen className="w-4 h-4" />}>
                            <div className="grid lg:grid-cols-2 gap-5">
                                {data.projects.map((p, i: number) => (
                                    <motion.div key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, margin: "-40px" }}
                                        transition={{ delay: i * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                                        whileHover={{ y: -4, borderColor: "rgba(139,92,246,0.5)", backgroundColor: "rgba(255,255,255,0.06)" }}
                                        className="will-change-transform border border-white/10 bg-white/[0.03] rounded-3xl p-6 md:p-8 group flex flex-col transition-all">
                                        <div className="flex justify-between items-start gap-4 mb-4">
                                            <h3 className="font-black text-white text-xl group-hover:text-violet-300 transition-colors">
                                                <ScrambleReveal text={p.title} />
                                            </h3>
                                            <div className="flex gap-2 flex-shrink-0 bg-black/20 rounded-full p-1.5">
                                                {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="p-1.5 text-white/40 hover:text-white hover:bg-white/10 rounded-full transition-all"><Github className="w-4 h-4" /></a>}
                                                {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="p-1.5 text-white/40 hover:text-violet-400 hover:bg-white/10 rounded-full transition-all"><ExternalLink className="w-4 h-4" /></a>}
                                            </div>
                                        </div>
                                        <p className="text-white/50 text-base leading-relaxed flex-1 mb-6">{p.desc}</p>
                                        <div className="flex flex-wrap gap-2">
                                            {p.tech?.map((t: string, j: number) => <span key={`${t}-${j}`} className="text-xs font-bold bg-violet-500/10 text-violet-300 border border-violet-500/20 px-3 py-1.5 rounded-lg">{t}</span>)}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </Chapter>
                    )}

                    {/* FOOTER */}
                    <div className="pt-24 pb-12">
                        <h2 className="font-black text-4xl md:text-5xl text-white mb-4">Let&apos;s build something.</h2>
                        <p className="text-white/40 text-lg mb-8 font-light max-w-md">Open to opportunities and collaborations. Feel free to reach out.</p>
                        <div className="flex flex-wrap gap-4">
                            {data?.email && (
                                <a href={`mailto:${data.email}`} className="flex items-center gap-2 bg-white text-gray-900 font-black text-sm px-6 py-4 rounded-2xl hover:bg-gray-200 hover:-translate-y-1 transition-all shadow-xl shadow-white/10">
                                    <Mail className="w-5 h-5" /> Say Hello
                                </a>
                            )}
                            <div className="flex items-center gap-2 px-2">
                                {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="p-3 text-white/40 hover:text-white hover:bg-white/10 rounded-xl transition-all"><Github className="w-6 h-6" /></a>}
                                {data?.socials?.linkedin && <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="p-3 text-white/40 hover:text-blue-400 hover:bg-blue-400/10 rounded-xl transition-all"><Linkedin className="w-6 h-6" /></a>}
                                {data?.socials?.twitter && <a href={data.socials.twitter} target="_blank" rel="noreferrer" className="p-3 text-white/40 hover:text-sky-400 hover:bg-sky-400/10 rounded-xl transition-all"><Twitter className="w-6 h-6" /></a>}
                            </div>
                        </div>
                    </div>
                    
                </main>
            </div>
        </div>
    );
}
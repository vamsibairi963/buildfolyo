"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, Terminal, Code2, Briefcase, GraduationCap, FolderGit2 } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function CodeBlockTemplate({ data }: { data: PortfolioData }) {
    // Strict, bulletproof checks to prevent crashes and empty spaces
    const hasSkills = Array.isArray(data?.skills) && data.skills.length > 0;
    const hasExperience = Array.isArray(data?.experience) && data.experience.length > 0;
    const hasEducation = Array.isArray(data?.education) && data.education.length > 0;
    const hasProjects = Array.isArray(data?.projects) && data.projects.length > 0;

    return (
        <div className="min-h-screen bg-[#E5E5E5] text-black font-mono selection:bg-yellow-400 selection:text-black overflow-x-hidden">
            
            {/* TOP BRUTALIST NAV */}
            <nav className="border-b-4 border-black px-4 md:px-6 py-4 flex flex-wrap gap-4 items-center justify-between bg-white sticky top-0 z-50 shadow-[0_4px_0px_0px_rgba(0,0,0,1)]">
                <span className="font-black text-lg md:text-xl uppercase tracking-tighter border-2 border-black px-3 py-1 bg-yellow-400">
                    {data?.name?.split(" ")[0] || "DEV"}_
                </span>
                <div className="flex flex-wrap items-center gap-2 md:gap-3">
                    {data?.socials?.github && (
                        <a href={formatUrl(data.socials.github)} target="_blank" rel="noreferrer" className="border-2 border-black p-2 bg-white hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
                            <Github className="w-4 h-4 md:w-5 md:h-5" />
                        </a>
                    )}
                    {data?.socials?.linkedin && (
                        <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noreferrer" className="border-2 border-black p-2 bg-blue-500 text-white hover:bg-black transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
                            <span className="font-black text-xs md:text-sm leading-none">in</span>
                        </a>
                    )}
                    {data?.socials?.leetcode && (
                        <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noreferrer" className="border-2 border-black p-2 bg-yellow-400 hover:bg-black hover:text-yellow-400 transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
                            <LeetCodeIcon className="w-4 h-4 md:w-5 md:h-5" />
                        </a>
                    )}
                    {(data?.socials?.resume || data?.resumeUrl) && (
                        <a href={formatUrl(data.socials?.resume || data.resumeUrl || "")} target="_blank" rel="noreferrer" className="border-2 border-black px-3 py-2 bg-green-400 font-black text-xs md:text-sm hover:bg-black hover:text-green-400 transition-all flex items-center gap-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
                            <Download className="w-4 h-4" /> <span className="hidden md:inline">RESUME</span>
                        </a>
                    )}
                </div>
            </nav>

            <main className="max-w-5xl mx-auto px-4 md:px-6 py-12 md:py-20 space-y-12 md:space-y-20">
                
                {/* HERO BLOCK */}
                <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                    <div className="border-4 border-black bg-white shadow-[4px_4px_0px_0px_#000] md:shadow-[12px_12px_0px_0px_#000] transition-all">
                        <div className="bg-black text-white px-4 py-3 text-xs md:text-sm flex items-center gap-2 font-bold uppercase tracking-widest">
                            <Terminal className="w-4 h-4 text-green-400" /> init.sh
                        </div>
                        <div className="p-6 md:p-10 lg:p-12">
                            <p className="text-gray-400 text-sm md:text-base font-bold mb-4">{"// PROFILE_DATA"}</p>
                            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-none mb-6 uppercase break-words">
                                {data?.name || "DEVELOPER"}
                            </h1>
                            <p className="text-xl md:text-3xl font-bold mb-6 text-blue-600 bg-blue-100 border-2 border-blue-600 px-3 py-1 inline-block uppercase">
                                {data?.role || "Software Engineer"}
                            </p>
                            {data?.bio && (
                                <p className="text-gray-700 leading-relaxed max-w-2xl mb-10 text-sm md:text-base font-medium border-l-4 border-yellow-400 pl-4">
                                    {data.bio}
                                </p>
                            )}
                            
                            <div className="flex flex-wrap gap-4">
                                {data?.email && (
                                    <a href={`mailto:${data.email}`} className="inline-flex items-center gap-2 border-4 border-black px-6 py-3 font-black uppercase text-xs md:text-sm bg-yellow-400 hover:bg-black hover:text-yellow-400 transition-all shadow-[4px_4px_0px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1">
                                        <Mail className="w-4 h-4 md:w-5 md:h-5" /> Execute Contact
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* SKILLS BLOCK */}
                {hasSkills && (
                    <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }}>
                        <div className="border-4 border-black bg-white shadow-[4px_4px_0px_0px_#000] md:shadow-[12px_12px_0px_0px_#000]">
                            <div className="bg-black text-white px-4 py-3 text-xs md:text-sm flex items-center gap-2 font-bold uppercase tracking-widest">
                                <Code2 className="w-4 h-4 text-blue-400" /> tech_stack.json
                            </div>
                            <div className="p-6 md:p-10 flex flex-wrap gap-3">
                                {data.skills.map((skill: string, i: number) => (
                                    <span key={i} className="border-2 border-black px-4 py-2 font-bold text-xs md:text-sm bg-white hover:bg-black hover:text-white transition-all cursor-default shadow-[2px_2px_0px_0px_#000] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
                                        &quot;{skill}&quot;
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.section>
                )}

                {/* EXPERIENCE BLOCK */}
                {hasExperience && (
                    <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }}>
                        <div className="border-4 border-black bg-white shadow-[4px_4px_0px_0px_#000] md:shadow-[12px_12px_0px_0px_#000]">
                            <div className="bg-black text-white px-4 py-3 text-xs md:text-sm flex items-center gap-2 font-bold uppercase tracking-widest">
                                <Briefcase className="w-4 h-4 text-yellow-400" /> experience.log
                            </div>
                            <div className="divide-y-4 divide-black">
                                {data.experience.map((job, i: number) => (
                                    <div key={i} className="p-6 md:p-10 hover:bg-yellow-50 transition-colors group">
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                                            <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight">{job.role}</h3>
                                            <span className="border-2 border-black px-3 py-1 text-xs md:text-sm font-bold bg-black text-white w-fit">{job.duration}</span>
                                        </div>
                                        <p className="font-black text-blue-600 mb-4 uppercase tracking-widest border-2 border-blue-600 px-3 py-1 inline-block bg-white">@ {job.company}</p>
                                        {job.description && <p className="text-sm md:text-base text-gray-700 font-medium leading-relaxed">{job.description}</p>}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.section>
                )}

                {/* EDUCATION BLOCK */}
                {hasEducation && (
                    <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }}>
                        <div className="border-4 border-black bg-white shadow-[4px_4px_0px_0px_#000] md:shadow-[12px_12px_0px_0px_#000]">
                            <div className="bg-black text-white px-4 py-3 text-xs md:text-sm flex items-center gap-2 font-bold uppercase tracking-widest">
                                <GraduationCap className="w-4 h-4 text-purple-400" /> education.csv
                            </div>
                            <div className="divide-y-4 divide-black">
                                {data.education.map((edu, i: number) => (
                                    <div key={i} className="p-6 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-purple-50 transition-colors">
                                        <div>
                                            <h3 className="font-black text-xl md:text-2xl uppercase mb-2">{edu.school || edu.institution}</h3>
                                            <p className="text-purple-600 font-bold text-sm md:text-base border-2 border-purple-600 px-2 py-0.5 inline-block bg-white uppercase">{edu.degree}</p>
                                            {edu.description && <p className="text-sm text-gray-600 mt-4 font-medium max-w-xl">{edu.description}</p>}
                                        </div>
                                        <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
                                            <span className="border-2 border-black px-3 py-1 text-xs md:text-sm font-bold bg-white shadow-[2px_2px_0px_0px_#000]">{edu.duration}</span>
                                            {edu.location && <span className="text-xs font-bold uppercase text-gray-500">{edu.location}</span>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.section>
                )}

                {/* PROJECTS BLOCK */}
                {hasProjects && (
                    <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }}>
                        <div className="border-4 border-black bg-white shadow-[4px_4px_0px_0px_#000] md:shadow-[12px_12px_0px_0px_#000]">
                            <div className="bg-black text-white px-4 py-3 text-xs md:text-sm flex items-center gap-2 font-bold uppercase tracking-widest">
                                <FolderGit2 className="w-4 h-4 text-red-400" /> repositories.db
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 divide-y-4 md:divide-y-0 md:divide-x-4 divide-black border-b-4 border-black last:border-0 [&>*:nth-child(even)]:border-t-4 md:[&>*:nth-child(even)]:border-t-0 [&>*:nth-child(n+3)]:border-t-4 border-black">
                                {data.projects.map((project, i: number) => (
                                    <div key={i} className="p-6 md:p-8 flex flex-col h-full hover:bg-gray-50 transition-colors">
                                        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                                            <h3 className="text-xl md:text-2xl font-black uppercase">{project.title}</h3>
                                            <div className="flex gap-2 shrink-0">
                                                {project.github && (
                                                    <a href={formatUrl(project.github)} target="_blank" rel="noreferrer" className="border-2 border-black p-2 bg-white hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_0px_#000] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
                                                        <Github className="w-4 h-4" />
                                                    </a>
                                                )}
                                                {project.link && (
                                                    <a href={formatUrl(project.link)} target="_blank" rel="noreferrer" className="border-2 border-black p-2 bg-green-400 hover:bg-black hover:text-green-400 transition-all shadow-[2px_2px_0px_0px_#000] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
                                                        <ExternalLink className="w-4 h-4" />
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                        
                                        {project.desc && <p className="text-sm md:text-base text-gray-700 font-medium mb-6 leading-relaxed flex-1">{project.desc}</p>}
                                        
                                        {Array.isArray(project.tech) && project.tech.length > 0 && (
                                            <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t-2 border-dashed border-gray-300">
                                                {project.tech.map((t: string, j: number) => (
                                                    <span key={j} className="text-[10px] md:text-xs border-2 border-black px-2 py-0.5 font-bold uppercase bg-yellow-100">{t}</span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.section>
                )}
            </main>

            <footer className="border-t-4 border-black bg-white py-10 text-center font-bold text-xs md:text-sm uppercase tracking-widest mt-20">
                <p suppressHydrationWarning>&copy; {new Date().getFullYear()} {data?.name || "DEV"}. <span className="text-green-600">COMPILED SUCCESSFULLY.</span></p>
            </footer>
        </div>
    );
}

// Utility function inline for fallback
function formatUrl(url: string) {
  if (!url) return "#";
  return url.startsWith("http") ? url : `https://${url}`;
}
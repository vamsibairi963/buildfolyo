"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion } from "framer-motion";
import { Github, ExternalLink, Download } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";
import { formatUrl } from "@/lib/utils";

// Authentic VS Code Dark+ color tokens
const T = {
    keyword: "text-[#C586C0]",   // purple
    fn: "text-[#DCDCAA]",        // yellow
    str: "text-[#CE9178]",       // orange
    const: "text-[#4FC1FF]",     // blue
    type: "text-[#4EC9B0]",      // teal
    comment: "text-[#6A9955]",   // green
    num: "text-[#B5CEA8]",       // light green
    var: "text-[#9CDCFE]",       // light blue
    bracket: "text-[#D4D4D4]",   // gray/white
};

export default function SyntaxHighlighterTemplate({ data }: { data: PortfolioData }) {
    // Bulletproof array checks
    const hasEducation = Array.isArray(data?.education) && data.education.length > 0;
    const hasExperience = Array.isArray(data?.experience) && data.experience.length > 0;
    const hasProjects = Array.isArray(data?.projects) && data.projects.length > 0;
    const hasSkills = Array.isArray(data?.skills) && data.skills.length > 0;

    // Generate enough line numbers
    const lineNums = Array.from({ length: 100 }, (_, i) => i + 1);

    return (
        <div className="min-h-screen bg-[#1E1E1E] text-[#D4D4D4] font-mono text-xs md:text-sm selection:bg-[#264F78] flex flex-col overflow-hidden">
            
            {/* VS Code Tab Bar */}
            <div className="bg-[#252526] border-b border-[#1E1E1E] flex items-center gap-0 text-xs sticky top-0 z-30 overflow-x-auto no-scrollbar">
                <div className="px-4 py-2.5 bg-[#1E1E1E] border-t-2 border-t-[#007ACC] text-white flex items-center gap-2 min-w-max cursor-pointer">
                    <span className="text-[#519ABA] font-bold">TSX</span> portfolio.tsx
                </div>
                {hasSkills && (
                    <div className="px-4 py-2.5 text-[#858585] flex items-center gap-2 hover:bg-[#2D2D2D] transition-colors min-w-max cursor-pointer">
                        <span className="text-[#4EC9B0] font-bold">JSON</span> skills.json
                    </div>
                )}
            </div>

            <div className="flex flex-1 overflow-hidden relative">
                {/* Fixed Line Numbers */}
                <div className="flex flex-col items-end px-2 md:px-4 py-6 text-[#858585] text-[10px] md:text-xs select-none min-w-[40px] md:min-w-[50px] bg-[#1E1E1E] sticky left-0 z-20 border-r border-[#333]">
                    {lineNums.map(n => <div key={n} className="leading-6 md:leading-7">{n}</div>)}
                </div>

                {/* Scrollable Code Content */}
                <div className="flex-1 px-4 md:px-8 py-6 overflow-x-auto leading-6 md:leading-7 relative">
                    
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
                        {/* Imports */}
                        <div className="whitespace-nowrap">
                            <span className={T.keyword}>import</span> <span className={T.var}>{"{ Developer }"}</span> <span className={T.keyword}>from</span> <span className={T.str}>&apos;@/types/engineers&apos;</span>;
                        </div>
                        <div className="mt-4 md:mt-6" />

                        {/* Profile Const */}
                        <div className="whitespace-nowrap"><span className={T.comment}>{"// === PROFILE DATA ==="}</span></div>
                        <div className="whitespace-nowrap">
                            <span className={T.keyword}>export const</span> <span className={T.const}>profile</span><span className={T.bracket}>:</span> <span className={T.type}>Developer</span> <span className={T.bracket}>= {"{"}</span>
                        </div>
                        <div className="pl-6 md:pl-8 whitespace-nowrap">
                            <span className={T.var}>name</span><span className={T.bracket}>:</span> <span className={T.str}>&quot;{data?.name || "Developer"}&quot;</span>,
                        </div>
                        <div className="pl-6 md:pl-8 whitespace-nowrap">
                            <span className={T.var}>role</span><span className={T.bracket}>:</span> <span className={T.str}>&quot;{data?.role || "Software Engineer"}&quot;</span>,
                        </div>
                        {data?.location && (
                            <div className="pl-6 md:pl-8 whitespace-nowrap">
                                <span className={T.var}>location</span><span className={T.bracket}>:</span> <span className={T.str}>&quot;{data.location}&quot;</span>,
                            </div>
                        )}
                        {data?.email && (
                            <div className="pl-6 md:pl-8 whitespace-nowrap">
                                <span className={T.var}>email</span><span className={T.bracket}>:</span> <a href={`mailto:${data.email}`} className={`${T.str} hover:underline`}>&quot;{data.email}&quot;</a>,
                            </div>
                        )}
                        <div className={T.bracket}>{"}"};</div>

                        <div className="mt-6 md:mt-8" />

                        {/* Bio */}
                        {data?.bio && (
                            <>
                                <div className="whitespace-nowrap"><span className={T.comment}>{"// === BIO ==="}</span></div>
                                <div className="whitespace-nowrap">
                                    <span className={T.keyword}>const</span> <span className={T.const}>bio</span> <span className={T.bracket}>=</span> <span className={T.str}>`</span>
                                </div>
                                <div className="pl-6 md:pl-8 text-[#CE9178] opacity-80 whitespace-pre-wrap max-w-3xl leading-relaxed">{data.bio}</div>
                                <div className="whitespace-nowrap"><span className={T.str}>`</span>;</div>
                                <div className="mt-6 md:mt-8" />
                            </>
                        )}

                        {/* Social Links */}
                        <div className="whitespace-nowrap"><span className={T.comment}>{"// === CONNECT ==="}</span></div>
                        <div className="whitespace-nowrap">
                            <span className={T.keyword}>const</span> <span className={T.const}>links</span> <span className={T.bracket}>= {"{"}</span>
                        </div>
                        {data?.socials?.github && (
                            <div className="pl-6 md:pl-8 whitespace-nowrap flex items-center gap-2">
                                <span className={T.var}>github</span><span className={T.bracket}>:</span> 
                                <a href={formatUrl(data.socials.github)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[#CE9178] hover:underline">
                                    <Github className="w-3 h-3 md:w-4 md:h-4 text-[#D4D4D4]" /> &quot;{data.socials.github}&quot;
                                </a>,
                            </div>
                        )}
                        {data?.socials?.leetcode && (
                            <div className="pl-6 md:pl-8 whitespace-nowrap flex items-center gap-2">
                                <span className={T.var}>leetcode</span><span className={T.bracket}>:</span> 
                                <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[#CE9178] hover:underline">
                                    <LeetCodeIcon className="w-3 h-3 md:w-4 md:h-4 text-yellow-500" /> &quot;{data.socials.leetcode}&quot;
                                </a>,
                            </div>
                        )}
                        {data?.socials?.linkedin && (
                            <div className="pl-6 md:pl-8 whitespace-nowrap flex items-center gap-2">
                                <span className={T.var}>linkedin</span><span className={T.bracket}>:</span> 
                                <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[#CE9178] hover:underline">
                                    <span className="font-bold text-blue-400 text-[10px] md:text-xs">in</span> &quot;{data.socials.linkedin}&quot;
                                </a>,
                            </div>
                        )}
                        {(data?.socials?.resume || data?.resumeUrl) && (
                            <div className="pl-6 md:pl-8 whitespace-nowrap flex items-center gap-2">
                                <span className={T.var}>resume</span><span className={T.bracket}>:</span> 
                                <a href={formatUrl(data.socials?.resume || data.resumeUrl || "")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[#CE9178] hover:underline">
                                    <Download className="w-3 h-3 md:w-4 md:h-4 text-green-400" /> &quot;download_pdf&quot;
                                </a>,
                            </div>
                        )}
                        <div className={T.bracket}>{"}"};</div>

                        <div className="mt-6 md:mt-8" />

                        {/* Skills */}
                        {hasSkills && (
                            <>
                                <div className="whitespace-nowrap"><span className={T.comment}>{"// === SKILLS MAP ==="}</span></div>
                                <div className="whitespace-nowrap">
                                    <span className={T.keyword}>const</span> <span className={T.const}>skills</span><span className={T.bracket}>:</span> <span className={T.type}>string[]</span> <span className={T.bracket}>= [</span>
                                </div>
                                <div className="pl-6 md:pl-8 flex flex-wrap gap-x-2 max-w-3xl leading-relaxed">
                                    {data.skills.map((s: string, i: number) => (
                                        <span key={i} className={T.str}>
                                            &quot;{s}&quot;{i < data.skills.length - 1 ? <span className={T.bracket}>,</span> : ""}
                                        </span>
                                    ))}
                                </div>
                                <div className={T.bracket}>];</div>
                                <div className="mt-6 md:mt-8" />
                            </>
                        )}

                        {/* Education */}
                        {hasEducation && (
                            <>
                                <div className="whitespace-nowrap"><span className={T.comment}>{"// === EDUCATION ==="}</span></div>
                                <div className="whitespace-nowrap">
                                    <span className={T.keyword}>const</span> <span className={T.const}>education</span><span className={T.bracket}>:</span> <span className={T.type}>Degree[]</span> <span className={T.bracket}>= [</span>
                                </div>
                                {data.education.map((edu, i: number) => (
                                    <div key={i} className="pl-6 md:pl-8 mb-4 whitespace-nowrap">
                                        <div className={T.bracket}>{"{"}</div>
                                        <div className="pl-6 md:pl-8">
                                            <span className={T.var}>institution</span><span className={T.bracket}>:</span> <span className={T.str}>&quot;{edu.school || edu.institution}&quot;</span><span className={T.bracket}>,</span>
                                        </div>
                                        <div className="pl-6 md:pl-8">
                                            <span className={T.var}>degree</span><span className={T.bracket}>:</span> <span className={T.str}>&quot;{edu.degree}&quot;</span><span className={T.bracket}>,</span>
                                        </div>
                                        <div className="pl-6 md:pl-8">
                                            <span className={T.var}>duration</span><span className={T.bracket}>:</span> <span className={T.str}>&quot;{edu.duration}&quot;</span><span className={T.bracket}>,</span>
                                        </div>
                                        <div className={T.bracket}>{"}"}{i < data.education.length - 1 ? "," : ""}</div>
                                    </div>
                                ))}
                                <div className={T.bracket}>];</div>
                                <div className="mt-6 md:mt-8" />
                            </>
                        )}

                        {/* Experience */}
                        {hasExperience && (
                            <>
                                <div className="whitespace-nowrap"><span className={T.comment}>{"// === EXPERIENCE LOG ==="}</span></div>
                                <div className="whitespace-nowrap">
                                    <span className={T.keyword}>const</span> <span className={T.const}>experience</span><span className={T.bracket}>:</span> <span className={T.type}>Job[]</span> <span className={T.bracket}>= [</span>
                                </div>
                                {data.experience.map((job, i: number) => (
                                    <div key={i} className="pl-6 md:pl-8 mb-4">
                                        <div className={T.bracket}>{"{"}</div>
                                        <div className="pl-6 md:pl-8 whitespace-nowrap">
                                            <span className={T.var}>company</span><span className={T.bracket}>:</span> <span className={T.str}>&quot;{job.company}&quot;</span><span className={T.bracket}>,</span>
                                        </div>
                                        <div className="pl-6 md:pl-8 whitespace-nowrap">
                                            <span className={T.var}>role</span><span className={T.bracket}>:</span> <span className={T.str}>&quot;{job.role}&quot;</span><span className={T.bracket}>,</span>
                                        </div>
                                        <div className="pl-6 md:pl-8 whitespace-nowrap">
                                            <span className={T.var}>duration</span><span className={T.bracket}>:</span> <span className={T.str}>&quot;{job.duration}&quot;</span><span className={T.bracket}>,</span>
                                        </div>
                                        {job.description && (
                                            <div className="pl-6 md:pl-8 flex">
                                                <span className={`${T.var} mr-2`}>desc<span className={T.bracket}>:</span></span> 
                                                <span className={`${T.str} opacity-80 whitespace-pre-wrap max-w-2xl`}>&quot;{job.description}&quot;</span><span className={T.bracket}>,</span>
                                            </div>
                                        )}
                                        <div className={T.bracket}>{"}"}{i < data.experience.length - 1 ? "," : ""}</div>
                                    </div>
                                ))}
                                <div className={T.bracket}>];</div>
                                <div className="mt-6 md:mt-8" />
                            </>
                        )}

                        {/* Projects */}
                        {hasProjects && (
                            <>
                                <div className="whitespace-nowrap"><span className={T.comment}>{"// === PROJECTS MAP ==="}</span></div>
                                <div className="whitespace-nowrap">
                                    <span className={T.keyword}>const</span> <span className={T.const}>projects</span><span className={T.bracket}>:</span> <span className={T.type}>Project[]</span> <span className={T.bracket}>= [</span>
                                </div>
                                {data.projects.map((project, i: number) => (
                                    <div key={i} className="pl-6 md:pl-8 mb-4">
                                        <div className={T.bracket}>{"{"}</div>
                                        <div className="pl-6 md:pl-8 whitespace-nowrap">
                                            <span className={T.var}>title</span><span className={T.bracket}>:</span> <span className={T.str}>&quot;{project.title}&quot;</span><span className={T.bracket}>,</span>
                                        </div>
                                        {project.desc && (
                                            <div className="pl-6 md:pl-8 flex">
                                                <span className={`${T.var} mr-2`}>desc<span className={T.bracket}>:</span></span> 
                                                <span className={`${T.str} opacity-80 whitespace-pre-wrap max-w-2xl`}>&quot;{project.desc}&quot;</span><span className={T.bracket}>,</span>
                                            </div>
                                        )}
                                        {Array.isArray(project.tech) && project.tech.length > 0 && (
                                            <div className="pl-6 md:pl-8 whitespace-nowrap flex flex-wrap gap-x-2">
                                                <span className={T.var}>stack</span><span className={T.bracket}>:</span> <span className={T.bracket}>[</span>
                                                {project.tech.map((t: string, j: number) => (
                                                    <span key={j} className={T.str}>&quot;{t}&quot;{j < project.tech.length - 1 ? <span className={T.bracket}>, </span> : ""}</span>
                                                ))}<span className={T.bracket}>],</span>
                                            </div>
                                        )}
                                        {project.link && (
                                            <div className="pl-6 md:pl-8 whitespace-nowrap flex items-center gap-2">
                                                <span className={T.var}>demo</span><span className={T.bracket}>:</span> 
                                                <a href={formatUrl(project.link)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[#CE9178] hover:underline">
                                                    <ExternalLink className="w-3 h-3 md:w-4 md:h-4 text-[#D4D4D4]" /> &quot;{project.link}&quot;
                                                </a><span className={T.bracket}>,</span>
                                            </div>
                                        )}
                                        {project.github && (
                                            <div className="pl-6 md:pl-8 whitespace-nowrap flex items-center gap-2">
                                                <span className={T.var}>repo</span><span className={T.bracket}>:</span> 
                                                <a href={formatUrl(project.github)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[#CE9178] hover:underline">
                                                    <Github className="w-3 h-3 md:w-4 md:h-4 text-[#D4D4D4]" /> &quot;source_code&quot;
                                                </a><span className={T.bracket}>,</span>
                                            </div>
                                        )}
                                        <div className={T.bracket}>{"}"}{i < data.projects.length - 1 ? "," : ""}</div>
                                    </div>
                                ))}
                                <div className={T.bracket}>];</div>
                            </>
                        )}

                        <div className="mt-8 md:mt-10" />
                        <div className="whitespace-nowrap"><span className={T.keyword}>export default</span> <span className={T.fn}>Portfolio</span>;</div>
                        
                        {/* Blinking Cursor */}
                        <motion.div 
                            animate={{ opacity: [1, 0] }} 
                            transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                            className="inline-block w-2 md:w-2.5 h-4 md:h-5 bg-[#D4D4D4] ml-1 align-middle mt-4"
                        />

                        {/* Hydration Safe Comment Footer */}
                        <div className="mt-20 border-t border-[#333] pt-4">
                            <span suppressHydrationWarning className={T.comment}>
                                {"// © "}{new Date().getFullYear()}{" "}{data?.name || "Developer"}{". Compiled Successfully."}
                            </span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
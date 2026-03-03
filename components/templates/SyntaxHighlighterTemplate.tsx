"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Download } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

// VS Code Dark+ color tokens
const T = {
    keyword: "text-[#C586C0]",   // purple
    fn: "text-[#DCDCAA]",        // yellow
    str: "text-[#CE9178]",       // orange
    const: "text-[#4FC1FF]",     // blue
    type: "text-[#4EC9B0]",      // teal
    comment: "text-[#6A9955]",   // green
    num: "text-[#B5CEA8]",       // light green
    var: "text-[#9CDCFE]",       // light blue
};

export default function SyntaxHighlighterTemplate({ data }: { data: any }) {
    const lineNums = Array.from({ length: 40 }, (_, i) => i + 1);

    return (
        <div className="min-h-screen bg-[#1E1E1E] text-[#D4D4D4] font-mono text-sm selection:bg-[#264F78]">
            {/* Tab bar */}
            <div className="bg-[#252526] border-b border-[#1E1E1E] flex items-center gap-0 text-xs sticky top-0 z-20">
                <div className="px-4 py-2.5 bg-[#1E1E1E] border-t-2 border-t-[#007ACC] text-white flex items-center gap-2">
                    <span className="text-[#519ABA]">TSX</span> portfolio.tsx
                </div>
                <div className="px-4 py-2.5 text-[#858585] flex items-center gap-2 hover:bg-[#2D2D2D] cursor-pointer">
                    <span className="text-[#4EC9B0]">JSON</span> skills.json
                </div>
            </div>

            <div className="flex">
                {/* Line numbers */}
                <div className="hidden md:flex flex-col items-end px-4 py-6 text-[#858585] text-xs select-none min-w-[50px] bg-[#1E1E1E]">
                    {lineNums.map(n => <div key={n} className="leading-6">{n}</div>)}
                </div>

                {/* Code content */}
                <div className="flex-1 px-4 md:px-8 py-6 overflow-x-auto leading-6">
                    {/* import line */}
                    <div>
                        <span className={T.keyword}>import</span>{" "}
                        <span className={T.var}>{"{ Developer }"}</span>{" "}
                        <span className={T.keyword}>from</span>{" "}
                        <span className={T.str}>'world/engineers'</span>;
                    </div>
                    <div className="mt-4" />

                    {/* const profile */}
                    <div>
                        <span className={T.comment}>{"// === PROFILE ==="}</span>
                    </div>
                    <div>
                        <span className={T.keyword}>export const</span>{" "}
                        <span className={T.const}>profile</span>
                        <span>: </span>
                        <span className={T.type}>Developer</span>
                        <span> = {"{"}</span>
                    </div>
                    <div className="pl-6">
                        <span className={T.var}>name</span>
                        <span>: </span>
                        <span className={T.str}>"{data?.name || "Developer"}"</span>,
                    </div>
                    <div className="pl-6">
                        <span className={T.var}>role</span>
                        <span>: </span>
                        <span className={T.str}>"{data?.role || "Software Engineer"}"</span>,
                    </div>
                    {data?.location && (
                        <div className="pl-6">
                            <span className={T.var}>location</span>
                            <span>: </span>
                            <span className={T.str}>"{data.location}"</span>,
                        </div>
                    )}
                    {data?.email && (
                        <div className="pl-6">
                            <span className={T.var}>email</span>
                            <span>: </span>
                            <a href={`mailto:${data.email}`} className={`${T.str} hover:underline`}>"{data.email}"</a>,
                        </div>
                    )}
                    <div>{"}"}</div>

                    <div className="mt-6" />

                    {/* bio */}
                    {data?.bio && (
                        <>
                            <div><span className={T.comment}>{"// === BIO ==="}</span></div>
                            <div>
                                <span className={T.keyword}>const</span>{" "}
                                <span className={T.const}>bio</span>
                                <span> = </span>
                                <span className={T.str}>@`</span>
                            </div>
                            <div className="pl-6 text-gray-400">{data.bio}</div>
                            <div><span className={T.str}>`</span>;</div>
                            <div className="mt-6" />
                        </>
                    )}

                    {/* Skills */}
                    {data?.skills?.length > 0 && (
                        <>
                            <div><span className={T.comment}>{"// === SKILLS ==="}</span></div>
                            <div>
                                <span className={T.keyword}>const</span>{" "}
                                <span className={T.const}>skills</span>
                                <span>: </span>
                                <span className={T.type}>string[]</span>
                                <span> = [</span>
                            </div>
                            <div className="pl-6 flex flex-wrap gap-x-0">
                                {data.skills.map((s: string, i: number) => (
                                    <span key={i} className={T.str}>
                                        &ldquo;{s}&rdquo;{i < data.skills.length - 1 ? ", " : ""}
                                    </span>
                                ))}
                            </div>
                            <div>];</div>
                            <div className="mt-6" />
                        </>
                    )}

                    {/* Socials */}
                    <div><span className={T.comment}>{"// === CONNECT ==="}</span></div>
                    <div>
                        <span className={T.keyword}>const</span>{" "}
                        <span className={T.const}>links</span>
                        <span> = {"{"}</span>
                    </div>
                    {data?.socials?.github && (
                        <div className="pl-6">
                            <span className={T.var}>github</span>: <a href={data.socials.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[#CE9178] hover:underline"><Github className="w-3 h-3" />&ldquo;{data.socials.github}&rdquo;</a>,
                        </div>
                    )}
                    {data?.socials?.leetcode && (
                        <div className="pl-6">
                            <span className={T.var}>leetcode</span>: <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-yellow-400 hover:underline"><LeetCodeIcon className="w-3 h-3" />&ldquo;{data.socials.leetcode}&rdquo;</a>,
                        </div>
                    )}
                    {(data?.socials?.resume || data?.resumeUrl) && (
                        <div className="pl-6">
                            <span className={T.var}>resume</span>: <a href={data.socials?.resume || data.resumeUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[#CE9178] hover:underline"><Download className="w-3 h-3" />&ldquo;download&rdquo;</a>,
                        </div>
                    )}
                    <div>{"}"}</div>

                    <div className="mt-6" />

                    {/* Experience */}
                    {data?.experience?.length > 0 && (
                        <>
                            <div><span className={T.comment}>{"// === EXPERIENCE ==="}</span></div>
                            <div>
                                <span className={T.keyword}>const</span>{" "}
                                <span className={T.const}>experience</span>
                                <span>: </span>
                                <span className={T.type}>Job[]</span>
                                <span> = [</span>
                            </div>
                            {data.experience.map((job: any, i: number) => (
                                <div key={i} className="pl-6 mb-4">
                                    <div>{"{"}</div>
                                    <div className="pl-6">
                                        <span className={T.var}>company</span>: <span className={T.str}>&ldquo;{job.company}&rdquo;</span>,
                                    </div>
                                    <div className="pl-6">
                                        <span className={T.var}>role</span>: <span className={T.str}>&ldquo;{job.role}&rdquo;</span>,
                                    </div>
                                    <div className="pl-6">
                                        <span className={T.var}>duration</span>: <span className={T.str}>&ldquo;{job.duration}&rdquo;</span>,
                                    </div>
                                    {job.description && (
                                        <div className="pl-6">
                                            <span className={T.var}>description</span>: <span className="text-gray-400">&ldquo;{job.description}&rdquo;</span>,
                                        </div>
                                    )}
                                    <div>{"}"}{i < data.experience.length - 1 ? "," : ""}</div>
                                </div>
                            ))}
                            <div>];</div>
                            <div className="mt-6" />
                        </>
                    )}

                    {/* Projects */}
                    {data?.projects?.length > 0 && (
                        <>
                            <div><span className={T.comment}>{"// === PROJECTS ==="}</span></div>
                            <div>
                                <span className={T.keyword}>const</span>{" "}
                                <span className={T.const}>projects</span>
                                <span>: </span>
                                <span className={T.type}>Project[]</span>
                                <span> = [</span>
                            </div>
                            {data.projects.map((project: any, i: number) => (
                                <div key={i} className="pl-6 mb-4">
                                    <div>{"{"}</div>
                                    <div className="pl-6">
                                        <span className={T.var}>title</span>: <span className={T.str}>&ldquo;{project.title}&rdquo;</span>,
                                    </div>
                                    <div className="pl-6">
                                        <span className={T.var}>stack</span>: [
                                        {project.tech?.map((t: string, j: number) => (
                                            <span key={j} className={T.str}>&ldquo;{t}&rdquo;{j < project.tech.length - 1 ? ", " : ""}</span>
                                        ))}],
                                    </div>
                                    {project.link && (
                                        <div className="pl-6">
                                            <span className={T.var}>demo</span>: <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[#CE9178] hover:underline"><ExternalLink className="w-3 h-3" />&ldquo;{project.link}&rdquo;</a>,
                                        </div>
                                    )}
                                    {project.github && (
                                        <div className="pl-6">
                                            <span className={T.var}>github</span>: <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[#CE9178] hover:underline"><Github className="w-3 h-3" />&ldquo;repo&rdquo;</a>,
                                        </div>
                                    )}
                                    <div>{"}"}{i < data.projects.length - 1 ? "," : ""}</div>
                                </div>
                            ))}
                            <div>];</div>
                        </>
                    )}

                    <div className="mt-6" />
                    <div><span className={T.keyword}>export default</span> <span className={T.fn}>Portfolio</span>;</div>
                </div>
            </div>
        </div>
    );
}

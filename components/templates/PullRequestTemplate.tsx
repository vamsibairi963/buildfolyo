"use client";
import type { PortfolioData } from "@/types/portfolio";

import { Github, ExternalLink, Download, Mail, CheckCircle2, GitCommit, FileDiff, Info, GraduationCap, GitMerge } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";
import { formatUrl } from "@/lib/utils";

export default function PullRequestTemplate({ data }: { data: PortfolioData }) {
    // Generate a stable pseudo-random PR number based on name length
    const prNumber = Math.floor((data?.name?.length || 5) * 37 + 142);

    return (
        <div className="min-h-screen bg-[#0D1117] text-[#E6EDF3] font-sans selection:bg-[#264F78] overflow-x-hidden">
            
            {/* GitHub-style Top Nav */}
            <div className="sticky top-0 z-50 bg-[#161B22] border-b border-[#30363D] px-4 py-3 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3 font-mono text-sm">
                    <Github className="w-6 h-6 text-white" />
                    <span className="text-[#58A6FF] hover:underline cursor-pointer">{data?.name?.replace(/\s+/g, "-").toLowerCase() || "developer"}</span>
                    <span className="text-[#8B949E]">/</span>
                    <span className="text-[#58A6FF] hover:underline cursor-pointer font-bold">portfolio</span>
                </div>
                <div className="flex gap-3 items-center">
                    {data?.socials?.github && (
                        <a href={formatUrl(data.socials.github)} target="_blank" rel="noreferrer" className="text-[#8B949E] hover:text-white transition-colors">
                            <Github className="w-5 h-5" />
                        </a>
                    )}
                    {data?.socials?.leetcode && (
                        <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noreferrer" className="text-[#8B949E] hover:text-[#FFA116] transition-colors">
                            <span className="w-5 h-5 flex items-center justify-center"><LeetCodeIcon className="w-full h-full fill-current" /></span>
                        </a>
                    )}
                </div>
            </div>

            <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
                
                {/* PR Header */}
                <div className="mb-6 border-b border-[#30363D] pb-6">
                    <h1 className="text-2xl md:text-3xl font-normal text-white mb-3 tracking-tight">
                        Hire {data?.name || "Developer"} as {data?.role || "Software Engineer"} 🚀
                        <span className="text-[#8B949E] font-light ml-2">#{prNumber}</span>
                    </h1>
                    <div className="flex flex-wrap items-center gap-2 md:gap-3 text-sm">
                        <span className="flex items-center gap-1.5 bg-[#238636] text-white px-3 py-1.5 rounded-full font-medium">
                            <GitMerge className="w-4 h-4" /> Merged
                        </span>
                        <span className="text-[#8B949E] flex items-center gap-1">
                            <strong className="text-white font-semibold">{data?.name?.split(" ")[0] || "User"}</strong> wants to merge {data?.experience?.length || 3} commits into <span className="font-mono text-xs bg-[#161B22] px-1.5 border border-[#30363D] rounded">your-team:main</span>
                        </span>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8 items-start">
                    
                    {/* Left Column - PR Body & Commits */}
                    <div className="space-y-8">
                        
                        {/* Conversation / Bio Box */}
                        {data?.bio && (
                            <div className="relative">
                                {/* Vertical timeline line behind boxes */}
                                <div className="absolute left-6 top-8 bottom-0 w-0.5 bg-[#30363D] -z-10 hidden md:block" />
                                
                                <div className="flex items-start gap-4">
                                    <div className="hidden md:flex w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 items-center justify-center text-white font-bold shrink-0 mt-1 shadow-md border border-[#30363D]">
                                        {data.name?.charAt(0) || "D"}
                                    </div>
                                    <div className="bg-[#161B22] border border-[#30363D] rounded-lg overflow-hidden flex-1 shadow-sm">
                                        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[#30363D] bg-[#161B22] relative">
                                            {/* Speech bubble arrow */}
                                            <div className="absolute -left-2 top-3 w-3 h-3 bg-[#161B22] border-l border-t border-[#30363D] -rotate-45 hidden md:block" />
                                            <span className="font-bold text-white text-sm">{data.name?.split(" ")[0] || "Developer"}</span>
                                            <span className="text-[#8B949E] text-sm">commented</span>
                                        </div>
                                        <div className="p-4 md:p-6 text-sm">
                                            <p className="text-[#C9D1D9] leading-relaxed text-base">{data.bio}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Experience as Commits */}
                        {Array.isArray(data?.experience) && data.experience.length > 0 && (
                            <div className="ml-0 md:ml-14">
                                <div className="flex items-center gap-2 text-[#E6EDF3] font-bold mb-3 border-b border-[#30363D] pb-2">
                                    <GitCommit className="text-[#8B949E] w-5 h-5" /> Commits
                                </div>
                                <div className="bg-[#161B22] border border-[#30363D] rounded-lg overflow-hidden">
                                    <div className="divide-y divide-[#30363D]">
                                        {data.experience.map((job, i: number) => (
                                            <div key={i} className="p-4 hover:bg-[#1C2128] transition-colors flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                                                <div className="flex-1">
                                                    <p className="font-bold text-white text-base mb-1 hover:text-[#58A6FF] transition-colors cursor-pointer">{job.role}</p>
                                                    <div className="flex items-center gap-2 text-xs font-mono text-[#8B949E] mb-3">
                                                        <span className="bg-[#21262D] border border-[#30363D] px-2 py-0.5 rounded text-[#C9D1D9]">{job.company}</span>
                                                        <span>•</span>
                                                        <span>{job.duration}</span>
                                                    </div>
                                                    {job.description && <p className="text-sm text-[#8B949E] leading-relaxed">{job.description}</p>}
                                                </div>
                                                <div className="shrink-0 flex items-center gap-2 text-xs font-mono">
                                                    <span className="text-[#238636] flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Verified</span>
                                                    <span className="text-[#58A6FF]">{(prNumber * 65537 + i).toString(16).padStart(7, "0")}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Projects as Files Changed */}
                        {Array.isArray(data?.projects) && data.projects.length > 0 && (
                            <div className="ml-0 md:ml-14 mt-8">
                                <div className="flex items-center justify-between text-[#E6EDF3] font-bold mb-3 border-b border-[#30363D] pb-2">
                                    <div className="flex items-center gap-2">
                                        <FileDiff className="text-[#8B949E] w-5 h-5" /> Files changed
                                    </div>
                                    <span className="text-sm font-normal text-[#8B949E]">{data.projects.length} files</span>
                                </div>
                                
                                <div className="space-y-4">
                                    {data.projects.map((project, i: number) => (
                                        <div key={i} className="bg-[#161B22] border border-[#30363D] rounded-lg overflow-hidden">
                                            <div className="bg-[#161B22] border-b border-[#30363D] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                                                <div className="flex items-center gap-2 text-sm">
                                                    <span className="text-[#3FB950] font-mono text-xs">+{(i+1)*42}</span>
                                                    <span className="text-[#F85149] font-mono text-xs">-{(i+1)*12}</span>
                                                    <span className="font-mono text-[#C9D1D9] ml-2">{project.title.toLowerCase().replace(/\s+/g, "_")}.tsx</span>
                                                </div>
                                                <div className="flex gap-2">
                                                    {project.github && <a href={formatUrl(project.github)} target="_blank" rel="noreferrer" className="px-2 py-1 text-xs border border-[#30363D] rounded bg-[#21262D] hover:bg-[#30363D] transition-colors text-white font-medium flex items-center gap-1"><Github size={12}/> View</a>}
                                                    {project.link && <a href={formatUrl(project.link)} target="_blank" rel="noreferrer" className="px-2 py-1 text-xs border border-[#30363D] rounded bg-[#21262D] hover:bg-[#30363D] transition-colors text-white font-medium flex items-center gap-1"><ExternalLink size={12}/> Live</a>}
                                                </div>
                                            </div>
                                            <div className="p-4 bg-[#0D1117] border-l-4 border-[#3FB950]/30">
                                                {project.desc && <p className="text-sm text-[#C9D1D9] mb-4">{project.desc}</p>}
                                                {Array.isArray(project.tech) && project.tech.length > 0 && (
                                                    <div className="flex flex-wrap gap-1.5">
                                                        {project.tech.map((t: string, j: number) => (
                                                            <span key={j} className="text-[10px] font-mono border border-[#30363D] bg-[#161B22] text-[#8B949E] px-2 py-0.5 rounded">{t}</span>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Education as Deployment Checks */}
                        {Array.isArray(data?.education) && data.education.length > 0 && (
                            <div className="ml-0 md:ml-14 mt-8">
                                <div className="bg-[#161B22] border border-[#30363D] rounded-lg p-4 flex flex-col md:flex-row gap-4 items-start">
                                    <div className="p-2 bg-[#238636]/10 rounded-full mt-1 shrink-0">
                                        <CheckCircle2 className="w-6 h-6 text-[#3FB950]" />
                                    </div>
                                    <div className="flex-1 w-full">
                                        <h3 className="font-bold text-white mb-4 flex items-center gap-2 text-lg">
                                            <GraduationCap className="w-5 h-5 text-[#8B949E]" /> Academic Checks passed
                                        </h3>
                                        <div className="space-y-4 w-full">
                                            {data.education.map((edu, i: number) => (
                                                <div key={i} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 border border-[#30363D] rounded-md bg-[#0D1117] gap-2">
                                                    <div className="flex items-center gap-3">
                                                        <span className="text-[#3FB950] font-bold">✓</span>
                                                        <div>
                                                            <p className="font-bold text-[#E6EDF3] text-sm">{edu.degree}</p>
                                                            <p className="text-xs text-[#8B949E] mt-0.5">{edu.school || edu.institution}</p>
                                                        </div>
                                                    </div>
                                                    <span className="text-xs font-mono text-[#8B949E] bg-[#161B22] border border-[#30363D] px-2 py-1 rounded w-fit">{edu.duration}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Column - PR Sidebar */}
                    <div className="space-y-6">
                        
                        {/* Assignees & Reviewers */}
                        <div className="border-b border-[#30363D] pb-4">
                            <h3 className="text-xs font-bold text-[#8B949E] mb-3 flex items-center justify-between">Assignees <Info size={14}/></h3>
                            <div className="flex items-center gap-2">
                                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-[10px]">
                                    {data.name?.charAt(0) || "D"}
                                </div>
                                <span className="text-sm font-bold text-white hover:text-[#58A6FF] cursor-pointer">{data.name?.split(" ")[0] || "User"}</span>
                            </div>
                        </div>

                        {/* Labels (Skills) */}
                        {Array.isArray(data?.skills) && data.skills.length > 0 && (
                            <div className="border-b border-[#30363D] pb-4">
                                <h3 className="text-xs font-bold text-[#8B949E] mb-3 flex items-center justify-between">Labels <Info size={14}/></h3>
                                <div className="flex flex-wrap gap-1.5">
                                    {data.skills.map((skill: string, i: number) => {
                                        const colors = [
                                            "bg-[#1F6FEB]/10 text-[#58A6FF] border-[#1F6FEB]/30",
                                            "bg-[#8957E5]/10 text-[#D2A8FF] border-[#8957E5]/30",
                                            "bg-[#238636]/10 text-[#3FB950] border-[#238636]/30",
                                            "bg-[#D29922]/10 text-[#E3B341] border-[#D29922]/30"
                                        ];
                                        return (
                                            <span key={i} className={`text-xs border px-2.5 py-0.5 rounded-full font-medium ${colors[i % colors.length]}`}>
                                                {skill}
                                            </span>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Contact CTA */}
                        <div className="pt-2">
                            <h3 className="text-xs font-bold text-[#8B949E] mb-3">Merge Options</h3>
                            <div className="space-y-2">
                                {(data?.socials?.resume || data?.resumeUrl) && (
                                    <a href={formatUrl(data.socials?.resume || data.resumeUrl || "")} target="_blank" rel="noreferrer" className="w-full flex items-center justify-center gap-2 bg-[#238636] hover:bg-[#2EA043] text-white text-sm font-bold px-4 py-2 rounded-md transition-colors shadow-sm">
                                        <Download className="w-4 h-4" /> Download Resume
                                    </a>
                                )}
                                {data?.email && (
                                    <a href={`mailto:${data.email}`} className="w-full flex items-center justify-center gap-2 bg-[#21262D] border border-[#30363D] hover:bg-[#30363D] hover:border-[#8B949E] text-white text-sm font-bold px-4 py-2 rounded-md transition-all shadow-sm">
                                        <Mail className="w-4 h-4" /> Send Email
                                    </a>
                                )}
                            </div>
                        </div>

                    </div>
                </div>
            </main>

            <footer className="border-t border-[#30363D] mt-8 py-8 text-center text-xs text-[#8B949E]">
                <div className="flex items-center justify-center gap-4 mb-2">
                    <Github className="w-5 h-5 opacity-50" />
                </div>
                <p suppressHydrationWarning>© {new Date().getFullYear()} {data?.name || "Developer"}. This branch is up to date.</p>
            </footer>
        </div>
    );
}
"use client";
import type { PortfolioData } from "@/types/portfolio";
import { Github, ExternalLink, Download, Play } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

const Cell = ({ label, children, out }: { label: string; children: React.ReactNode; out?: React.ReactNode }) => (
    <div className="mb-4 border border-[#E0E0E0] rounded-lg overflow-hidden font-mono text-sm">
        <div className="flex items-center gap-2 bg-[#F7F7F7] border-b border-[#E0E0E0] px-3 py-1.5">
            <span className="text-[#999] text-xs">{label}</span>
            <Play className="w-3 h-3 text-[#666] ml-auto" />
        </div>
        <div className="p-4 bg-white text-[#333]">{children}</div>
        {out && <div className="px-4 py-3 bg-[#FAFAFA] border-t border-[#E0E0E0] text-[#666] text-xs">{out}</div>}
    </div>
);

export default function DataGridTemplate({ data }: { data: PortfolioData }) {
    return (
        <div className="min-h-screen bg-[#FAFAFA] text-gray-900 font-mono">
            {/* Jupyter-style toolbar */}
            <div className="sticky top-0 z-20 bg-white border-b border-[#E0E0E0] px-4 py-2 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-3">
                    <div className="text-orange-500 font-black text-lg">📓</div>
                    <span className="font-bold text-sm">{data?.name?.replace(/ /g, "_") || "portfolio"}.ipynb</span>
                    <span className="text-xs text-gray-400 border border-gray-200 px-2 py-0.5 rounded">Python 3</span>
                </div>
                <div className="flex items-center gap-2">
                    {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-gray-900 text-xs border border-gray-200 px-2 py-1 rounded hover:bg-gray-50">GitHub</a>}
                    {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-600 hover:text-yellow-700 text-xs border border-yellow-200 px-2 py-1 rounded hover:bg-yellow-50 flex items-center gap-1"><LeetCodeIcon className="w-3 h-3" /> LeetCode</a>}
                    {(data?.socials?.resume || data?.resumeUrl) && <a href={data.socials?.resume || data.resumeUrl || ""} target="_blank" rel="noreferrer" className="text-xs bg-orange-500 text-white px-3 py-1 rounded hover:bg-orange-600 flex items-center gap-1"><Download className="w-3 h-3" /> Resume</a>}
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 py-8 space-y-2">
                {/* Header cell */}
                <Cell label="In [1]:" out={<span className="text-green-600">✓ Profile loaded successfully</span>}>
                    <div className="space-y-1">
                        <p><span className="text-purple-600">import</span> <span className="text-blue-600">me</span> <span className="text-purple-600">as</span> <span className="text-blue-600">{data?.name?.replace(/ /g, "_")?.toLowerCase() || "dev"}</span></p>
                        <p className="text-gray-400"># <span className="text-gray-600">{data?.role || "Data Scientist"}</span> — {data?.location || "Earth"}</p>
                        {data?.email && <p className="text-gray-400"># contact: <a href={`mailto:${data.email}`} className="text-blue-500 hover:underline">{data.email}</a></p>}
                    </div>
                </Cell>

                {/* Bio cell */}
                {data?.bio && (
                    <Cell label="In [2]:" out={<span className="text-gray-600 italic">&quot;{data.bio.substring(0, 80)}...&quot;</span>}>
                        <p><span className="text-blue-600">{data?.name?.split(" ")[0]?.toLowerCase() || "dev"}</span>.<span className="text-orange-500">bio</span></p>
                    </Cell>
                )}

                {/* Skills as imports */}
                {data?.skills?.length > 0 && (
                    <Cell label="In [3]:" out={<span className="text-green-600">Modules loaded: {data.skills.length}</span>}>
                        <div className="space-y-1">
                            {data.skills.map((s: string, i: number) => (
                                <p key={i}><span className="text-purple-600">import</span> <span className="text-blue-600">{s.replace(/\s+/g, "_").toLowerCase()}</span></p>
                            ))}
                        </div>
                    </Cell>
                )}

                {/* Experience as dataframe */}
                {data?.experience?.length > 0 && (
                    <Cell label="In [4]:" out={
                        <div className="overflow-x-auto">
                            <table className="w-full text-xs border-collapse">
                                <thead><tr className="border-b border-gray-200">{["role", "company", "duration"].map(h => <th key={h} className="text-left py-1 pr-6 text-gray-500 font-normal">{h}</th>)}</tr></thead>
                                <tbody>{data.experience.map((j, i: number) => <tr key={`${j.role}-${i}`} className="border-b border-gray-100"><td className="py-1 pr-6 text-blue-600">{j.role}</td><td className="py-1 pr-6">{j.company}</td><td className="py-1 text-gray-500">{j.duration}</td></tr>)}</tbody>
                            </table>
                        </div>
                    }>
                        <p><span className="text-blue-600">pd</span>.<span className="text-orange-500">DataFrame</span>(<span className="text-blue-600">{data?.name?.split(" ")[0]?.toLowerCase() || "dev"}</span>.<span className="text-orange-500">experience</span>)</p>
                    </Cell>
                )}

                {/* Education */}
                {data?.education?.length > 0 && (
                    <Cell label="In [5]:">
                        <div className="space-y-2">
                            {data.education.map((e, i: number) => (
                                <p key={i}><span className="text-gray-400"># </span><span className="text-green-700 font-bold">{e.school}</span> — <span className="text-gray-600">{e.degree}</span> <span className="text-gray-400">({e.duration})</span></p>
                            ))}
                        </div>
                    </Cell>
                )}

                {/* Projects as outputs */}
                {data?.projects?.length > 0 && data.projects.map((p, i: number) => (
                    <Cell key={i} label={`In [${6 + i}]:`} out={
                        <div>
                            <span className="text-blue-600 font-bold">{p.title}</span>
                            <span className="text-gray-500 ml-2">— {p.desc?.substring(0, 60)}</span>
                            <div className="flex gap-2 mt-1">
                                {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline text-xs flex items-center gap-1"><Github className="w-3 h-3" />source</a>}
                                {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline text-xs flex items-center gap-1"><ExternalLink className="w-3 h-3" />demo</a>}
                            </div>
                        </div>
                    }>
                        <p><span className="text-orange-500">run_project</span>(<span className="text-green-600">&quot;{p.title}&quot;</span>, tech=[{p.tech?.map((t: string) => `"${t}"`).join(", ")}])</p>
                    </Cell>
                ))}
            </div>
        </div>
    );
}

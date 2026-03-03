"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, Download, Mail, MonitorIcon } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

function Taskbar({ name }: { name: string }) {
    const [time, setTime] = useState("");
    useEffect(() => {
        const update = () => setTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
        update();
        const t = setInterval(update, 1000);
        return () => clearInterval(t);
    }, []);
    return (
        <div className="h-8 bg-[#2C001E] flex items-center justify-between px-4 text-white text-xs select-none">
            <div className="flex items-center gap-3">
                <span className="text-orange-400 font-bold flex items-center gap-1">
                    <MonitorIcon className="w-3.5 h-3.5" /> Activities
                </span>
            </div>
            <span className="font-bold text-white/80">{name}</span>
            <span suppressHydrationWarning className="text-white/60">{time}</span>
        </div>
    );
}

export default function UbuntuDesktopTemplate({ data }: { data: any }) {
    const [openWindow, setOpenWindow] = useState<string>("about");

    const windows: Record<string, { title: string; content: React.ReactNode }> = {
        about: {
            title: "about.txt — Text Editor",
            content: (
                <div className="font-mono text-sm p-4 h-full overflow-y-auto bg-white text-gray-900">
                    <p className="text-orange-600 font-bold mb-4"># {data?.name || "Developer"}</p>
                    <p className="text-gray-700 mb-2"><span className="text-blue-600">Role:</span> {data?.role || "Software Engineer"}</p>
                    {data?.location && <p className="text-gray-700 mb-2"><span className="text-blue-600">Location:</span> {data.location}</p>}
                    {data?.email && <p className="text-gray-700 mb-2"><span className="text-blue-600">Email:</span> <a href={`mailto:${data.email}`} className="text-orange-500 hover:underline">{data.email}</a></p>}
                    {data?.socials?.github && <p className="text-gray-700 mb-2"><span className="text-blue-600">GitHub:</span> <a href={data.socials.github} target="_blank" rel="noreferrer" className="text-orange-500 hover:underline">{data.socials.github}</a></p>}
                    {data?.socials?.leetcode && <p className="text-gray-700 mb-2"><span className="text-blue-600">LeetCode:</span> <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-orange-500 hover:underline">{data.socials.leetcode}</a></p>}
                    <div className="mt-4 border-t border-gray-200 pt-4">
                        <p className="text-gray-600 leading-relaxed">{data?.bio || "A passionate developer."}</p>
                    </div>
                    {(data?.socials?.resume || data?.resumeUrl) && (
                        <div className="mt-4">
                            <a href={data.socials?.resume || data.resumeUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-orange-500 text-white px-4 py-2 text-xs font-bold hover:bg-orange-600 transition-colors">
                                <Download className="w-3 h-3" /> Download Resume
                            </a>
                        </div>
                    )}
                </div>
            ),
        },
        skills: {
            title: "Files — skills/",
            content: (
                <div className="p-4 h-full overflow-y-auto bg-[#FAF9F8]">
                    <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                        {data?.skills?.map((skill: string, i: number) => (
                            <div key={i} className="flex flex-col items-center gap-1 p-3 rounded hover:bg-gray-200 cursor-default transition-colors">
                                <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg flex items-center justify-center text-white font-black text-sm">
                                    {skill.charAt(0)}
                                </div>
                                <span className="text-xs text-center font-medium text-gray-700">{skill}</span>
                            </div>
                        ))}
                    </div>
                </div>
            ),
        },
        terminal: {
            title: "Terminal",
            content: (
                <div className="font-mono text-sm p-4 bg-[#300A24] text-white h-full overflow-y-auto">
                    <div className="text-green-400 mb-3">
                        <span className="text-[#E07400]">user@ubuntu</span>:<span className="text-blue-400">~</span>$ cat experience.log
                    </div>
                    {data?.experience?.map((job: any, i: number) => (
                        <div key={i} className="mb-4">
                            <p className="text-[#E07400]">[{job.duration}]</p>
                            <p className="text-white font-bold">{job.role}</p>
                            <p className="text-green-400">@ {job.company}</p>
                            {job.description && <p className="text-gray-400 mt-1 leading-relaxed">{job.description}</p>}
                        </div>
                    ))}
                    <div className="text-green-400 mt-4 mb-3">
                        <span className="text-[#E07400]">user@ubuntu</span>:<span className="text-blue-400">~</span>$ cat education.log
                    </div>
                    {data?.education?.map((edu: any, i: number) => (
                        <div key={i} className="mb-3">
                            <p className="text-[#E07400]">[{edu.duration}]</p>
                            <p className="text-white font-bold">{edu.school}</p>
                            <p className="text-green-400">{edu.degree}</p>
                        </div>
                    ))}
                    <div className="text-green-400 mt-2">
                        <span className="text-[#E07400]">user@ubuntu</span>:<span className="text-blue-400">~</span>$ <span className="animate-pulse">_</span>
                    </div>
                </div>
            ),
        },
        projects: {
            title: "Projects — Nautilus",
            content: (
                <div className="p-4 h-full overflow-y-auto bg-white">
                    <div className="space-y-3">
                        {data?.projects?.map((project: any, i: number) => (
                            <div key={i} className="flex items-start gap-3 p-3 rounded hover:bg-gray-100 transition-colors group border border-transparent hover:border-gray-200">
                                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center text-white font-black text-sm flex-shrink-0">
                                    {project.title?.charAt(0) || "P"}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="font-bold text-sm text-gray-900">{project.title}</p>
                                    <p className="text-xs text-gray-500 line-clamp-2">{project.desc}</p>
                                    <div className="flex gap-2 mt-1">
                                        {project.tech?.slice(0, 3).map((t: string, j: number) => (
                                            <span key={j} className="text-[10px] text-gray-400">{t}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                    {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-700"><Github className="w-4 h-4" /></a>}
                                    {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-700"><ExternalLink className="w-4 h-4" /></a>}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ),
        },
    };

    const activeWin = windows[openWindow];

    return (
        <div className="min-h-screen flex flex-col bg-[#2C001E] text-white" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, rgba(116,0,184,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(224,116,0,0.1) 0%, transparent 40%)" }}>
            <Taskbar name={data?.name || "Developer"} />

            {/* Desktop icons */}
            <div className="flex gap-4 p-4">
                {Object.entries(windows).map(([id, win]) => (
                    <button key={id} onDoubleClick={() => setOpenWindow(id)} onClick={() => setOpenWindow(id)}
                        className={`flex flex-col items-center gap-1 p-2 rounded cursor-pointer ${openWindow === id ? "bg-white/10" : "hover:bg-white/5"} transition-colors`}
                    >
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-2xl">
                            {id === "about" ? "📄" : id === "skills" ? "📁" : id === "terminal" ? "⬛" : "🚀"}
                        </div>
                        <span className="text-xs text-white/80 text-center font-medium capitalize">{id}</span>
                    </button>
                ))}
            </div>

            {/* Window */}
            <div className="mx-4 mb-4 flex-1 min-h-[500px] border border-white/10 rounded-xl overflow-hidden shadow-2xl flex flex-col">
                {/* Window chrome */}
                <div className="bg-[#3E3E3E] flex items-center gap-2 px-4 py-2.5 border-b border-black/20">
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                        <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                        <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                    </div>
                    <span className="flex-1 text-center text-xs text-white/60 font-medium">{activeWin.title}</span>
                </div>
                {/* Window content */}
                <div className="flex-1 overflow-hidden">
                    {activeWin.content}
                </div>
            </div>
        </div>
    );
}

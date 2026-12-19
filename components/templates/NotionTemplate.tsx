"use client";
import type { PortfolioData } from "@/types/portfolio";

import { motion } from "framer-motion";
import { FileText, MapPin, Briefcase, Code, Link as LinkIcon } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function NotionTemplate({ data }: { data: PortfolioData }) {
  const getInitials = (name: string) => {
    return name ? name.charAt(0).toUpperCase() : "👤";
  };

  return (
    // Clean, flat background typical of productivity tools. Very lightweight on mobile.
    <div className="min-h-screen bg-[#FFFFFF] dark:bg-[#191919] text-[#37352F] dark:text-[#EBEBEB] font-sans selection:bg-blue-200 dark:selection:bg-blue-900 pb-32">

      {/* --- NOTION COVER IMAGE --- */}
      <div className="w-full h-48 md:h-64 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-800 dark:to-gray-700 relative group">
        {/* You can replace this gradient with a real image later via data.coverImage */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
      </div>

      {/* --- MAIN PAGE CONTENT --- */}
      <main className="max-w-4xl mx-auto px-6 md:px-12 relative -mt-12 md:-mt-16">

        {/* Profile Icon (Emoji or Initials style) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="w-24 h-24 md:w-32 md:h-32 bg-white dark:bg-[#191919] rounded-xl flex items-center justify-center text-4xl md:text-6xl border-4 border-white dark:border-[#191919] shadow-sm mb-6 will-change-transform"
        >
          {getInitials(data?.name)}
        </motion.div>

        {/* Page Title */}
        <motion.h1
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="text-4xl md:text-5xl font-bold tracking-tight mb-2 text-[#37352F] dark:text-white will-change-opacity"
        >
          {data?.name || "Developer Portfolio"}
        </motion.h1>

        {/* Properties / Metadata Block */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
          className="flex flex-col gap-2 py-4 text-sm text-[#787774] dark:text-[#9B9A97] mb-8 will-change-opacity"
        >
          <div className="flex items-center gap-4">
            <span className="w-24 flex items-center gap-2"><Briefcase className="w-4 h-4" /> Role</span>
            <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-[#37352F] dark:text-[#EBEBEB]">{data?.role || "Software Engineer"}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="w-24 flex items-center gap-2"><MapPin className="w-4 h-4" /> Location</span>
            <span className="text-[#37352F] dark:text-[#EBEBEB] underline decoration-gray-300 dark:decoration-gray-600 underline-offset-4">{data?.location || "Remote"}</span>
          </div>
          {data?.email && (
            <div className="flex items-center gap-4">
              <span className="w-24 flex items-center gap-2"><LinkIcon className="w-4 h-4" /> Contact</span>
              <a href={`mailto:${data.email}`} className="text-blue-600 dark:text-blue-400 hover:underline">{data.email}</a>
            </div>
          )}
          {data?.socials?.leetcode && (
            <div className="flex items-center gap-4">
              <span className="w-24 flex items-center gap-2"><LeetCodeIcon className="w-4 h-4" /> LeetCode</span>
              <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="text-yellow-600 dark:text-yellow-400 hover:underline">View Profile →</a>
            </div>
          )}
        </motion.div>

        {/* Divider */}
        <div className="w-full h-px bg-gray-200 dark:bg-gray-800 mb-8"></div>

        {/* Bio Block */}
        <div className="mb-12">
          <p className="text-lg leading-relaxed whitespace-pre-wrap">
            {data?.bio || "Welcome to my digital workspace. I organize my projects, experience, and thoughts here."}
          </p>
        </div>

        {/* Callout Block (Resume) */}
        {data?.socials?.resume && (
          <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-md border border-gray-200 dark:border-gray-700 mb-12">
            <span className="text-xl">💡</span>
            <div className="text-sm">
              <strong>Looking for my formal resume?</strong><br />
              You can download the official PDF version <a href={data.socials.resume} target="_blank" rel="noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">right here</a>.
            </div>
          </div>
        )}

        {/* Skills (Database Tags Style) */}
        {data?.skills?.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><Code className="w-6 h-6 text-gray-400" /> Technologies</h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill: string, i: number) => {
                // Notion-like random subtle tag colors
                const colors = [
                  "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
                  "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
                  "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
                  "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
                  "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300"
                ];
                const colorClass = colors[i % colors.length];

                return (
                  <span key={i} className={`px-2 py-1 text-sm rounded-md ${colorClass}`}>
                    {skill}
                  </span>
                )
              })}
            </div>
          </div>
        )}

        {/* Experience (Toggle List Style) */}
        {data?.experience?.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><Briefcase className="w-6 h-6 text-gray-400" /> Work Experience</h2>
            <div className="space-y-2">
              {data.experience.map((job, i: number) => (
                <details key={i} className="group">
                  <summary className="flex items-center gap-2 cursor-pointer p-2 hover:bg-gray-100 dark:hover:bg-gray-800/50 rounded-md list-none font-medium">
                    <span className="text-gray-400 group-open:rotate-90 transition-transform">▶</span>
                    {job.role} at {job.company}
                    <span className="ml-auto text-xs text-gray-400 font-normal">{job.duration}</span>
                  </summary>
                  <div className="pl-8 pr-4 py-2 text-sm text-gray-600 dark:text-gray-400 border-l-2 border-gray-200 dark:border-gray-800 ml-3 mt-1 mb-4">
                    {job.description}
                  </div>
                </details>
              ))}
            </div>
          </div>
        )}

        {/* Projects (Gallery Database View) */}
        {data?.projects?.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2"><FileText className="w-6 h-6 text-gray-400" /> Project Gallery</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.projects.map((project, i: number) => (
                // OPTIMIZED: Using will-change-transform for smooth hover scaling
                <a
                  key={i}
                  href={project.link || project.github || "#"}
                  target="_blank" rel="noreferrer"
                  className="flex flex-col border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden hover:shadow-md transition-shadow bg-white dark:bg-[#191919] group will-change-transform hover:-translate-y-1 duration-200"
                >
                  {/* Fake Image Placeholder Area */}
                  <div className="h-32 bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-800 flex items-center justify-center text-gray-400">
                    <FileText className="w-8 h-8 opacity-20" />
                  </div>

                  <div className="p-4 flex flex-col flex-1">
                    <h3 className="font-bold text-base mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{project.title}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">{project.desc}</p>

                    <div className="mt-auto flex flex-wrap gap-1">
                      {project.tech?.slice(0, 3).map((t: string, j: number) => (
                        <span key={j} className="text-[10px] bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-1.5 py-0.5 rounded">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
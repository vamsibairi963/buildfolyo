"use client";
import type { PortfolioData } from "@/types/portfolio";

import { Github, Linkedin, Mail } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function CyberFooter({ data }: { data?: PortfolioData }) {
  return (
    <footer className="border-t border-lime-500/30 bg-[#020202] text-lime-500 font-mono text-sm py-16 px-6 relative z-10">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* Left: Terminal Output */}
        <div className="flex flex-col gap-2">
          <p className="text-gray-500">root@folyo:~$ ./terminate_session.sh</p>
          <p className="text-lime-400">Closing active connections...</p>
          <p className="text-lime-400">Saving system state to memory...</p>
          <p className="text-gray-500 mt-4">root@folyo:~$ echo &quot;Goodbye.&quot;</p>
          <p className="text-white font-bold text-xl mt-2">Goodbye.</p>
          <div className="mt-8 text-xs text-gray-600">
            SYS_VER: 2.0.4 // © {new Date().getFullYear()} {data?.name || "Dev"}
          </div>
        </div>

        {/* Right: Command Links */}
        <div className="flex flex-col items-start md:items-end gap-4">
          <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">Available Commands</p>

          {data?.socials?.github && (
            <a href={data.socials.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-white hover:translate-x-2 transition-all group">
              <Github className="w-4 h-4" /> <span className="group-hover:underline">./connect --github</span>
            </a>
          )}
          {data?.socials?.linkedin && (
            <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-white hover:translate-x-2 transition-all group">
              <Linkedin className="w-4 h-4" /> <span className="group-hover:underline">./connect --linkedin</span>
            </a>
          )}
          {data?.socials?.leetcode && (
            <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-yellow-400 hover:translate-x-2 transition-all group">
              <LeetCodeIcon className="w-4 h-4" /> <span className="group-hover:underline">./connect --leetcode</span>
            </a>
          )}
          {data?.email && (
            <a href={`mailto:${data.email}`} className="flex items-center gap-3 hover:text-white hover:translate-x-2 transition-all group mt-4 text-lime-300">
              <Mail className="w-4 h-4" /> <span className="group-hover:underline">mail -s &quot;Ping&quot; {data.email}</span>
            </a>
          )}
        </div>

      </div>
    </footer>
  );
}
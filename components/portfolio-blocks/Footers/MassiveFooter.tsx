"use client";
import type { PortfolioData } from "@/types/portfolio";

import { Mail, Github, Linkedin, Twitter } from "lucide-react";
import { formatUrl } from "@/lib/utils";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function MassiveFooter({ data }: { data: PortfolioData }) {
  return (
    <footer id="page-3-footer" className="w-full flex flex-col items-center justify-center relative z-10 px-6 pt-32 pb-10 bg-black border-t border-white/5">

      {/* Massive call to action text */}
      <div className="max-w-4xl mx-auto text-center space-y-10 mb-32">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter">
          Let&apos;s build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-500">extraordinary.</span>
        </h2>

        <p className="text-xl text-slate-400 font-light mt-10">
          Currently open for new roles and exciting projects.
        </p>

        <a href={`mailto:${data?.email || ""}`} className="inline-flex items-center gap-3 px-12 py-6 mt-10 bg-cyan-600 hover:bg-cyan-500 text-white rounded-full font-bold text-xl transition-all shadow-[0_0_40px_rgba(6,182,212,0.4)] hover:shadow-[0_0_60px_rgba(6,182,212,0.6)] hover:-translate-y-2">
          <Mail size={24} /> Start a Conversation
        </a>
      </div>

      {/* Bottom Socials & Copyright */}
      <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 pt-10 border-t border-slate-800/50">
        <div className="space-y-1 text-center md:text-left">
          <h3 className="text-xl font-bold text-white">{data?.name || "Portfolio"}</h3>
          <p className="text-sm text-slate-500">© {new Date().getFullYear()} All rights reserved.</p>
        </div>

        <div className="flex items-center justify-center gap-6">
          {data?.socials?.github && (
            <a href={formatUrl(data.socials.github)} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-white transition-colors">
              <Github size={24} />
            </a>
          )}
          {data?.socials?.linkedin && (
            <a href={formatUrl(data.socials.linkedin)} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-blue-400 transition-colors">
              <Linkedin size={24} />
            </a>
          )}
          {data?.socials?.twitter && (
            <a href={formatUrl(data.socials.twitter)} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-blue-400 transition-colors">
              <Twitter size={24} />
            </a>
          )}
          {data?.socials?.leetcode && (
            <a href={formatUrl(data.socials.leetcode)} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-yellow-400 transition-colors">
              <LeetCodeIcon className="w-6 h-6" />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
"use client";

import { motion } from "framer-motion";
import { User, FolderGit2, Terminal, Mail, FileText } from "lucide-react";
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

export default function OSDock({ data }: { data?: any }) {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-white/30 dark:bg-black/40 backdrop-blur-2xl border border-white/20 p-2 rounded-2xl shadow-2xl flex items-center gap-2">

        <DockIcon href="#about" icon={<User className="w-6 h-6" />} label="About Me" color="bg-blue-500" />
        <DockIcon href="#projects" icon={<FolderGit2 className="w-6 h-6" />} label="Projects" color="bg-orange-500" />
        <DockIcon href="#skills" icon={<Terminal className="w-6 h-6" />} label="Terminal" color="bg-gray-800" />

        <div className="w-px h-10 bg-white/20 mx-2"></div> {/* Divider */}

        {data?.socials?.resume && (
          <DockIcon href={data.socials.resume} icon={<FileText className="w-6 h-6" />} label="Resume" color="bg-green-500" />
        )}
        {data?.socials?.leetcode && (
          <DockIcon href={data.socials.leetcode} icon={<LeetCodeIcon className="w-6 h-6" />} label="LeetCode" color="bg-yellow-500" />
        )}
        <DockIcon href={`mailto:${data?.email}`} icon={<Mail className="w-6 h-6" />} label="Mail" color="bg-blue-400" />

      </div>
    </div>
  );
}

// Micro-component for the bouncy dock icons
const DockIcon = ({ icon, label, color, href }: any) => (
  <a href={href} className="relative group">
    <motion.div
      whileHover={{ scale: 1.3, y: -10 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={`w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg border border-white/20 ${color}`}
    >
      {icon}
    </motion.div>

    {/* Tooltip */}
    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black/70 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap backdrop-blur-md">
      {label}
    </div>

    {/* Active Dot indicator */}
    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-white/50 rounded-full"></div>
  </a>
);
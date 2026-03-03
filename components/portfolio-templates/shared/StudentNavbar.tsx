import React from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { formatUrl } from '@/lib/utils';
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

interface StudentNavbarProps {
    name: string;
    resumeUrl?: string;
    githubUrl?: string;
    linkedinUrl?: string;
    leetcodeUrl?: string;
}

export default function StudentNavbar({ name, resumeUrl, githubUrl, linkedinUrl, leetcodeUrl }: StudentNavbarProps) {
    return (
        <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 will-change-transform will-change-opacity"
        >
            <div className="font-bold text-lg tracking-tight">
                {name ? name.split(' ')[0] : 'Portfolio'}
                <span className="text-violet-500">.</span>
            </div>

            <div className="flex items-center gap-4">
                {githubUrl && (
                    <a href={formatUrl(githubUrl)} target="_blank" rel="noreferrer" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">
                        GitHub
                    </a>
                )}
                {leetcodeUrl && (
                    <a href={formatUrl(leetcodeUrl)} target="_blank" rel="noreferrer" className="text-sm font-medium text-zinc-600 hover:text-yellow-500 dark:text-zinc-400 dark:hover:text-yellow-400 transition-colors flex items-center gap-1 hide-on-mobile">
                        <LeetCodeIcon className="w-3.5 h-3.5" /> LeetCode
                    </a>
                )}
                {linkedinUrl && (
                    <a href={formatUrl(linkedinUrl)} target="_blank" rel="noreferrer" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors hide-on-mobile">
                        LinkedIn
                    </a>
                )}

                {resumeUrl && (
                    <a
                        href={formatUrl(resumeUrl)}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-zinc-900 dark:bg-white dark:text-zinc-900 rounded-full hover:scale-105 active:scale-95 transition-transform will-change-transform"
                    >
                        <Download size={14} /> Resume
                    </a>
                )}
            </div>
        </motion.nav>
    );
}

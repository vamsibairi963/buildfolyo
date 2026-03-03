import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Trophy } from 'lucide-react';

interface StudentProjectCardProps {
    project: {
        title: string;
        desc: string;
        tech?: string[];
        link?: string;
        github?: string;
        isHackathonWinner?: boolean;
        award?: string;
    };
    index: number;
}

export default function StudentProjectCard({ project, index }: StudentProjectCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative flex flex-col p-6 md:p-8 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl hover:border-violet-500/50 dark:hover:border-violet-500/50 transition-colors will-change-transform will-change-opacity"
        >
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-xl md:text-2xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-3">
                        {project.title}
                    </h3>
                    {project.isHackathonWinner && (
                        <span className="inline-flex items-center gap-1.5 mt-2 px-2.5 py-1 rounded-md bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-500 text-xs font-semibold tracking-wide border border-yellow-200 dark:border-yellow-700/50">
                            <Trophy size={12} className="text-yellow-600 dark:text-yellow-500" /> {project.award || "Hackathon Winner"}
                        </span>
                    )}
                </div>

                <div className="flex gap-3 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300">
                    {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" className="hover:scale-110 transition-transform will-change-transform">
                            <Github size={20} />
                        </a>
                    )}
                    {project.link && (
                        <a href={project.link} target="_blank" rel="noreferrer" className="hover:scale-110 transition-transform will-change-transform">
                            <ExternalLink size={20} />
                        </a>
                    )}
                </div>
            </div>

            <p className="font-medium text-zinc-600 dark:text-zinc-400 mb-6 flex-1 leading-relaxed">
                {project.desc}
            </p>

            {project.tech && project.tech.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((t, i) => (
                        <span key={i} className="px-3 py-1 text-xs font-semibold bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 rounded-full shadow-sm">
                            {t}
                        </span>
                    ))}
                </div>
            )}
        </motion.div>
    );
}

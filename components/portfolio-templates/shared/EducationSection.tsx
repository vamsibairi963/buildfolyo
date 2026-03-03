import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';

interface EducationItem {
    school: string;
    degree: string;
    duration?: string;
    location?: string;
    description?: string;
}

interface EducationSectionProps {
    education: EducationItem[];
}

export default function EducationSection({ education }: EducationSectionProps) {
    if (!education || education.length === 0) return null;

    return (
        <section className="w-full relative py-20 border-t border-zinc-200 dark:border-zinc-800/50">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className="max-w-4xl mx-auto px-6"
            >
                <div className="flex items-center gap-4 mb-12">
                    <div className="p-3 bg-violet-100 dark:bg-violet-900/30 rounded-xl text-violet-600 dark:text-violet-400">
                        <GraduationCap size={24} />
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight">Education</h2>
                </div>

                <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zinc-200 dark:before:via-zinc-800 before:to-transparent">
                    {education.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active will-change-transform will-change-opacity"
                        >
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-[#09090B] bg-zinc-200 dark:bg-zinc-800 text-zinc-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                                <span className="w-2 h-2 bg-violet-500 rounded-full group-hover:scale-150 transition-transform will-change-transform" />
                            </div>

                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
                                    <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100">{item.school}</h3>
                                    {item.duration && (
                                        <span className="text-xs font-semibold text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-900/20 px-2 py-1 rounded-md shrink-0">
                                            {item.duration}
                                        </span>
                                    )}
                                </div>
                                <div className="text-zinc-600 dark:text-zinc-300 font-medium mb-3">
                                    {item.degree}
                                </div>

                                {item.location && (
                                    <div className="flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400 mb-2">
                                        <MapPin size={14} /> {item.location}
                                    </div>
                                )}

                                {item.description && (
                                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-3 leading-relaxed">
                                        {item.description}
                                    </p>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}

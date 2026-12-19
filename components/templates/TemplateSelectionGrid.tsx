"use client";

import Image from "next/image";
import { memo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Eye } from "lucide-react";
import { TemplateConfig } from "@/lib/config/templates";

const SPRING_TRANSITION = {
  type: "spring",
  stiffness: 300,
  damping: 30,
} as const;

interface TemplateSelectionGridProps {
  isApplying: string | null;
  onApplyTheme: (themeId: string) => void;
  onTemplateSelect: (template: TemplateConfig) => void;
  templates: TemplateConfig[];
}

function TemplateSelectionGridComponent({
  isApplying,
  onApplyTheme,
  onTemplateSelect,
  templates,
}: TemplateSelectionGridProps) {
  return (
    <motion.div
      layout
      transition={{ layout: SPRING_TRANSITION }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10"
    >
      <AnimatePresence mode="popLayout">
        {templates.map((template) => (
          <motion.div
            layout
            key={template.id}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: -16 }}
            transition={SPRING_TRANSITION}
            className="flex flex-col rounded-2xl bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 overflow-hidden hover:shadow-2xl hover:border-violet-300 dark:hover:border-violet-700/50 transition-all duration-300 group"
          >
            <div
              className="relative h-64 lg:h-80 w-full bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center overflow-hidden border-b border-gray-200 dark:border-zinc-800 cursor-pointer"
              onClick={() => onTemplateSelect(template)}
            >
              <Image fill sizes="(max-width: 768px) 100vw, 50vw"
                src={template.thumbnail}
                alt={`${template.name} Preview`}
                className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://placehold.co/800x600/1a1a1a/60a5fa?text=Preview+Coming+Soon";
                }}
              />

              {template.isPremium && (
                <span className="absolute top-4 left-4 bg-yellow-400 text-black text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-lg z-10">
                  Pro
                </span>
              )}

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onApplyTheme(template.id);
                }}
                disabled={isApplying === template.id}
                className="absolute top-4 right-4 z-20 px-4 py-2 bg-black/50 backdrop-blur-md text-white border border-white/20 rounded-full font-bold flex items-center gap-2 shadow-lg opacity-0 group-hover:opacity-100 hover:bg-violet-400 transition-all duration-300 cursor-pointer"
              >
                {isApplying === template.id ? (
                  "Deploying..."
                ) : (
                  <>
                    Quick Build{" "}
                    <ArrowRight className="w-4 h-4 hover:animate-spin transition-transform duration-300" />
                  </>
                )}
              </button>
            </div>

            <a
              href={`/preview/${template.id}`}
              target="_blank"
              className="relative p-5 cursor-pointer bg-white dark:bg-zinc-950 block group/bottom"
            >
              <div className="flex justify-between items-start mb-2 relative z-10 transition-opacity duration-300 group-hover/bottom:opacity-30">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {template.name}
                </h3>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 relative z-10 transition-opacity duration-300 group-hover/bottom:opacity-30">
                {template.shortDescription}
              </p>

              <div className="absolute inset-0 bg-white/30 dark:bg-zinc-950/30 backdrop-blur-[2px] opacity-0 group-hover/bottom:opacity-100 transition-all duration-300 flex items-center justify-center z-20">
                <span className="text-violet-800 dark:text-violet-300 font-extrabold flex items-center gap-2 drop-shadow-md bg-white/80 dark:bg-black/80 px-5 py-2 rounded-full transform translate-y-2 group-hover/bottom:translate-y-0 transition-transform duration-300">
                  <Eye className="w-4 h-4" /> Live Preview
                </span>
              </div>
            </a>
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}

export const TemplateSelectionGrid = memo(TemplateSelectionGridComponent);

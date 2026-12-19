"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, Lock, Terminal, Loader2, ChevronRight, ArrowRight } from "lucide-react";
import Link from "next/link";

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  templateId: string;
  templateName: string;
  fileName: string;
  userPlan: string;
}

export default function DownloadModal({
  isOpen,
  onClose,
  templateId,
  templateName,
  fileName,
  userPlan,
}: DownloadModalProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState("");

  const isDeveloper = userPlan === "DEVELOPER";

  const handleDownload = async () => {
    setIsDownloading(true);
    setError("");

    try {
      const res = await fetch("/api/templates/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fileName, templateId }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Download failed.");
      }

      // Programmatically trigger the ZIP download
      const link = document.createElement("a");
      link.href = data.downloadUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => onClose(), 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center px-4">
          {/* Dark Backdrop */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-[#09090B] border border-white/[0.08] rounded-3xl shadow-[0_0_80px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="relative px-8 py-8 border-b border-white/[0.04] bg-gradient-to-b from-white/[0.04] to-transparent">
              <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2 text-zinc-500 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-3">
                <Terminal className="w-5 h-5 text-fuchsia-400" />
                <span className="text-sm font-bold tracking-widest text-fuchsia-400 uppercase">Local Setup</span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-2">
                Two commands. <br className="sm:hidden" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-500">
                  Infinite possibilities.
                </span>
              </h3>
              <p className="text-zinc-400 text-lg font-medium">
                Unzip the source code and bring your portfolio to life in under 60 seconds.
              </p>
            </div>

            {/* Quick Start Guide */}
            <div className="p-8 space-y-8 bg-[#040405]">
              <div className="flex items-start gap-5">
                <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0 shadow-inner">
                  <span className="text-zinc-400 font-bold font-mono">1</span>
                </div>
                <div className="w-full">
                  <h4 className="text-lg font-bold text-white mb-1">Install Dependencies</h4>
                  <p className="text-zinc-500 mb-3 text-sm">Open your terminal in the unzipped folder and install the required packages.</p>
                  <div className="bg-[#000] border border-white/10 rounded-xl p-4 font-mono text-sm flex items-center gap-3">
                    <ChevronRight className="w-4 h-4 text-violet-500" />
                    <span className="text-zinc-300"><span className="text-fuchsia-400">npm</span> install</span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0 shadow-inner">
                  <span className="text-zinc-400 font-bold font-mono">2</span>
                </div>
                <div className="w-full">
                  <h4 className="text-lg font-bold text-white mb-1">Start the Engine</h4>
                  <p className="text-zinc-500 mb-3 text-sm">Launch the local development server. Your site will instantly load at localhost:3000.</p>
                  <div className="bg-[#000] border border-white/10 rounded-xl p-4 font-mono text-sm flex items-center gap-3">
                    <ChevronRight className="w-4 h-4 text-violet-500" />
                    <span className="text-zinc-300"><span className="text-fuchsia-400">npm</span> run dev</span>
                  </div>
                </div>
              </div>

              {/* Error message */}
              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm font-bold flex items-center gap-2">
                  <X className="w-5 h-5 shrink-0" /> {error}
                </div>
              )}
            </div>

            {/* CTA Footer */}
            <div className="p-8 border-t border-white/[0.04] bg-[#09090B] flex flex-col gap-4">

              {/* ── LOCKED STATE — shown for non-DEVELOPER users ── */}
              {!isDeveloper ? (
                <div className="flex flex-col gap-3">
                  <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-amber-300 text-sm font-semibold flex items-start gap-3">
                    <Lock className="w-5 h-5 shrink-0 mt-0.5 text-amber-400" />
                    <span>
                      Source code download is a <strong>Developer</strong> plan exclusive. Upgrade to get full Next.js source code with commercial usage rights.
                    </span>
                  </div>
                  <Link
                    href="/pricing"
                    onClick={onClose}
                    className="group relative w-full flex items-center justify-center"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 via-violet-500/20 to-pink-500/20 rounded-2xl blur-lg group-hover:opacity-100 opacity-0 transition-opacity duration-500" />
                    <div className="relative w-full py-4 bg-gradient-to-br from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white text-lg font-bold rounded-2xl transition-all flex items-center justify-center gap-3 shadow-lg shadow-violet-500/20">
                      <Lock className="w-5 h-5" /> Upgrade to Developer
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </div>

              ) : (
                /* ── DOWNLOAD BUTTON — DEVELOPER users only ── */
                <div className="relative w-full group">
                  {/* Glowing ring animation */}
                  <motion.div
                    animate={{
                      boxShadow: [
                        "0px 0px 0px rgba(139,92,246,0)",
                        "0px 0px 30px rgba(139,92,246,0.5)",
                        "0px 0px 0px rgba(139,92,246,0)",
                      ],
                    }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 rounded-2xl bg-violet-600 blur-sm opacity-50"
                  />
                  <button
                    onClick={handleDownload}
                    disabled={isDownloading}
                    className="relative w-full py-4 px-4 bg-gradient-to-b from-violet-500 to-violet-700 hover:from-violet-400 hover:to-violet-600 border border-violet-400/50 text-white text-lg rounded-2xl transition-all disabled:opacity-50 flex items-center justify-center overflow-hidden"
                  >
                    {isDownloading ? (
                      <div className="flex items-center gap-3 font-bold">
                        <Loader2 className="w-6 h-6 animate-spin" /> Generating Secure Link...
                      </div>
                    ) : (
                      <div className="flex items-center justify-center w-full min-w-0 font-bold">
                        <Download className="w-5 h-5 shrink-0 mr-2" />
                        <span className="shrink-0 whitespace-pre">Download </span>
                        <span className="truncate max-w-[120px] sm:max-w-[250px] text-violet-200">
                          {templateName}
                        </span>
                        <span className="shrink-0 whitespace-pre"> .ZIP</span>
                      </div>
                    )}
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

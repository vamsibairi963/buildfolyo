"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Loader2, Bug, Lightbulb, User } from "lucide-react";
import { usePathname } from "next/navigation";
import toast from "react-hot-toast";
import { sendFeedbackAction } from "@/app/actions/feedback";

export default function FeedbackWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [type, setType] = useState("Bug Report");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const pathname = usePathname();

  // Hide the feedback widget on live user portfolios and preview pages
  const isAppRoute = pathname === "/" || pathname?.match(/^\/(builder|dashboard|pricing|templates|contact|docs|license|privacy|refund-policy|sign-in|sign-up|terms|api)/);
  const isPreview = pathname?.startsWith("/preview");
  const isAuthPage = /^\/sign-(in|up)(\/|$)/.test(pathname);

  if (!isAppRoute || isPreview) {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      toast.error("Please enter a message before submitting.");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("type", type);
      formData.append("message", message);
      formData.append("currentPath", pathname || "/");

      const result = await sendFeedbackAction(formData);

      if (result?.error) {
        toast.error(result.error);
      } else {
        toast.success("Thanks! Your feedback helps us improve BuildFolyo.");
        setMessage("");
        setIsOpen(false);
      }
    } catch {
      toast.error("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const toggleModal = () => setIsOpen((prev) => !prev);

  const types = [
    { label: "Bug Report", icon: <Bug size={14} /> },
    { label: "Feature Request", icon: <Lightbulb size={14} /> },
    { label: "General", icon: <User size={14} /> },
  ];

  return (
    <>
      {/* Floating Action Button */}
      <div className={`group z-50 flex flex-col items-center gap-3 ${
        isAuthPage ? "absolute top-3 right-4 sm:fixed sm:top-auto sm:bottom-6 sm:right-6" : "fixed bottom-6 right-6"
      }`}>
        {/* Tooltip that appears on hover */}
        <div className="hidden md:flex px-3 py-1.5 bg-zinc-900 border border-zinc-700 text-zinc-300 text-xs font-bold uppercase tracking-widest rounded-lg shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-none">
          Feedback
        </div>
        
        <motion.button
          aria-label={isOpen ? "Close feedback" : "Send feedback"}
          aria-expanded={isOpen}
          onClick={toggleModal}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center justify-center p-4 bg-gradient-to-b from-zinc-800 to-zinc-950 border border-zinc-700 hover:border-zinc-500 text-white rounded-full shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.2)] hover:scale-105 transition-all cursor-pointer ring-2 ring-white/5"
        >
          {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
        </motion.button>
      </div>

      {/* Enhanced Feedback Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-3rem)] bg-[#050505] border border-white/10 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-3xl"
          >
            <div className="p-6 border-b border-white/10 relative overflow-hidden">
               {/* Decorative background glow */}
               <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />
               <h3 className="text-xl font-bold text-white relative z-10 flex items-center gap-2">
                 <MessageSquare className="text-indigo-400" size={20} />
                 Send Feedback
               </h3>
               <p className="text-sm text-gray-400 mt-1 relative z-10">We&apos;d love to hear your thoughts or bug reports so we can improve BuildFolyo.</p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              
              <div className="space-y-3">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Feedback Type</label>
                <div className="flex flex-wrap gap-2">
                  {types.map((t) => (
                    <button
                      key={t.label}
                      type="button"
                      onClick={() => setType(t.label)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                        type === t.label 
                        ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/50' 
                        : 'bg-white/5 text-gray-400 border border-transparent hover:bg-white/10'
                      }`}
                    >
                      {t.icon} {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="What's on your mind? Did you find a bug or have an idea to make BuildFolyo better?"
                  rows={4}
                  className="w-full bg-[#111] border border-white/10 rounded-xl p-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-b from-zinc-800 to-zinc-950 border border-zinc-700 hover:border-zinc-500 text-white text-sm font-bold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_25px_rgba(255,255,255,0.15)] hover:scale-[1.02] cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin text-zinc-400" /> <span className="text-zinc-300">Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} className="text-zinc-400" /> <span className="tracking-wide">Send Feedback</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

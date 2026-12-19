"use client";
import type { PortfolioData } from "@/types/portfolio";
import { useMounted } from "@/lib/hooks/useMounted";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, User, Bot, Sparkles, TerminalSquare, Briefcase, Code, Mail } from "lucide-react";
// 1. IMPORT YOUR CUSTOM ICON
import LeetCodeIcon from "@/components/icons/LeetCodeIcon";

type Message = {
  id: string;
  role: "user" | "ai";
  content: React.ReactNode;
};

export default function AIAssistantTemplate({ data }: { data: PortfolioData }) {
  const mounted = useMounted();
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "intro",
      role: "ai",
      content: (
        <div className="space-y-4">
          <p className="text-lg">Hello! I am the personal AI assistant for <span className="font-bold text-white">{data?.name || "this developer"}</span>.</p>
          <p>I have been trained on their entire professional history, skill set, and portfolio. What would you like to know?</p>
        </div>
      ),
    },
  ]);

  // Prevent Hydration Errors

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (mounted) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, mounted]);

  if (!mounted) return null;

  const handlePrompt = (promptType: string) => {
    if (isTyping) return;

    let userText = "";
    let aiResponse: React.ReactNode = null;

    switch (promptType) {
      case "bio":
        userText = "Who are you and what do you do?";
        aiResponse = (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2"><User className="w-5 h-5" /> Executive Summary</h3>
            <p className="leading-relaxed text-gray-300">{data?.bio || "I build high-performance web applications and digital experiences."}</p>
            <div className="inline-block px-4 py-2 bg-[#2F2F2F] rounded-lg text-sm border border-[#3F3F3F]">
              Current Role: <span className="text-emerald-400 font-bold">{data?.role || "Software Engineer"}</span>
            </div>
          </div>
        );
        break;
      case "experience":
        userText = "Can you detail your professional experience?";
        aiResponse = (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2"><Briefcase className="w-5 h-5" /> Work History</h3>
            <div className="space-y-4">
              {data.experience.map((exp, i: number) => (
                <div key={i} className="bg-[#212121] border border-[#3F3F3F] p-4 rounded-xl relative overflow-hidden group hover:border-emerald-500/50 transition-colors">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500/50"></div>
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2 gap-2">
                    <div>
                      <h4 className="font-bold text-white">{exp.role}</h4>
                      <p className="text-sm text-emerald-400 font-medium">{exp.company}</p>
                    </div>
                    <span className="text-[10px] uppercase tracking-wider text-gray-400 bg-[#2F2F2F] px-2 py-1 rounded w-fit">{exp.duration}</span>
                  </div>
                  {exp.description && <p className="text-sm text-gray-400 mt-2 leading-relaxed">{exp.description}</p>}
                </div>
              ))}
            </div>
          </div>
        );
        break;
      case "projects":
        userText = "Show me your most recent projects.";
        aiResponse = (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2"><TerminalSquare className="w-5 h-5" /> Deployed Architecture</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data?.projects?.map((project, i: number) => (
                <div key={i} className="bg-[#212121] border border-[#3F3F3F] p-4 rounded-xl hover:border-gray-500 transition-colors">
                  <h4 className="font-bold text-white mb-2">{project.title}</h4>
                  <p className="text-sm text-gray-400 mb-4">{project.desc}</p>
                  {project.tech && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((t: string, j: number) => (
                        <span key={j} className="text-[10px] uppercase tracking-wider bg-[#2F2F2F] px-2 py-1 rounded text-gray-300">{t}</span>
                      ))}
                    </div>
                  )}
                  <div className="flex gap-3">
                    {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="text-xs text-blue-400 hover:text-blue-300 underline">View Live</a>}
                    {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="text-xs text-gray-400 hover:text-white underline">Source Code</a>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
        break;
      case "skills":
        userText = "What is your technical stack?";
        aiResponse = (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2"><Code className="w-5 h-5" /> Technical Capabilities</h3>
            <div className="flex flex-wrap gap-2">
              {data?.skills?.map((skill: string, i: number) => (
                <span key={i} className="px-3 py-1.5 bg-[#2F2F2F] border border-[#3F3F3F] rounded-full text-sm text-gray-200">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        );
        break;
      case "contact":
        userText = "How can I get in touch?";
        aiResponse = (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2"><Mail className="w-5 h-5" /> Communication Channels</h3>
            <div className="flex flex-col gap-3">
              {data?.email && (
                <a href={`mailto:${data.email}`} className="flex items-center gap-3 p-3 bg-[#212121] border border-[#3F3F3F] rounded-lg hover:bg-[#2F2F2F] transition-colors w-max">
                  <Mail className="w-4 h-4 text-gray-400" /> <span className="text-blue-400">{data.email}</span>
                </a>
              )}
              <div className="flex flex-wrap gap-3 mt-2">
                 {data?.socials?.linkedin && <a href={data.socials.linkedin} target="_blank" rel="noreferrer" className="px-4 py-2 bg-[#2F2F2F] hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-colors rounded-lg text-sm font-bold border border-[#3F3F3F]">LinkedIn</a>}
                 {data?.socials?.github && <a href={data.socials.github} target="_blank" rel="noreferrer" className="px-4 py-2 bg-[#2F2F2F] hover:bg-white hover:text-black transition-colors rounded-lg text-sm font-bold border border-[#3F3F3F]">GitHub</a>}
                 
                 {/* 2. IMPLEMENTED YOUR COMPONENT HERE */}
                 {data?.socials?.leetcode && <a href={data.socials.leetcode} target="_blank" rel="noreferrer" className="px-4 py-2 bg-[#2F2F2F] hover:bg-orange-500 hover:border-orange-500 hover:text-white transition-colors rounded-lg text-sm font-bold border border-[#3F3F3F] flex items-center gap-2"><LeetCodeIcon className="w-4 h-4"/> LeetCode</a>}
                 
                 {data?.socials?.resume && <a href={data.socials.resume} target="_blank" rel="noreferrer" className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white transition-colors rounded-lg text-sm font-bold">Download Resume</a>}
              </div>
            </div>
          </div>
        );
        break;
    }

    // Append User Message
    const newMsgId = Math.random().toString(36).substring(7);
    setMessages((prev) => [...prev, { id: newMsgId, role: "user", content: userText }]);
    
    // Simulate AI "Thinking"
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [...prev, { id: newMsgId + "ai", role: "ai", content: aiResponse }]);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#212121] text-[#ECECEC] font-sans flex flex-col md:flex-row selection:bg-gray-700">
      
      {/* --- SIDEBAR (History/Settings) --- */}
      <div className="w-full md:w-[260px] bg-[#171717] flex-shrink-0 flex flex-col border-r border-[#2F2F2F] hidden md:flex">
        <div className="p-4">
           <button onClick={() => setMessages([messages[0]])} className="w-full flex items-center gap-2 px-3 py-3 bg-[#212121] hover:bg-[#2F2F2F] border border-[#3F3F3F] transition-colors rounded-lg text-sm font-medium text-white">
             <Sparkles className="w-4 h-4" /> New Chat
           </button>
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-1">
           <div className="text-xs font-bold text-gray-500 mb-3 px-2 mt-4">Today</div>
           <div className="px-3 py-2 text-sm text-gray-300 hover:bg-[#2F2F2F] rounded-lg cursor-pointer truncate">Portfolio initialization</div>
        </div>
        <div className="p-4 border-t border-[#2F2F2F] flex items-center gap-3">
           <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-xs font-bold text-white">
             {data?.name ? data.name.charAt(0) : "U"}
           </div>
           <div className="text-sm font-bold text-white truncate">{data?.name || "Guest"}</div>
        </div>
      </div>

      {/* --- MAIN CHAT AREA --- */}
      <div className="flex-1 flex flex-col h-screen relative">
        
        {/* Header (Mobile Only) */}
        <div className="md:hidden h-14 border-b border-[#2F2F2F] flex items-center px-4 justify-between bg-[#212121] z-10 shrink-0">
           <div className="font-bold text-white flex items-center gap-2">
             <Bot className="w-5 h-5" /> AI Assistant
           </div>
           <button onClick={() => setMessages([messages[0]])} className="text-xs font-bold text-gray-400 bg-[#2F2F2F] px-3 py-1.5 rounded-md">Reset</button>
        </div>

        {/* Chat Stream */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
          <div className="max-w-3xl mx-auto space-y-6 pb-36">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div 
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-4 md:gap-6 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {/* AI Avatar */}
                  {msg.role === "ai" && (
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-emerald-600 flex items-center justify-center shrink-0 shadow-lg border border-emerald-500/50 mt-1">
                      <Bot className="w-5 h-5 text-white" />
                    </div>
                  )}

                  {/* Message Bubble */}
                  <div className={`max-w-[85%] md:max-w-[75%] p-4 md:p-5 rounded-2xl ${
                    msg.role === "user" 
                      ? "bg-[#2F2F2F] text-white rounded-tr-sm shadow-md" 
                      : "bg-transparent text-gray-200"
                  }`}>
                    {msg.content}
                  </div>

                  {/* User Avatar */}
                  {msg.role === "user" && (
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-blue-600 flex items-center justify-center shrink-0 mt-1 shadow-md">
                      <User className="w-5 h-5 text-white" />
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4 md:gap-6">
                 <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-emerald-600 flex items-center justify-center shrink-0">
                    <Bot className="w-5 h-5 text-white" />
                 </div>
                 <div className="flex gap-1 items-center p-4">
                    <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></span>
                    <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></span>
                 </div>
              </motion.div>
            )}
            
            <div ref={chatEndRef} />
          </div>
        </div>

        {/* --- INPUT AREA (Fixed to bottom) --- */}
        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-[#212121] via-[#212121] to-transparent pt-12 pb-6 px-4 md:px-8">
          <div className="max-w-3xl mx-auto flex flex-col gap-3">
            
            {/* Prompt Buttons - Conditionally Rendered Based on Data */}
            <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-none">
               {(data?.bio || data?.role) && <PromptButton icon={<User className="w-4 h-4"/>} text="About Me" onClick={() => handlePrompt("bio")} />}
               
               {data?.experience?.length > 0 && <PromptButton icon={<Briefcase className="w-4 h-4"/>} text="Experience" onClick={() => handlePrompt("experience")} />}
               
               {data?.projects?.length > 0 && <PromptButton icon={<TerminalSquare className="w-4 h-4"/>} text="View Projects" onClick={() => handlePrompt("projects")} />}
               
               {data?.skills?.length > 0 && <PromptButton icon={<Code className="w-4 h-4"/>} text="Tech Stack" onClick={() => handlePrompt("skills")} />}
               
               {(data?.email || data?.socials) && <PromptButton icon={<Mail className="w-4 h-4"/>} text="Contact Info" onClick={() => handlePrompt("contact")} />}
            </div>

            {/* Fake Input Box */}
            <div className="w-full bg-[#2F2F2F] border border-[#3F3F3F] rounded-2xl flex items-center px-4 py-3 shadow-lg">
               <input 
                 type="text" 
                 disabled 
                 placeholder="Select a prompt above to interact..." 
                 className="flex-1 bg-transparent border-none outline-none text-gray-300 placeholder-gray-500 text-sm md:text-base cursor-not-allowed"
               />
               <div className="p-2 bg-[#3F3F3F] rounded-lg text-gray-400">
                  <Send className="w-4 h-4" />
               </div>
            </div>
            <div className="text-center text-[10px] text-gray-500">
               AI responses are generated based on {data?.name || "the developer"}&apos;s verified portfolio data.
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

const PromptButton = ({ icon, text, onClick }: { icon: React.ReactNode, text: string, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className="flex items-center gap-2 px-4 py-2.5 bg-[#212121] border border-[#3F3F3F] text-gray-300 hover:bg-[#2F2F2F] hover:text-white transition-colors rounded-xl text-sm font-medium whitespace-nowrap flex-shrink-0 shadow-sm"
  >
    {icon} {text}
  </button>
);
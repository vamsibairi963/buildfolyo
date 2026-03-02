"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

export default function ReceiptTemplate({ data }: { data: any }) {
  // Generate a random order number and date for the receipt header
  const orderNumber = Math.floor(1000 + Math.random() * 9000);
  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US');
  const timeStr = today.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  return (
    // The background is a dim gray table, placing the focus entirely on the white receipt
    <div className="min-h-screen bg-zinc-200 text-black font-mono flex flex-col items-center py-12 md:py-20 px-4 selection:bg-black selection:text-white">
      
      <motion.div 
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md bg-[#F9F9F9] relative shadow-2xl pb-12 will-change-transform"
      >
        {/* Jagged Top Edge (CSS Trick) */}
        <div 
          className="absolute top-[-10px] left-0 w-full h-[10px] bg-repeat-x z-10" 
          style={{
            backgroundImage: "linear-gradient(135deg, transparent 50%, #F9F9F9 50%), linear-gradient(45deg, #F9F9F9 50%, transparent 50%)",
            backgroundSize: "16px 10px",
          }}
        ></div>

        {/* --- RECEIPT HEADER --- */}
        <div className="pt-12 px-8 flex flex-col items-center text-center">
          <h1 className="text-3xl font-black uppercase tracking-widest mb-1">{data?.name || "Developer"}</h1>
          <p className="text-sm uppercase tracking-widest mb-4">{data?.role || "Software Engineer"}</p>
          
          <div className="w-full border-b-2 border-dashed border-gray-400 mb-4"></div>
          
          <div className="w-full flex justify-between text-xs text-gray-600 mb-1">
             <span>STORE #001</span>
             <span>REG #04</span>
          </div>
          <div className="w-full flex justify-between text-xs text-gray-600 mb-4">
             <span>{dateStr}</span>
             <span>{timeStr}</span>
          </div>
          <div className="w-full flex justify-between text-xs text-gray-600 mb-4">
             <span>ORDER #{orderNumber}</span>
             <span>CASHIER: RECRUITER</span>
          </div>

          <div className="w-full border-b-2 border-dashed border-gray-400 mb-6"></div>
        </div>

        {/* --- RECEIPT BODY (The Data) --- */}
        <div className="px-8 space-y-8">
            
            {/* ITEM 1: BIO */}
            <div>
               <h2 className="font-bold text-sm uppercase mb-2">** BIO SUMMARY **</h2>
               <p className="text-xs leading-relaxed text-gray-800">
                 {data?.bio || "Highly motivated developer seeking to build scalable infrastructure and beautiful user interfaces."}
               </p>
            </div>

            {/* ITEM 2: SKILLS (Cart Items) */}
            {data?.skills?.length > 0 && (
              <div>
                <h2 className="font-bold text-sm uppercase mb-2">** TECHNICAL INVENTORY **</h2>
                <div className="flex flex-col gap-1 text-xs">
                  {data.skills.map((skill: string, i: number) => (
                    <div key={i} className="flex justify-between items-end group">
                      <span className="uppercase">{skill}</span>
                      <span className="border-b border-dotted border-gray-300 flex-1 mx-2 relative top-[-4px] group-hover:border-black transition-colors"></span>
                      <span>100%</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ITEM 3: EXPERIENCE (Transactions) */}
            {data?.experience?.length > 0 && (
              <div>
                <h2 className="font-bold text-sm uppercase mb-3">** TRANSACTION HISTORY **</h2>
                <div className="flex flex-col gap-4 text-xs">
                  {data.experience.map((job: any, i: number) => (
                    <div key={i} className="flex flex-col">
                      <div className="flex justify-between font-bold">
                        <span className="uppercase">{job.role}</span>
                        <span>[ {job.duration} ]</span>
                      </div>
                      <div className="text-gray-600 uppercase mb-1">@ {job.company}</div>
                      <div className="text-gray-800 line-clamp-2"> - {job.description}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ITEM 4: PROJECTS (Coupons) */}
            {data?.projects?.length > 0 && (
              <div>
                <div className="w-full border-b-2 border-dashed border-gray-400 mb-6"></div>
                <h2 className="font-bold text-sm uppercase mb-3 text-center">** DEPLOYED ARCHITECTURES **</h2>
                <div className="flex flex-col gap-6 text-xs">
                  {data.projects.map((project: any, i: number) => (
                    <div key={i} className="flex flex-col border border-gray-300 p-3">
                      <div className="font-bold uppercase mb-1">{project.title}</div>
                      <div className="text-gray-700 mb-2">{project.desc}</div>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {project.tech?.map((t: string, j: number) => (
                          <span key={j} className="bg-gray-200 px-1 py-0.5 text-[10px] uppercase">
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-4 border-t border-gray-200 pt-2">
                        {project.link && (
                          <a href={project.link} target="_blank" rel="noreferrer" className="font-bold hover:underline flex items-center gap-1">
                            RUN <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        {project.github && (
                          <a href={project.github} target="_blank" rel="noreferrer" className="font-bold hover:underline flex items-center gap-1">
                            SOURCE <Github className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
        </div>

        {/* --- RECEIPT FOOTER --- */}
        <div className="pt-8 px-8 flex flex-col items-center text-center">
          <div className="w-full border-b-2 border-dashed border-gray-400 mb-6"></div>
          
          <p className="text-xs uppercase mb-1">TOTAL AMOUNT DUE:</p>
          <p className="text-2xl font-black mb-6">HIRE ME</p>
          
          {/* Fake Barcode */}
          <div className="font-sans font-extralight text-5xl tracking-[-0.15em] mb-4 select-none opacity-80">
            |||| || ||| | ||| || ||| | ||
          </div>
          <p className="text-[10px] tracking-[0.3em] mb-6">{orderNumber} 0000 1337 404</p>
          
          <p className="text-xs font-bold mb-1">THANK YOU FOR VISITING!</p>
          <p className="text-[10px] text-gray-500 uppercase">
            Returns accepted within 30 days<br/>if bugs are found in production.
          </p>

          {data?.socials?.resume && (
             <a href={data.socials.resume} target="_blank" rel="noreferrer" className="mt-8 px-6 py-2 border-2 border-black font-bold text-xs uppercase hover:bg-black hover:text-white transition-colors">
               PRINT OFFICIAL PDF
             </a>
          )}
        </div>

        {/* Jagged Bottom Edge */}
        <div 
          className="absolute bottom-[-10px] left-0 w-full h-[10px] bg-repeat-x z-10" 
          style={{
            backgroundImage: "linear-gradient(-45deg, transparent 50%, #F9F9F9 50%), linear-gradient(225deg, #F9F9F9 50%, transparent 50%)",
            backgroundSize: "16px 10px",
          }}
        ></div>
      </motion.div>

    </div>
  );
}
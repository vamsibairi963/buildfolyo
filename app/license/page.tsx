import Navbar from "@/components/Navbar";
import { ShieldCheck } from "lucide-react";
import Footer from "@/components/Footer";

export default function LicensePage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-zinc-300 font-sans pb-32">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-6 pt-32 md:pt-40">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <ShieldCheck className="w-6 h-6 text-indigo-400" />
            <span className="text-sm font-bold text-indigo-400 uppercase tracking-widest">Legal Agreement</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            Commercial Developer License
          </h1>
          <p className="text-zinc-500">Last updated: March 2024</p>
        </div>

        <div className="space-y-8 text-lg leading-relaxed text-zinc-400">
          <section>
            <p>
              By purchasing, downloading, or using the source code (&quot;The Product&quot;) from the Developer Tier, you (&quot;The Licensee&quot;) agree to the following terms and conditions. This is a legally binding agreement between you and BuildFolyo (Bairi Labs).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Scope of License</h2>
            <p>BuildFolyo grants you a perpetual, non-exclusive, non-transferable commercial license to use the downloaded source code. This license is granted to a single user (individual or single company entity).</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 text-emerald-400">2. Permitted Usage (What You CAN Do)</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong className="text-zinc-200">Personal & Commercial Projects:</strong> You may use the Product to create an unlimited number of personal portfolios, commercial websites, or web applications.</li>
              <li><strong className="text-zinc-200">Client Work (Freelance/Agency):</strong> You may use the Product to build websites for your clients and charge them for your development and design services.</li>
              <li><strong className="text-zinc-200">Unlimited Modifications:</strong> You may freely modify, alter, customize, or combine the source code with other software to fit your specific requirements.</li>
              <li><strong className="text-zinc-200">Hosting & Deployment:</strong> You may host the compiled/built version of the website on any public or private server.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 text-red-400">3. Restrictions (What You CANNOT Do)</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong className="text-zinc-200">No Reselling or Redistribution:</strong> You may not resell, lease, license, or redistribute the source code, either modified or unmodified, as a standalone product, template, or theme on marketplaces (e.g., ThemeForest, Gumroad).</li>
              <li><strong className="text-zinc-200">No Open Source Sharing:</strong> You may not upload the raw, uncompiled source code to public repositories (such as public GitHub/GitLab repos) where it can be freely downloaded by others.</li>
              <li><strong className="text-zinc-200">No Competing Products:</strong> You may not use the Product&apos;s source code or design assets to create a platform, SaaS, or website builder that directly competes with BuildFolyo.</li>
              <li><strong className="text-zinc-200">No License Transfer:</strong> If you build a site for a client, you may transfer the compiled website to them, but you cannot transfer this License. If the client wants to own the raw Next.js source code to reuse it, they must purchase their own Developer License from BuildFolyo.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">4. Liability and Warranty</h2>
            <p>
              The Product is provided &quot;AS IS&quot;, without warranty of any kind. In no event shall BuildFolyo or its creators be held liable for any claim, damages, security breaches, or other liabilities arising from, out of, or in connection with the software or the use of the software in your projects.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-zinc-300 font-sans selection:bg-violet-500/30">
      <Navbar />
      
      <main className="max-w-3xl mx-auto px-6 py-32 md:py-40 relative z-10">
        <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-4">
          Terms & Conditions
        </h1>
        <p className="text-zinc-500 mb-12 font-medium">Last Updated: March 2024</p>

        <div className="prose prose-invert prose-violet max-w-none space-y-8 text-zinc-400">
          
          <p className="leading-relaxed text-lg">
            Welcome to BuildFolyo (buildfolyo.in). By using our website and purchasing our services, you agree to comply with and be bound by the following terms and conditions.
          </p>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">1. Service Description</h2>
            <p className="leading-relaxed">
              BuildFolyo is a SaaS platform providing developers with portfolio templates, hosting tools, and source code access to accelerate their online presence.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">2. Intellectual Property and Licensing (Pro Users)</h2>
            <p className="leading-relaxed">
              When you purchase a Pro pass, you are granted a non-exclusive, non-transferable, single-user license to use the provided source code for your <strong>personal portfolio</strong>.
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-2">
              <li><strong>You may:</strong> Modify the code, host it on your own custom domain, and use it to showcase your personal professional work to employers or clients.</li>
              <li><strong>You may NOT:</strong> Resell the templates, distribute the source code publicly (e.g., as a public GitHub repository template), or use our code to build a competing portfolio generation platform.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">3. User Responsibilities</h2>
            <p className="leading-relaxed">
              You are responsible for the content you publish on your BuildFolyo portfolio. You agree not to post illegal, offensive, or copyrighted material belonging to others. We reserve the right to suspend accounts that violate these terms without prior notice.
            </p>
            {/* Added Age Clause here */}
            <p className="leading-relaxed mt-4">
              <strong>Age Restriction:</strong> You must be at least 18 years of age (or the age of legal majority in your jurisdiction) to purchase a Pro pass on our platform.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">4. Disclaimer of Warranties</h2>
            <p className="leading-relaxed">
              The platform and source code are provided "as is" without warranty of any kind. While we strive for high uptime and reliability, we are not liable for any temporary downtime, data loss, or hosting interruptions.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">5. Governing Law</h2>
            <p className="leading-relaxed">
              These terms are governed by the laws of India. Any disputes arising from the use of this platform shall be subject to the exclusive jurisdiction of the courts in <strong> Kakinada, Andhra Pradesh, India </strong>.
            </p>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
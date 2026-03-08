import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-zinc-300 font-sans selection:bg-violet-500/30">
      <Navbar />
      
      <main className="max-w-3xl mx-auto px-6 py-32 md:py-40 relative z-10">
        <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-4">
          Privacy Policy
        </h1>
        <p className="text-zinc-500 mb-12 font-medium">Last Updated: March 2024</p>

        <div className="prose prose-invert prose-violet max-w-none space-y-8 text-zinc-400">
          
          <p className="leading-relaxed text-lg">
            At BuildFolyo , we are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you use buildfolyo.in.
          </p>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">1. Information We Collect</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Account Data:</strong> When you sign up, we collect your name, email address, and authentication details securely via our authentication provider.</li>
              <li><strong>Portfolio Data:</strong> We store the professional information you voluntarily provide to build your portfolio (e.g., work experience, education, social links, bio).</li>
              <li><strong>Payment Information:</strong> We do not store or process your credit card details. All payments are securely processed by highly encrypted, RBI-compliant third-party gateways (Razorpay / Cashfree).</li>
              {/* Added Cookie Clause here */}
              <li><strong>Cookies:</strong> We use essential cookies to keep you logged in and functional cookies to remember your interface preferences. We do not use invasive advertising trackers.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">2. How We Use Your Data</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>To generate, host, and display your public developer portfolio.</li>
              <li>To provide customer support and troubleshoot platform issues.</li>
              <li>To authenticate your access to Pro source code and premium templates.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">3. Third-Party Services</h2>
            <p className="leading-relaxed">
              Your public portfolio data is hosted on our secure databases. We do not sell your personal data to third parties. We may use third-party analytics tools to understand platform usage, which process data anonymously.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">4. Contact & Data Deletion</h2>
            {/* Added 30-day deletion timeline here */}
            <p className="leading-relaxed">
              For privacy-related inquiries, or to request the complete deletion of your account and portfolio data, please contact us at <a href="mailto:support@buildfolyo.in" className="text-violet-400 hover:text-violet-300">support@buildfolyo.in</a>. Upon receiving a verified request, we will delete your account and all associated data within 30 days.
            </p>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
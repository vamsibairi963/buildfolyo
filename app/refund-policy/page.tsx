import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-zinc-300 font-sans selection:bg-violet-500/30">
      <Navbar />
      
      <main className="max-w-3xl mx-auto px-6 py-32 md:py-40 relative z-10">
        <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-4">
          Refund & Cancellation Policy
        </h1>
        <p className="text-zinc-500 mb-12 font-medium">Last Updated: March 2024</p>

        <div className="prose prose-invert prose-violet max-w-none space-y-8 text-zinc-400">
          
          <section>
            <h2 className="text-xl font-bold text-white mb-3">1. Digital Goods and Instant Access</h2>
            <p className="leading-relaxed">
              BuildFolyo provides immediate digital access to premium portfolio templates, developer source code, and SaaS features. Due to the nature of digital goods and source code downloads, all purchases made on buildfolyo.in are final and non-refundable.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">2. Cancellations</h2>
            <p className="leading-relaxed">
              Since our Pro plan is a one-time payment for a specific duration (e.g., 6 months of access), there are no recurring subscription charges to cancel. Your access will automatically expire at the end of your term without auto-renewing.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">3. Exceptions</h2>
            <p className="leading-relaxed">
              Refunds will only be considered under the following rare circumstances:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-2">
              <li>Duplicate accidental transactions (e.g., you were charged twice for the same order due to a technical glitch).</li>
              <li>Failure of the system to grant you access to your Pro features after a successful payment, which our support team is unable to resolve within 48 hours.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">4. Contact Us</h2>
            <p className="leading-relaxed">
              If you experience a billing issue or technical error, please contact us immediately at <a href="mailto:support@buildfolyo.in" className="text-violet-400 hover:text-violet-300">support@buildfolyo.in</a> and we will resolve it manually.
            </p>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-zinc-300 font-sans selection:bg-violet-500/30">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-6 py-32 md:py-40 relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-4">
            Get in touch
          </h1>
          <p className="text-lg text-zinc-400 max-w-xl mx-auto">
            Need help with your portfolio or have a question about our Pro pass? We are here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Email Card */}
          <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-8 flex flex-col items-center text-center hover:border-violet-500/30 transition-colors">
            <div className="w-12 h-12 bg-violet-500/10 rounded-full flex items-center justify-center text-violet-400 mb-6">
              <Mail size={24} />
            </div>
            <h3 className="text-white font-bold mb-2">Email Support</h3>
            <p className="text-sm text-zinc-400 mb-4">Usually replies within 24 hours.</p>
            <a href="mailto:support@buildfolyo.in" className="text-violet-400 font-medium hover:text-violet-300">support@buildfolyo.in</a>
          </div>

          {/* Address Card */}
          <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-8 flex flex-col items-center text-center hover:border-violet-500/30 transition-colors">
            <div className="w-12 h-12 bg-violet-500/10 rounded-full flex items-center justify-center text-violet-400 mb-6">
              <MapPin size={24} />
            </div>
            <h3 className="text-white font-bold mb-2">Office Address</h3>
            <p className="text-sm text-zinc-400 mb-4">Registered Business Location</p>
            <p className="text-sm font-medium text-zinc-300">
              123 Builder Street, Tech Park<br />
              Hyderabad, Telangana 500081<br />
              India
            </p>
          </div>

          {/* Phone Card */}
          <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-8 flex flex-col items-center text-center hover:border-violet-500/30 transition-colors">
            <div className="w-12 h-12 bg-violet-500/10 rounded-full flex items-center justify-center text-violet-400 mb-6">
              <Phone size={24} />
            </div>
            <h3 className="text-white font-bold mb-2">Phone</h3>
            <p className="text-sm text-zinc-400 mb-4">Mon-Fri from 10am to 6pm.</p>
            <p className="text-zinc-300 font-medium">+91 98765 43210</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
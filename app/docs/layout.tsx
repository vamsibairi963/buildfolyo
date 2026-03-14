import fs from "fs";
import path from "path";
import DocsSidebar from "@/components/DocsSidebar";
import Navbar from "@/components/Navbar";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Read docs.json statically on the server
  const docsConfigPath = path.join(process.cwd(), "docs", "docs.json");
  const docsConfigRaw = fs.readFileSync(docsConfigPath, "utf-8");
  const docsConfig = JSON.parse(docsConfigRaw);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0A0A0A] selection:bg-violet-500/30">
      <Navbar />
      
      {/* Spacer for Navbar */}
      <div className="h-20 md:h-24"></div>

      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 flex items-start">
        {/* Left Sidebar */}
        <DocsSidebar config={docsConfig} />

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 py-10 pb-32">
          <div className="prose prose-violet dark:prose-invert max-w-none">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

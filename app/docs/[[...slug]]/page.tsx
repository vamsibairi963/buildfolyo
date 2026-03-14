import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { MDXComponents } from "@/components/mdx-components";

interface DocsPageProps {
  params: Promise<{ slug?: string[] }>;
}

export default async function DocsPage({ params }: DocsPageProps) {
  const { slug = [] } = await params;
  
  // Handle root /docs navigation
  let defaultSlug = [...slug];
  if (defaultSlug.length === 0) {
    defaultSlug = ["introduction"]; // Default to introduction, adjust as needed based on docs.json
  }

  const slugPath = defaultSlug.join("/");
  const docsDir = path.join(process.cwd(), "docs");
  
  // Potential file extensions to check
  const extensions = [".mdx", ".md", "/index.mdx", "/index.md"];
  let filePath = null;
  
  for (const ext of extensions) {
    const testPath = path.join(docsDir, `${slugPath}${ext}`);
    if (fs.existsSync(testPath)) {
      filePath = testPath;
      break;
    }
  }

  if (!filePath) {
    return notFound();
  }

  const rawFileText = fs.readFileSync(filePath, "utf-8");
  const { content, data: frontmatter } = matter(rawFileText);

  return (
    <article className="pb-16 animate-in fade-in duration-500">
      {frontmatter.title && (
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4">
          {frontmatter.title}
        </h1>
      )}
      {frontmatter.description && (
        <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-12">
          {frontmatter.description}
        </p>
      )}
      
      {/* 
        Tailwind Prose is not strictly needed here if we mapped everything manually in MDXComponents,
        but it can serve as a nice fallback for unmapped elements.
      */}
      <div className="prose prose-violet dark:prose-invert max-w-none prose-headings:font-bold prose-a:text-violet-600 prose-p:leading-relaxed">
        <MDXRemote source={content} components={MDXComponents} />
      </div>
    </article>
  );
}

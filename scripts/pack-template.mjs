#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { zipSync } from "fflate";

const ROOT_DIR = fileURLToPath(new URL("../", import.meta.url));
const CONFIG_FILE = path.join(ROOT_DIR, "lib/config/templates.ts");
const REGISTRY_FILE = path.join(ROOT_DIR, "app/preview/[templateId]/page.tsx");
const SOURCE_EXTENSIONS = [".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".json"];
const CODE_EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"]);
const DEFAULT_OUTPUT_DIR = path.resolve(ROOT_DIR, "..", "folyo-template-batch-1");

const BLOCKED_SOURCE_PATTERNS = [
  { label: "Clerk", pattern: /@clerk\/nextjs(?:\/server)?/ },
  { label: "Server actions", pattern: /@\/lib\/actions\// },
  { label: "Database connection", pattern: /@\/lib\/db/ },
  { label: "MongoDB", pattern: /\bmongodb\b/ },
  { label: "Mongoose", pattern: /\bmongoose\b/ },
  { label: "PostHog provider", pattern: /@\/components\/PostHogProvider/ },
  { label: "PostHog", pattern: /\bposthog-js\b/ },
  { label: "Cashfree", pattern: /\bcashfree\b/i },
];

const DUMMY_PORTFOLIO_DATA = {
  name: "John Doe",
  role: "Full Stack Developer",
  location: "Remote",
  bio: "I build reliable products with clean systems, thoughtful design, and a strong focus on performance.",
  email: "john.doe@example.com",
  website: "https://example.com",
  resumeUrl: "https://example.com/resume/john-doe.pdf",
  socials: {
    github: "https://github.com/johndoe",
    linkedin: "https://linkedin.com/in/johndoe",
    twitter: "https://twitter.com/johndoe",
    leetcode: "https://leetcode.com/johndoe/",
    resume: "https://example.com/resume/john-doe.pdf",
  },
  experience: [
    {
      company: "Nova Labs",
      role: "Senior Full Stack Developer",
      duration: "2023 - Present",
      year: "2023 - Present",
      location: "Remote",
      desc: "Leading product delivery across Next.js, Node.js, cloud infrastructure, and internal tooling.",
      description:
        "Leading product delivery across Next.js, Node.js, cloud infrastructure, and internal tooling.",
    },
    {
      company: "Pixel Forge",
      role: "Frontend Engineer",
      duration: "2021 - 2023",
      year: "2021 - 2023",
      location: "Bengaluru, India",
      desc: "Built high-converting interfaces, reusable component systems, and performance-first landing pages.",
      description:
        "Built high-converting interfaces, reusable component systems, and performance-first landing pages.",
    },
  ],
  education: [
    {
      institution: "National Institute of Technology",
      school: "National Institute of Technology",
      degree: "B.Tech in Computer Science",
      duration: "2017 - 2021",
      year: "2017 - 2021",
      grade: "CGPA 8.9/10",
      location: "India",
    },
  ],
  skills: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "PostgreSQL",
    "Docker",
    "AWS",
  ],
  projects: [
    {
      title: "Realtime Ops Dashboard",
      desc: "A live observability dashboard for monitoring infrastructure, incidents, and team response workflows.",
      description:
        "A live observability dashboard for monitoring infrastructure, incidents, and team response workflows.",
      tech: ["Next.js", "TypeScript", "WebSockets"],
      stack: ["Next.js", "TypeScript", "WebSockets"],
      link: "https://example.com/realtime-ops-dashboard",
      github: "https://github.com/johndoe/realtime-ops-dashboard",
    },
    {
      title: "AI Support Copilot",
      desc: "An internal support assistant that reduced response times with retrieval-powered automation.",
      description:
        "An internal support assistant that reduced response times with retrieval-powered automation.",
      tech: ["Node.js", "OpenAI", "PostgreSQL"],
      stack: ["Node.js", "OpenAI", "PostgreSQL"],
      link: "https://example.com/ai-support-copilot",
      github: "https://github.com/johndoe/ai-support-copilot",
    },
    {
      title: "Commerce Analytics Suite",
      desc: "A merchant analytics product with cohort tracking, custom reports, and clean executive dashboards.",
      description:
        "A merchant analytics product with cohort tracking, custom reports, and clean executive dashboards.",
      tech: ["React", "Next.js", "Tailwind CSS"],
      stack: ["React", "Next.js", "Tailwind CSS"],
      link: "https://example.com/commerce-analytics-suite",
      github: "https://github.com/johndoe/commerce-analytics-suite",
    },
  ],
};

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const catalog = discoverCatalog();
  const orderedTemplateIds = [...catalog.keys()];
  const templateRegistry = discoverTemplateRegistry();
  const archivesOnly = process.argv.includes("--archives-only");
  const selectedTemplateIds = archivesOnly
    ? orderedTemplateIds
    : orderedTemplateIds.slice(options.offset, options.offset + options.count);

  if (selectedTemplateIds.length === 0) {
    throw new Error("No templates matched the requested batch size.");
  }

  ensureDir(options.outputDir);

  const exportPlan = buildExportPlan(selectedTemplateIds, templateRegistry);
  const results = [];

  for (const templateRecord of exportPlan) {
    try {
      if (archivesOnly) {
        templateRecord.outputBaseName = path.basename(catalog.get(templateRecord.templateId), ".zip");
      }
      exportTemplateProject(templateRecord, options);
      if (archivesOnly) fs.rmSync(templateRecord.projectDir, { recursive: true });
      results.push({
        templateId: templateRecord.templateId,
        componentFile: path.basename(templateRecord.sourceComponentPath),
        projectDir: templateRecord.projectDir,
        zipPath: templateRecord.zipPath,
        status: "success",
      });
      console.log(`Created ${path.basename(templateRecord.zipPath)}`);
    } catch (error) {
      results.push({
        templateId: templateRecord.templateId,
        componentFile: path.basename(templateRecord.sourceComponentPath),
        projectDir: templateRecord.projectDir,
        zipPath: templateRecord.zipPath,
        status: "failed",
        error: error instanceof Error ? error.message : String(error),
      });
      console.error(`Failed ${templateRecord.templateId}: ${error instanceof Error ? error.message : error}`);
    }
  }

  const summaryPath = path.join(options.outputDir, "export-summary.json");
  writeTextFile(
    summaryPath,
    `${JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        outputDir: options.outputDir,
        requestedCount: selectedTemplateIds.length,
        offset: options.offset,
        exportedCount: results.filter((result) => result.status === "success").length,
        results,
      },
      null,
      2
    )}\n`
  );

  const failedCount = results.filter((result) => result.status === "failed").length;
  if (failedCount > 0) {
    throw new Error(`Batch export finished with ${failedCount} failure(s). Check ${summaryPath}`);
  }

  console.log(`Finished batch export. Summary written to ${summaryPath}`);
}

function parseArgs(args) {
  let count = 10;
  let offset = 0;
  let outputDir = DEFAULT_OUTPUT_DIR;
  let force = false;

  for (let index = 0; index < args.length; index += 1) {
    const argument = args[index];

    if (argument === "--count") {
      const nextValue = args[index + 1];
      if (!nextValue) {
        throw new Error("Missing value for --count");
      }
      count = Number(nextValue);
      index += 1;
      continue;
    }

    if (argument === "--offset") {
      const nextValue = args[index + 1];
      if (!nextValue) {
        throw new Error("Missing value for --offset");
      }
      offset = Number(nextValue);
      index += 1;
      continue;
    }

    if (argument === "--output-dir") {
      const nextValue = args[index + 1];
      if (!nextValue) {
        throw new Error("Missing value for --output-dir");
      }
      outputDir = path.resolve(ROOT_DIR, nextValue);
      index += 1;
      continue;
    }

    if (argument === "--force") {
      force = true;
      continue;
    }
  }

  if (!Number.isInteger(count) || count <= 0) {
    throw new Error("--count must be a positive integer.");
  }

  if (!Number.isInteger(offset) || offset < 0) {
    throw new Error("--offset must be a non-negative integer.");
  }

  return { count, offset, outputDir, force };
}

function discoverCatalog() {
  const source = fs.readFileSync(CONFIG_FILE, "utf8");
  const ids = Array.from(source.matchAll(/^\s*id:\s*"([^"]+)"/gm), match => match[1]);
  const files = Array.from(source.matchAll(/^\s*sourceCodeFile:\s*"([\w-]+\.zip)"/gm), match => match[1]);
  if (ids.length !== files.length || new Set(ids).size !== ids.length ||
      new Set(files).size !== files.length) {
    throw new Error("Each template needs a unique ID and ZIP filename.");
  }
  return new Map(ids.map((id, index) => [id, files[index]]));
}

function discoverTemplateRegistry() {
  const fileContent = fs.readFileSync(REGISTRY_FILE, "utf8");
  const registry = new Map();
  const importPattern =
    /"([^"]+)":\s*dynamic\(\(\)\s*=>\s*import\("(@\/components\/templates\/[^"]+)"\)/g;

  let match = importPattern.exec(fileContent);
  while (match) {
    registry.set(match[1], match[2]);
    match = importPattern.exec(fileContent);
  }

  return registry;
}

function buildExportPlan(selectedTemplateIds, templateRegistry) {
  const usedOutputNames = new Set();

  return selectedTemplateIds.map((templateId) => {
    const componentImportPath = templateRegistry.get(templateId);

    if (!componentImportPath) {
      throw new Error(`No component mapping found for template id "${templateId}".`);
    }

    const sourceComponentPath = resolveAliasImportPath(componentImportPath);
    const componentFileName = path.basename(sourceComponentPath, path.extname(sourceComponentPath));
    const outputBaseName = reserveOutputBaseName(componentFileName, templateId, usedOutputNames);

    return {
      templateId,
      componentImportPath,
      sourceComponentPath,
      outputBaseName,
      projectDir: path.join(DEFAULT_OUTPUT_DIR, outputBaseName),
      zipPath: path.join(DEFAULT_OUTPUT_DIR, `${outputBaseName}.zip`),
    };
  });
}

function reserveOutputBaseName(componentFileName, templateId, usedOutputNames) {
  const normalizedBaseName = sanitizeFileName(componentFileName);

  if (!usedOutputNames.has(normalizedBaseName)) {
    usedOutputNames.add(normalizedBaseName);
    return normalizedBaseName;
  }

  const dedupedName = `${normalizedBaseName}-${sanitizeFileName(templateId)}`;
  usedOutputNames.add(dedupedName);
  return dedupedName;
}

function sanitizeFileName(value) {
  return value.replace(/[^a-zA-Z0-9-_]/g, "-");
}

function exportTemplateProject(templateRecord, options) {
  const projectDir = path.join(options.outputDir, templateRecord.outputBaseName);
  const zipPath = path.join(options.outputDir, `${templateRecord.outputBaseName}.zip`);

  templateRecord.projectDir = projectDir;
  templateRecord.zipPath = zipPath;

  if (options.force) {
    fs.rmSync(projectDir, { recursive: true, force: true });
  }

  if (fs.existsSync(projectDir) || (!options.force && fs.existsSync(zipPath))) {
    throw new Error(
      `Output already exists for ${templateRecord.templateId}. Re-run with --force to replace it.`
    );
  }

  buildStandaloneProject(projectDir, templateRecord);
  assertNoBlockedImports(projectDir);
  createZipArchive(projectDir, zipPath);
}

function buildStandaloneProject(projectDir, templateRecord) {
  ensureDir(projectDir);
  ensureDir(path.join(projectDir, "app"));
  ensureDir(path.join(projectDir, "data"));

  writeTextFile(path.join(projectDir, "app", "layout.tsx"), buildLayoutFile(templateRecord));
  writeTextFile(path.join(projectDir, "app", "page.tsx"), buildPageFile(templateRecord));
  writeTextFile(path.join(projectDir, "app", "globals.css"), buildGlobalsCss());
  writeTextFile(
    path.join(projectDir, "data", "portfolio.json"),
    `${JSON.stringify(DUMMY_PORTFOLIO_DATA, null, 2)}\n`
  );
  writeTextFile(
    path.join(projectDir, "package.json"),
    `${JSON.stringify(buildPackageJson(templateRecord), null, 2)}\n`
  );
  writeTextFile(
    path.join(projectDir, "tsconfig.json"),
    `${JSON.stringify(buildTsConfig(), null, 2)}\n`
  );
  writeTextFile(path.join(projectDir, "next-env.d.ts"), buildNextEnvFile());
  writeTextFile(path.join(projectDir, "next.config.ts"), buildNextConfigFile());
  writeTextFile(path.join(projectDir, "tailwind.config.ts"), buildTailwindConfigFile());
  writeTextFile(path.join(projectDir, "postcss.config.mjs"), buildPostCssConfigFile());
  writeTextFile(path.join(projectDir, ".gitignore"), buildGitIgnoreFile());
  writeTextFile(path.join(projectDir, "README.md"), buildReadmeFile(templateRecord));

  const filesToCopy = collectLocalDependencies(templateRecord.sourceComponentPath);
  filesToCopy.forEach((absoluteFilePath) => {
    const relativeFilePath = path.relative(ROOT_DIR, absoluteFilePath);
    const destinationPath = path.join(projectDir, relativeFilePath);

    ensureDir(path.dirname(destinationPath));
    fs.copyFileSync(absoluteFilePath, destinationPath);
  });

  sanitizeProjectSource(projectDir);
}

function collectLocalDependencies(entryFilePath) {
  const seen = new Set();
  const queue = [entryFilePath];

  while (queue.length > 0) {
    const currentFilePath = queue.pop();

    if (!currentFilePath || seen.has(currentFilePath)) {
      continue;
    }

    seen.add(currentFilePath);

    if (!isCodeFile(currentFilePath)) {
      continue;
    }

    const fileContent = fs.readFileSync(currentFilePath, "utf8");
    const importSpecifiers = extractImportSpecifiers(fileContent);

    importSpecifiers.forEach((specifier) => {
      const resolvedFilePath = resolveImportPath(currentFilePath, specifier);

      if (resolvedFilePath && !seen.has(resolvedFilePath)) {
        queue.push(resolvedFilePath);
      }
    });
  }

  return Array.from(seen);
}

function extractImportSpecifiers(fileContent) {
  const importSpecifiers = new Set();
  const patterns = [
    /from\s+["']([^"']+)["']/g,
    /import\(\s*["']([^"']+)["']\s*\)/g,
    /import\s+["']([^"']+)["'];/g,
  ];

  patterns.forEach((pattern) => {
    let match = pattern.exec(fileContent);

    while (match) {
      importSpecifiers.add(match[1]);
      match = pattern.exec(fileContent);
    }
  });

  return Array.from(importSpecifiers);
}

function resolveImportPath(fromFilePath, importSpecifier) {
  let basePath = null;

  if (importSpecifier.startsWith("@/")) {
    basePath = path.join(ROOT_DIR, importSpecifier.slice(2));
  } else if (importSpecifier.startsWith(".")) {
    basePath = path.resolve(path.dirname(fromFilePath), importSpecifier);
  }

  if (!basePath) {
    return null;
  }

  const candidatePaths = [
    basePath,
    ...SOURCE_EXTENSIONS.map((extension) => `${basePath}${extension}`),
    ...SOURCE_EXTENSIONS.map((extension) => path.join(basePath, `index${extension}`)),
  ];

  for (const candidatePath of candidatePaths) {
    if (fs.existsSync(candidatePath) && fs.statSync(candidatePath).isFile()) {
      return candidatePath;
    }
  }

  return null;
}

function resolveAliasImportPath(aliasImportPath) {
  const resolvedPath = resolveImportPath(CONFIG_FILE, aliasImportPath);

  if (!resolvedPath) {
    throw new Error(`Unable to resolve source component ${aliasImportPath}`);
  }

  return resolvedPath;
}

function sanitizeProjectSource(projectDir) {
  const filePaths = walkFiles(projectDir).filter(isCodeFile);

  filePaths.forEach((filePath) => {
    const originalContent = fs.readFileSync(filePath, "utf8");
    let nextContent = originalContent;

    nextContent = nextContent.replace(/import[\s\S]*?;\n?/g, (importStatement) => {
      if (
        importStatement.includes("@clerk/nextjs") ||
        importStatement.includes("@/lib/actions/") ||
        importStatement.includes("@/lib/db") ||
        importStatement.includes("@/components/PostHogProvider")
      ) {
        return "";
      }

      return importStatement;
    });

    nextContent = nextContent.replace(/<ClerkProvider>/g, "");
    nextContent = nextContent.replace(/<\/ClerkProvider>/g, "");
    nextContent = nextContent.replace(/<CSPostHogProvider>/g, "");
    nextContent = nextContent.replace(/<\/CSPostHogProvider>/g, "");
    nextContent = nextContent.replace(
      /const\s+\{\s*isLoaded\s*,\s*isSignedIn\s*\}\s*=\s*useUser\(\);\s*/g,
      "const isLoaded = true;\n  const isSignedIn = true;\n"
    );
    nextContent = nextContent.replace(
      /const\s+\{\s*isSignedIn\s*,\s*isLoaded\s*\}\s*=\s*useUser\(\);\s*/g,
      "const isSignedIn = true;\n  const isLoaded = true;\n"
    );
    nextContent = nextContent.replace(/\n{3,}/g, "\n\n");

    if (nextContent !== originalContent) {
      fs.writeFileSync(filePath, nextContent);
    }
  });
}

function assertNoBlockedImports(projectDir) {
  const filePaths = walkFiles(projectDir).filter(isCodeFile);
  const violations = [];

  filePaths.forEach((filePath) => {
    const fileContent = fs.readFileSync(filePath, "utf8");
    const relativeFilePath = path.relative(projectDir, filePath);

    BLOCKED_SOURCE_PATTERNS.forEach(({ label, pattern }) => {
      if (pattern.test(fileContent)) {
        violations.push(`${relativeFilePath}: still references ${label}`);
      }
    });
  });

  if (violations.length > 0) {
    throw new Error(`Standalone project still contains blocked imports:\n- ${violations.join("\n- ")}`);
  }
}

function createZipArchive(projectDir, zipPath) {
  const entries = {};
  for (const file of walkFiles(projectDir)) {
    const relative = path.relative(path.dirname(projectDir), file).split(path.sep).join("/");
    entries[relative] = fs.readFileSync(file);
  }
  // Keep the last complete ZIP available while a rebuild is running.
  const temporary = `${zipPath}.${process.pid}.tmp`;
  try {
    fs.writeFileSync(temporary, zipSync(entries));
    fs.renameSync(temporary, zipPath);
  } finally {
    fs.rmSync(temporary, { force: true });
  }
}

function walkFiles(directoryPath) {
  const entries = fs.readdirSync(directoryPath, { withFileTypes: true });
  const filePaths = [];

  entries.forEach((entry) => {
    const fullPath = path.join(directoryPath, entry.name);

    if (entry.isDirectory()) {
      filePaths.push(...walkFiles(fullPath));
      return;
    }

    filePaths.push(fullPath);
  });

  return filePaths;
}

function buildLayoutFile(templateRecord) {
  return `import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "${templateRecord.outputBaseName}",
  description: "Standalone export for ${templateRecord.templateId}",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased">{children}</body>
    </html>
  );
}
`;
}

function buildPageFile(templateRecord) {
  return `import portfolioData from "@/data/portfolio.json";
import TemplatePage from "${templateRecord.componentImportPath}";

export default function Page() {
  return <TemplatePage data={portfolioData} />;
}
`;
}

function buildGlobalsCss() {
  return `@import "tailwindcss";

html,
body {
  min-height: 100%;
  background-color: #000;
}

html {
  scroll-behavior: smooth;
}

body {
  overflow-x: hidden;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}
`;
}

function buildPackageJson(templateRecord) {
  return {
    name: templateRecord.outputBaseName.toLowerCase(),
    version: "1.0.0",
    private: true,
    scripts: {
      dev: "next dev",
      build: "next build",
      start: "next start",
    },
    dependencies: {
      clsx: "^2.1.1",
      "framer-motion": "^12.34.3",
      "lucide-react": "^0.574.0",
      next: "16.1.6",
      react: "^19.2.3",
      "react-dom": "19.2.3",
      "tailwind-merge": "^3.5.0",
    },
    devDependencies: {
      "@tailwindcss/postcss": "^4",
      "@types/node": "^20",
      "@types/react": "^19",
      "@types/react-dom": "^19",
      tailwindcss: "^4",
      typescript: "^5",
    },
  };
}

function buildTsConfig() {
  return {
    compilerOptions: {
      target: "ES2017",
      lib: ["dom", "dom.iterable", "esnext"],
      allowJs: true,
      skipLibCheck: true,
      strict: true,
      noEmit: true,
      esModuleInterop: true,
      module: "esnext",
      moduleResolution: "bundler",
      resolveJsonModule: true,
      isolatedModules: true,
      jsx: "preserve",
      incremental: true,
      plugins: [{ name: "next" }],
      paths: {
        "@/*": ["./*"],
      },
    },
    include: ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
    exclude: ["node_modules"],
  };
}

function buildNextEnvFile() {
  return `/// <reference types="next" />
/// <reference types="next/image-types/global" />

// This file is auto-generated by Next.js.
`;
}

function buildNextConfigFile() {
  return `import type { NextConfig } from "next";

const nextConfig: NextConfig = {};

export default nextConfig;
`;
}

function buildTailwindConfigFile() {
  return `const config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
`;
}

function buildPostCssConfigFile() {
  return `const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
`;
}

function buildGitIgnoreFile() {
  return `.next
node_modules
npm-debug.log*
`;
}

function buildReadmeFile(templateRecord) {
  return `# ${templateRecord.outputBaseName}

This folder contains a standalone Next.js export for the \`${templateRecord.templateId}\` template.

## Run locally

\`\`\`bash
npm install
npm run dev
\`\`\`

## Customize

Edit \`data/portfolio.json\` to replace the placeholder portfolio content.
`;
}

function ensureDir(directoryPath) {
  fs.mkdirSync(directoryPath, { recursive: true });
}

function writeTextFile(filePath, fileContent) {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, fileContent);
}

function isCodeFile(filePath) {
  return CODE_EXTENSIONS.has(path.extname(filePath));
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});

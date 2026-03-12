// app/templates/page.tsx
// 👇 Notice: NO "use client" here! This is a Server Component.

import TemplatesGallery from "@/components/TemplatesGallery";

export default async function TemplatesPage() {
  // This tiny delay FORCES Next.js to trigger your loading.tsx file!
  await new Promise((resolve) => setTimeout(resolve, 800));

  return <TemplatesGallery />;
}
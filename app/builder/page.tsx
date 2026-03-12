import BuilderStudio from "@/components/BuilderStudio";

export default async function BuilderPage() {
  // This tiny delay forces Next.js to show your loading.tsx screen 
  // while it fetches the massive studio component in the background.
  await new Promise((resolve) => setTimeout(resolve, 800));

  return <BuilderStudio />;
}
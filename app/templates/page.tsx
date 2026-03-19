// app/templates/page.tsx
// Notice: NO "use client" here! This is a Server Component.

import TemplatesGallery from "@/components/TemplatesGallery";
import { getUserAccount } from "@/lib/actions/user.actions";

export const dynamic = "force-dynamic";
export default async function TemplatesPage() {
  // Fetch the user securely on the server
  const dbUser = await getUserAccount();

  // This tiny delay FORCES Next.js to trigger your loading.tsx file!
  await new Promise((resolve) => setTimeout(resolve, 800));

  const userPlan = dbUser?.plan || "FREE";
  const purchasedTemplates: string[] = dbUser?.purchasedTemplates || [];

  return (
    <TemplatesGallery
      initialUserPlan={userPlan}
      purchasedTemplates={purchasedTemplates}
    />
  );
}
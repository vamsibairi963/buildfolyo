// app/templates/page.tsx
// Notice: NO "use client" here! This is a Server Component.

import TemplatesGallery from "@/components/TemplatesGallery";
import { getUserAccount } from "@/lib/actions/user.actions"; // Import your DB action


export const dynamic = "force-dynamic";
export default async function TemplatesPage() {
  // 1. Fetch the user from your database securely on the server
  const dbUser = await getUserAccount();
  
  // 2. Extract the plan, defaulting to "FREE" if they aren't logged in or have no plan
  const userPlan = dbUser?.plan || "FREE";

  // This tiny delay FORCES Next.js to trigger your loading.tsx file!
  await new Promise((resolve) => setTimeout(resolve, 800));

  // 3. Pass the plan down to your interactive Client Component
  return <TemplatesGallery initialUserPlan={userPlan} />;
}
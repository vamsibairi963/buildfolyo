// app/templates/page.tsx
// Notice: NO "use client" here! This is a Server Component.

import TemplatesGallery from "@/components/TemplatesGallery";
import { getUserAccount } from "@/lib/actions/user.actions";

export const dynamic = "force-dynamic";
export default async function TemplatesPage({ searchParams }: {
  searchParams: Promise<{ tpl_order_id?: string; templateId?: string }>;
}) {
  const [dbUser, params] = await Promise.all([getUserAccount(), searchParams]);
  const userPlan = dbUser?.plan || "FREE";
  const purchasedTemplates: string[] = dbUser?.purchasedTemplates || [];

  return (
    <TemplatesGallery
      orderId={typeof params.tpl_order_id === "string" ? params.tpl_order_id : ""}
      templateId={params.templateId}
      initialUserPlan={userPlan}
      purchasedTemplates={purchasedTemplates}
    />
  );
}
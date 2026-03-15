import { redirect } from "next/navigation";
import BuilderStudio from "@/components/BuilderStudio";
import { getUserAccount, updateUserTheme } from "@/lib/actions/user.actions";
import { PORTFOLIO_TEMPLATES } from "@/lib/config/templates";

export default async function BuilderPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  // ╔══════════════════════════════════════════════════════════════════╗
  // ║  SERVER-SIDE PAYWALL VAULT — runs before any UI is rendered.    ║
  // ║  This blocks malicious users who type ?template=saas in the URL.║
  // ╚══════════════════════════════════════════════════════════════════╝
  const params = await searchParams;
  const requestedTemplateId = params?.template as string | undefined;

  if (requestedTemplateId) {
    const requestedTemplate = PORTFOLIO_TEMPLATES.find(
      (t) => t.id === requestedTemplateId
    );

    if (requestedTemplate?.isPremium) {
      const user = await getUserAccount();
      const userPlan = user?.plan || "FREE";
      const isPro = userPlan === "PRO" || userPlan === "DEVELOPER";

      if (!isPro) {
        // Hard redirect — no UI rendered at all for free users on premium routes
        redirect("/pricing?error=unauthorized");
      }
    }

    // Since they passed the paywall, apply the template securely!
    await updateUserTheme(requestedTemplateId);

    // Hard redirect back to the builder to erase the query string,
    // so it doesn't accidentally override the DB again upon refresh.
    redirect("/builder");
  }

  // This tiny delay forces Next.js to show your loading.tsx screen
  // while it fetches the massive studio component in the background.
  await new Promise((resolve) => setTimeout(resolve, 800));

  return <BuilderStudio />;
}
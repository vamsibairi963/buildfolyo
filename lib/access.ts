import type { TemplateConfig } from "./config/templates";

type Account = {
  plan?: string;
  subscriptionDetails?: { expiresAt?: Date | string };
  purchasedTemplates?: string[];
};

export function activePlan(user?: Account | null) {
  const expiry = user?.subscriptionDetails?.expiresAt;
  if (!expiry || !(new Date(expiry).getTime() > Date.now())) return "FREE";
  return user.plan === "DEVELOPER" || user.plan === "PRO" ? user.plan : "FREE";
}

export function canDownload(template: TemplateConfig, user?: Account | null) {
  return template.isPremium === false || activePlan(user) === "DEVELOPER" ||
    !!user?.purchasedTemplates?.includes(template.id);
}

import { Cashfree, CFEnvironment, type OrderEntity } from "cashfree-pg";
import { connectToDatabase } from "@/lib/db";
import User from "@/lib/models/User";
import { PORTFOLIO_TEMPLATES } from "@/lib/config/templates";
import { activePlan } from "@/lib/access";
import { cashfreeMode } from "./mode";

const plans = {
  pro: { amount: 39, plan: "PRO" },
  developer: { amount: 399, plan: "DEVELOPER" },
} as const;

export const TEMPLATE_UNIT_PRICE = 19;
export const cashfree = new Cashfree(
  cashfreeMode === "sandbox" ? CFEnvironment.SANDBOX : CFEnvironment.PRODUCTION,
  process.env.CASHFREE_APP_ID!,
  process.env.CASHFREE_SECRET_KEY!
);

export function getCashfreePlanConfig(plan: unknown) {
  const key = typeof plan === "string" ? plan.toLowerCase() : "";
  return key === "pro" || key === "developer" ? plans[key] : null;
}

// Both callbacks and browser verification use the order fetched from Cashfree.
export async function syncCashfreePayment(order: OrderEntity, paidAt = new Date()) {
  const { order_id: orderId, order_tags: tags, order_amount: amount } = order;
  const clerkId = order.customer_details?.customer_id;
  if (!orderId || !clerkId || order.order_status !== "PAID" || order.order_currency !== "INR") {
    throw new Error("Invalid payment details");
  }

  if (tags?.type === "template") {
    const template = PORTFOLIO_TEMPLATES.find(t => t.id === tags.templateId);
    if (!template || amount !== TEMPLATE_UNIT_PRICE || !orderId.startsWith("tpl_")) {
      throw new Error("Invalid template payment");
    }
    await connectToDatabase();
    const result = await User.updateOne({ clerkId }, {
      $addToSet: { purchasedTemplates: template.id, processedCashfreeOrderIds: orderId },
    });
    if (!result.matchedCount) throw new Error("Payment account missing");
    return { template, alreadyProcessed: result.modifiedCount === 0 };
  }

  // Older plan orders may have no tags.
  const plan = tags?.plan ? getCashfreePlanConfig(tags.plan)
    : Object.values(plans).find(item => item.amount === amount);
  if (!orderId.startsWith("order_") || !plan || amount !== plan.amount || tags?.templateId) {
    throw new Error("Invalid subscription payment");
  }
  await connectToDatabase();
  // Compare the last order on write so concurrent renewals stack exactly once.
  for (let attempt = 0; attempt < 5; attempt++) {
    const user = await User.findOne({ clerkId }).lean();
    if (!user) throw new Error("Payment account missing");
    const previous = user.subscriptionDetails;
    if (user.processedCashfreeOrderIds?.includes(orderId) || previous?.orderId === orderId) {
      return { alreadyProcessed: true, plan: activePlan(user), expiresAt: previous?.expiresAt };
    }
    // A delayed Pro confirmation must not replace an active Developer plan.
    const finalPlan = activePlan(user) === "DEVELOPER" ? "DEVELOPER" : plan.plan;
    const base = previous?.expiresAt > paidAt
      ? previous.expiresAt : paidAt;
    const expiresAt = new Date(base);
    expiresAt.setUTCFullYear(expiresAt.getUTCFullYear() + 1);
    const result = await User.updateOne({
      clerkId,
      processedCashfreeOrderIds: { $ne: orderId },
      "subscriptionDetails.orderId": previous?.orderId ?? null,
    }, {
      $addToSet: { processedCashfreeOrderIds: orderId },
      $set: {
        plan: finalPlan,
        isPro: true,
        subscriptionDetails: { orderId, activatedAt: paidAt, expiresAt },
      },
    });
    if (result.matchedCount) return { alreadyProcessed: false, plan: finalPlan, expiresAt };
  }
  throw new Error("Concurrent renewal, retry verification");
}

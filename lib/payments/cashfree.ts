import { Cashfree, CFEnvironment, type OrderEntity, type CreateOrderRequest } from "cashfree-pg";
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
function credential(value?: string) {
  return value?.trim().replace(/^(['"])(.*)\1$/, "$2").trim();
}

const appId = credential(process.env.CASHFREE_APP_ID);
const secret = credential(process.env.CASHFREE_SECRET_KEY);
export const cashfree = new Cashfree(
  cashfreeMode === "sandbox" ? CFEnvironment.SANDBOX : CFEnvironment.PRODUCTION,
  appId,
  secret
);

type Checkout = {
  clerkId: string;
  phone: string;
  amount: number;
  tags: Record<string, string>;
  origin: string;
};

function checkoutError(requestId: string, reason: string, status?: number, code?: string) {
  console.error("Cashfree checkout", { requestId, mode: cashfreeMode, reason, status, code });
  const message = reason === "PHONE"
    ? "Cashfree rejected the mobile number. Enter a valid 10-digit Indian mobile number."
    : "Checkout is unavailable. Please share this reference with support.";
  return Response.json(
    { error: `${message} (${reason}-${requestId.slice(0, 8)})` },
    { status: reason === "PHONE" ? 400 : 503 }
  );
}

export async function createCheckout({ clerkId, phone, amount, tags, origin }: Checkout) {
  const requestId = crypto.randomUUID();
  if (!appId || !secret) return checkoutError(requestId, "CONFIG");
  const template = tags.type === "template";
  const orderId = (template ? "tpl_" : "order_") + requestId.replaceAll("-", "");
  const site = process.env.VERCEL_ENV === "production" ? "https://buildfolyo.com" : origin;
  const returnPath = template
    ? `/templates?tpl_order_id={order_id}&templateId=${encodeURIComponent(tags.templateId)}`
    : "/pricing?order_id={order_id}";

  const order: CreateOrderRequest = {
    order_amount: amount,
    order_currency: "INR",
    order_id: orderId,
    customer_details: { customer_id: clerkId, customer_phone: phone },
    order_meta: {
      return_url: site + returnPath,
      notify_url: site + "/api/webhook/cashfree",
    },
    order_tags: tags,
  };

  try {
    const { data } = await cashfree.PGCreateOrder(order, requestId, requestId, { timeout: 15000 });
    if (!data.payment_session_id) return checkoutError(requestId, "SESSION");
    return Response.json({ order_id: orderId, payment_session_id: data.payment_session_id });
  } catch (error) {
    // Provider messages can contain customer data. Only log the status and machine code.
    const failure = error as { code?: string; response?: { status?: number; data?: { code?: string } } };
    const status = failure?.response?.status;
    const rawCode = failure?.response?.data?.code ?? failure?.code;
    const code = typeof rawCode === "string" && /^[a-zA-Z_][a-zA-Z_.-]{0,79}$/.test(rawCode)
      ? rawCode : undefined;
    let reason = "GATEWAY";
    if (!status) reason = "NETWORK";
    else if (status === 401) reason = "AUTH";
    else if (status === 403) reason = "ACCESS";
    else if (status === 429) reason = "LIMIT";
    else if (code?.includes("phone")) reason = "PHONE";
    else if (status === 400 || status === 422) reason = "REQUEST";
    return checkoutError(requestId, reason, status, code);
  }
}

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

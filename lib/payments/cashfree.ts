import { Cashfree, CFEnvironment } from "cashfree-pg";

import { connectToDatabase } from "@/lib/db";
import User from "@/lib/models/User";

export type CashfreeCheckoutPlan = "pro" | "developer";
export type PaidPlan = "PRO" | "DEVELOPER";

type CashfreeOrderLike = {
  orderId: string;
  orderStatus?: string | null;
  orderAmount?: number | null;
  planTag?: string | null;
  customerId?: string | null;
  customerEmail?: string | null;
  paidAt?: Date | string | null;
};

const PLAN_CONFIG: Record<CashfreeCheckoutPlan, { amount: number; plan: PaidPlan }> = {
  pro: { amount: 39, plan: "PRO" },
  developer: { amount: 79, plan: "DEVELOPER" },
};

export const cashfreeEnvironment =
  process.env.NEXT_PUBLIC_CASHFREE_ENVIRONMENT === "PRODUCTION"
    ? CFEnvironment.PRODUCTION
    : CFEnvironment.SANDBOX;

export const cashfree = new Cashfree(
  cashfreeEnvironment,
  process.env.CASHFREE_APP_ID!,
  process.env.CASHFREE_SECRET_KEY!
);

export function getCashfreePlanConfig(plan: string | null | undefined) {
  if (!plan) return null;

  const normalizedPlan = plan.toLowerCase() as CashfreeCheckoutPlan;
  return PLAN_CONFIG[normalizedPlan] || null;
}

export function resolvePaidPlan({
  planTag,
  orderAmount,
}: {
  planTag?: string | null;
  orderAmount?: number | null;
}): PaidPlan | null {
  const taggedPlan = getCashfreePlanConfig(planTag);
  if (taggedPlan) return taggedPlan.plan;

  if (orderAmount === PLAN_CONFIG.pro.amount) return PLAN_CONFIG.pro.plan;
  if (orderAmount === PLAN_CONFIG.developer.amount) return PLAN_CONFIG.developer.plan;

  return null;
}

export function isCashfreeOrderPaid(orderStatus?: string | null) {
  return orderStatus === "PAID";
}

function addOneYear(date: Date) {
  const nextDate = new Date(date);
  nextDate.setFullYear(nextDate.getFullYear() + 1);
  return nextDate;
}

function getNextExpiryDate(existingExpiry: Date | undefined, paidAt: Date) {
  if (existingExpiry && existingExpiry > paidAt) {
    return addOneYear(existingExpiry);
  }

  return addOneYear(paidAt);
}

function getFinalPlan(currentPlan: string | undefined, purchasedPlan: PaidPlan): PaidPlan {
  if (currentPlan === "DEVELOPER") return "DEVELOPER";
  if (purchasedPlan === "DEVELOPER") return "DEVELOPER";
  return "PRO";
}

async function findOrCreateCashfreeUser({
  customerId,
  customerEmail,
}: {
  customerId?: string | null;
  customerEmail?: string | null;
}) {
  let user = customerId ? await User.findOne({ clerkId: customerId }) : null;

  if (!user && customerEmail) {
    user = await User.findOne({ email: customerEmail });
  }

  if (!user && customerId && customerEmail) {
    user = await User.create({
      clerkId: customerId,
      email: customerEmail,
      name: "New Developer",
    });
  }

  return user;
}

export async function syncCashfreePayment(order: CashfreeOrderLike) {
  if (!order.orderId) {
    return { ok: false as const, reason: "missing_order_id" as const };
  }

  if (!isCashfreeOrderPaid(order.orderStatus)) {
    return {
      ok: false as const,
      reason: "order_not_paid" as const,
      orderStatus: order.orderStatus || null,
    };
  }

  const purchasedPlan = resolvePaidPlan({
    planTag: order.planTag,
    orderAmount: order.orderAmount,
  });

  if (!purchasedPlan) {
    return {
      ok: false as const,
      reason: "unknown_plan" as const,
      orderAmount: order.orderAmount ?? null,
      planTag: order.planTag ?? null,
    };
  }

  await connectToDatabase();

  const user = await findOrCreateCashfreeUser({
    customerId: order.customerId,
    customerEmail: order.customerEmail,
  });

  if (!user) {
    return {
      ok: false as const,
      reason: "user_not_found" as const,
      customerId: order.customerId ?? null,
      customerEmail: order.customerEmail ?? null,
    };
  }

  const processedOrderIds = new Set(
    ((user.processedCashfreeOrderIds as string[] | undefined) || []).map(String)
  );

  if (processedOrderIds.has(order.orderId)) {
    return {
      ok: true as const,
      alreadyProcessed: true as const,
      plan: user.plan as PaidPlan | "FREE",
      expiresAt: user.subscriptionDetails?.expiresAt || null,
      userId: user.clerkId,
    };
  }

  const paidAt =
    order.paidAt instanceof Date
      ? order.paidAt
      : order.paidAt
        ? new Date(order.paidAt)
        : new Date();

  const existingExpiry = user.subscriptionDetails?.expiresAt
    ? new Date(user.subscriptionDetails.expiresAt)
    : undefined;

  const newExpiryDate = getNextExpiryDate(existingExpiry, paidAt);
  const finalPlan = getFinalPlan(user.plan, purchasedPlan);

  processedOrderIds.add(order.orderId);

  user.isPro = true;
  user.plan = finalPlan;
  user.processedCashfreeOrderIds = Array.from(processedOrderIds);
  user.subscriptionDetails = {
    orderId: order.orderId,
    activatedAt: paidAt,
    expiresAt: newExpiryDate,
  };

  await user.save();

  return {
    ok: true as const,
    alreadyProcessed: false as const,
    plan: finalPlan,
    expiresAt: newExpiryDate,
    userId: user.clerkId,
  };
}

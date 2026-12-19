import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

import { cashfree, syncCashfreePayment } from "@/lib/payments/cashfree";

export async function POST(req: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const orderId = typeof body?.orderId === "string" ? body.orderId.trim() : "";

    if (!/^order_[\w-]+$/.test(orderId)) {
      return NextResponse.json({ error: "Missing orderId" }, { status: 400 });
    }

    const response = await cashfree.PGFetchOrder(orderId);
    const order = response.data;

    if (order.order_id !== orderId || order.customer_details?.customer_id !== userId ||
        order.order_tags?.type === "template") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    if (order.order_status !== "PAID") {
      return NextResponse.json({
        paid: false,
        orderStatus: order.order_status || "UNKNOWN",
      });
    }

    const result = await syncCashfreePayment(order);

    return NextResponse.json({
      paid: true,
      orderStatus: order.order_status,
      plan: result.plan,
      alreadyProcessed: result.alreadyProcessed,
      expiresAt: result.expiresAt,
    });
  } catch (error) {
    console.error("Cashfree order verification failed:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Could not verify payment" }, { status: 500 });
  }
}

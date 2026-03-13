import { NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server";

import { cashfree, syncCashfreePayment } from "@/lib/payments/cashfree";

export async function POST(req: Request) {
  try {
    const clerkUser = await currentUser();

    if (!clerkUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const orderId = typeof body?.orderId === "string" ? body.orderId.trim() : "";

    if (!orderId) {
      return NextResponse.json({ error: "Missing orderId" }, { status: 400 });
    }

    const response = await cashfree.PGFetchOrder(orderId);
    const order = response.data;

    const orderCustomerId = order.customer_details?.customer_id || "";
    const orderCustomerEmail = order.customer_details?.customer_email || "";
    const signedInEmail =
      clerkUser.emailAddresses.find((email) => email.id === clerkUser.primaryEmailAddressId)
        ?.emailAddress || clerkUser.emailAddresses[0]?.emailAddress || "";

    const belongsToCurrentUser =
      orderCustomerId === clerkUser.id ||
      (!!signedInEmail && orderCustomerEmail === signedInEmail);

    if (!belongsToCurrentUser) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    if (order.order_status !== "PAID") {
      return NextResponse.json({
        paid: false,
        orderStatus: order.order_status || "UNKNOWN",
      });
    }

    const result = await syncCashfreePayment({
      orderId: order.order_id || orderId,
      orderStatus: order.order_status,
      orderAmount: order.order_amount,
      planTag: order.order_tags?.plan,
      customerId: order.customer_details?.customer_id,
      customerEmail: order.customer_details?.customer_email,
    });

    if (!result.ok) {
      return NextResponse.json(
        {
          paid: false,
          orderStatus: order.order_status || "UNKNOWN",
          error: result.reason,
        },
        { status: 422 }
      );
    }

    return NextResponse.json({
      paid: true,
      orderStatus: order.order_status,
      plan: result.plan,
      alreadyProcessed: result.alreadyProcessed,
      expiresAt: result.expiresAt,
    });
  } catch (error: any) {
    console.error("Cashfree order verification failed:", error.response?.data || error.message || error);
    return NextResponse.json({ error: "Could not verify payment" }, { status: 500 });
  }
}

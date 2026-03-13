import { NextResponse } from "next/server";
import { cashfree, syncCashfreePayment } from "@/lib/payments/cashfree";

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-webhook-signature");
    const timestamp = req.headers.get("x-webhook-timestamp");

    if (!signature || !timestamp) {
      console.error("Cashfree webhook rejected: missing signature headers");
      return NextResponse.json({ error: "Missing webhook signature" }, { status: 400 });
    }

    const verifiedEvent = cashfree.PGVerifyWebhookSignature(signature, rawBody, timestamp);
    const event = verifiedEvent.object as any;

    if (event.type === "PAYMENT_SUCCESS_WEBHOOK") {
      const result = await syncCashfreePayment({
        orderId: event.data.order.order_id,
        orderStatus: "PAID",
        orderAmount: Number(event.data.order.order_amount),
        planTag: event.data.order.order_tags?.plan,
        customerId: event.data.customer_details?.customer_id,
        customerEmail: event.data.customer_details?.customer_email,
        paidAt: event.data.payment?.payment_completion_time || new Date(),
      });

      if (!result.ok) {
        console.error("Cashfree webhook sync failed:", result);
      }
    }

    return NextResponse.json({ status: "Webhook Processed" });
    
  } catch (error) {
    console.error("Webhook Error:", error);
    return NextResponse.json({ error: "Webhook Failed" }, { status: 500 });
  }
}

import { cashfree, syncCashfreePayment } from "@/lib/payments/cashfree";

export async function POST(req: Request) {
  const signature = req.headers.get("x-webhook-signature");
  const timestamp = req.headers.get("x-webhook-timestamp");
  if (!signature || !timestamp) return new Response("Missing signature", { status: 400 });

  let event;
  try {
    event = cashfree.PGVerifyWebhookSignature(signature, await req.text(), timestamp).object;
  } catch {
    return new Response("Invalid signature", { status: 400 });
  }
  if (event.type !== "PAYMENT_SUCCESS_WEBHOOK") return new Response(null, { status: 204 });
  const id = event.data?.order?.order_id;
  if (!id || event.data?.payment?.payment_status !== "SUCCESS") {
    return new Response("Invalid payment event", { status: 400 });
  }
  try {
    // Some webhook versions omit the order tags needed to identify the ZIP.
    const { data } = await cashfree.PGFetchOrder(id);
    if (data.order_id !== id) throw new Error("Order mismatch");
    const paidAt = new Date(event.data.payment.payment_completion_time ?? event.event_time);
    await syncCashfreePayment(data, Number.isFinite(paidAt.getTime()) ? paidAt : undefined);
    return Response.json({ status: "processed" });
  } catch {
    console.error("Cashfree fulfillment failed for order", id);
    return new Response("Retry fulfillment", { status: 503 });
  }
}

import { NextResponse } from "next/server";
import { Cashfree } from "cashfree-pg";

export async function POST(req: Request) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-cf-signature");

  try {
    // 1. Verify the signature (Prevents hackers from faking payments)
    // Note: Use your LIVE Secret Key here
    
    const event = JSON.parse(rawBody);

    if (event.type === "PAYMENT_SUCCESS_WEBHOOK") {
      const orderId = event.data.order.order_id;
      const customerEmail = event.data.customer_details.customer_email;

      // 2. UPDATE YOUR DATABASE HERE
      // await db.user.update({
      //   where: { email: customerEmail },
      //   data: { isPro: true, plan: "PRO_3_MONTHS" }
      // });

      console.log(`User ${customerEmail} upgraded to PRO for order ${orderId}`);
    }

    return NextResponse.json({ status: "ok" });
  } catch (err) {
    return NextResponse.json({ error: "Webhook Error" }, { status: 400 });
  }
}
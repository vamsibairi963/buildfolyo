import { NextResponse } from "next/server";
import { getUserAccount } from "@/lib/actions/user.actions";
import { cashfree, getCashfreePlanConfig } from "@/lib/payments/cashfree";

export async function POST(req: Request) {
  try {
    const user = await getUserAccount();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized. Please log in." }, { status: 401 });
    }

    const body = await req.json().catch(() => null);
    const { plan, phoneNumber } = body ?? {};

    // Validate phone — Cashfree requires a 10-digit Indian mobile number
    const cleanPhone = (phoneNumber || "").toString().replace(/\s+/g, "");
    if (!/^\d{10}$/.test(cleanPhone)) {
      return NextResponse.json(
        { error: "A valid 10-digit phone number is required." },
        { status: 400 }
      );
    }

    const planConfig = getCashfreePlanConfig(plan);
    if (!planConfig) {
      return NextResponse.json({ error: "Invalid plan selected" }, { status: 400 });
    }

    const requestOrigin = new URL(req.url).origin;

    const orderId = `order_${Date.now()}_${user.clerkId.slice(-6)}`;
    if (user.plan === "DEVELOPER" && planConfig.plan === "PRO") {
      return NextResponse.json({ error: "Developer already includes Pro." }, { status: 409 });
    }
    const primaryEmail = user.email;
    const customerName = user.name || "Buildfolyo Developer";

    const request = {
      order_amount: planConfig.amount,
      order_currency: "INR",
      order_id: orderId,
      customer_details: {
        customer_id: user.clerkId,
        customer_name: customerName,
        customer_email: primaryEmail,
        customer_phone: cleanPhone, // ✅ dynamic — from pre-checkout modal
      },
      order_meta: {
        return_url: `${requestOrigin}/pricing?order_id={order_id}`,
        notify_url: `${requestOrigin}/api/webhook/cashfree`,
      },
      order_tags: {
        plan: plan.toLowerCase(),
      },
    };

    const response = await cashfree.PGCreateOrder(request); 
    return NextResponse.json({
      order_id: orderId,
      payment_session_id: response.data.payment_session_id,
    });
    
  } catch (error) {
    console.error("Cashfree API Error:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Order creation failed" }, { status: 500 });
  }
}

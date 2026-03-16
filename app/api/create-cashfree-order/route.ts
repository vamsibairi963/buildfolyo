import { NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server"; 
import { cashfree, getCashfreePlanConfig } from "@/lib/payments/cashfree";

export async function POST(req: Request) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized. Please log in." }, { status: 401 });
    }

    const body = await req.json();
    const { plan, phoneNumber } = body;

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

    const orderId = `order_${Date.now()}_${user.id.slice(-6)}`;
    const primaryEmail = user.emailAddresses.find(
      (email) => email.id === user.primaryEmailAddressId
    )?.emailAddress || "developer@buildfolyo.in";

    const customerName = user.firstName
      ? `${user.firstName} ${user.lastName || ""}`.trim()
      : "Buildfolyo Developer";

    const request = {
      order_amount: planConfig.amount,
      order_currency: "INR",
      order_id: orderId,
      customer_details: {
        customer_id: user.id,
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
    
  } catch (error: any) {
    console.error("Cashfree API Error:", error.response?.data || error.message);
    return NextResponse.json({ error: "Order creation failed" }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server";
import { cashfree, TEMPLATE_UNIT_PRICE } from "@/lib/payments/cashfree";
import { connectToDatabase } from "@/lib/db";
import User from "@/lib/models/User";

export async function POST(req: Request) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized. Please log in." }, { status: 401 });
    }

    const body = await req.json();
    const { templateId, templateName, phoneNumber } = body;

    if (!templateId || !templateName) {
      return NextResponse.json({ error: "Template info is required." }, { status: 400 });
    }

    // Validate phone — Cashfree requires a 10-digit Indian mobile number
    const cleanPhone = (phoneNumber || "").toString().replace(/\s+/g, "");
    if (!/^\d{10}$/.test(cleanPhone)) {
      return NextResponse.json(
        { error: "A valid 10-digit phone number is required." },
        { status: 400 }
      );
    }

    // Check if user already purchased this template
    await connectToDatabase();
    const dbUser = await User.findOne({ clerkId: user.id }).lean();

    if (dbUser?.plan === "DEVELOPER") {
      return NextResponse.json(
        { error: "Developer plan users get all templates for free." },
        { status: 400 }
      );
    }

    const alreadyPurchased = (dbUser?.purchasedTemplates || []).includes(templateId);
    if (alreadyPurchased) {
      // Signal frontend to skip payment and go straight to download
      return NextResponse.json({ alreadyPurchased: true });
    }

    const requestOrigin = new URL(req.url).origin;
    const orderId = `tpl_${Date.now()}_${user.id.slice(-6)}`;

    const primaryEmail =
      user.emailAddresses.find((e) => e.id === user.primaryEmailAddressId)?.emailAddress ||
      "developer@buildfolyo.in";

    const customerName = user.firstName
      ? `${user.firstName} ${user.lastName || ""}`.trim()
      : "Buildfolyo User";

    const request = {
      order_amount: TEMPLATE_UNIT_PRICE,
      order_currency: "INR",
      order_id: orderId,
      customer_details: {
        customer_id: user.id,
        customer_name: customerName,
        customer_email: primaryEmail,
        customer_phone: cleanPhone,
      },
      order_meta: {
        return_url: `${requestOrigin}/templates?tpl_order_id={order_id}&templateId=${templateId}`,
        notify_url: `${requestOrigin}/api/webhook/cashfree`,
      },
      order_tags: {
        type: "template",
        templateId,
        templateName,
      },
    };

    const response = await cashfree.PGCreateOrder(request);
    return NextResponse.json({
      order_id: orderId,
      payment_session_id: response.data.payment_session_id,
    });
  } catch (error: any) {
    console.error("Template Order API Error:", error.response?.data || error.message);
    return NextResponse.json({ error: "Order creation failed" }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server";
import { createClient } from "@supabase/supabase-js";
import { cashfree } from "@/lib/payments/cashfree";
import { connectToDatabase } from "@/lib/db";
import User from "@/lib/models/User";
import { PORTFOLIO_TEMPLATES } from "@/lib/config/templates";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  try {
    const clerkUser = await currentUser();
    if (!clerkUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const orderId = typeof body?.orderId === "string" ? body.orderId.trim() : "";
    const templateId = typeof body?.templateId === "string" ? body.templateId.trim() : "";

    if (!orderId || !templateId) {
      return NextResponse.json({ error: "Missing orderId or templateId" }, { status: 400 });
    }

    // Find the template config to get the sourceCodeFile
    const templateConfig = PORTFOLIO_TEMPLATES.find((t) => t.id === templateId);
    if (!templateConfig) {
      return NextResponse.json({ error: "Template not found" }, { status: 404 });
    }

    // Fetch order from Cashfree
    const response = await cashfree.PGFetchOrder(orderId);
    const order = response.data;

    // Security: ensure this order belongs to the current user
    const orderCustomerId = order.customer_details?.customer_id || "";
    const signedInEmail =
      clerkUser.emailAddresses.find((e) => e.id === clerkUser.primaryEmailAddressId)
        ?.emailAddress ||
      clerkUser.emailAddresses[0]?.emailAddress ||
      "";
    const orderCustomerEmail = order.customer_details?.customer_email || "";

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

    // Record purchase in MongoDB (idempotent via $addToSet)
    await connectToDatabase();
    await User.findOneAndUpdate(
      { clerkId: clerkUser.id },
      { $addToSet: { purchasedTemplates: templateId } }
    );

    // Generate a 60-second Supabase signed URL
    const { data, error } = await supabase.storage
      .from("premium-templates")
      .createSignedUrl(templateConfig.sourceCodeFile, 60);

    if (error || !data?.signedUrl) {
      console.error("[verify-template-order] Supabase error:", error);
      return NextResponse.json(
        { error: "Payment recorded but download link failed. Contact support." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      paid: true,
      orderStatus: order.order_status,
      url: data.signedUrl,
    });
  } catch (error: any) {
    console.error("Verify template order failed:", error.response?.data || error.message);
    return NextResponse.json({ error: "Could not verify payment" }, { status: 500 });
  }
}

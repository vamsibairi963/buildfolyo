import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { createCheckout, TEMPLATE_UNIT_PRICE } from "@/lib/payments/cashfree";
import { connectToDatabase } from "@/lib/db";
import { canDownload } from "@/lib/access";
import { downloadUrl } from "@/lib/template-files";
import User from "@/lib/models/User";
import { PORTFOLIO_TEMPLATES } from "@/lib/config/templates";

export async function POST(req: Request) {
  try {
    // `auth()` validates the current request's session locally. Unlike
    // `currentUser()`, it does not require a separate Clerk Backend API lookup
    // just to identify the signed-in customer.
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized. Please log in." }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const templateId = typeof body?.templateId === "string" ? body.templateId.trim() : "";
    const phoneNumber = body?.phoneNumber;

    const template = PORTFOLIO_TEMPLATES.find((item) => item.id === templateId);
    if (!template) {
      return NextResponse.json({ error: "Template info is required." }, { status: 400 });
    }

    if (template.isPremium === false) return NextResponse.json({ alreadyPurchased: true });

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
    const dbUser = await User.findOne({ clerkId: userId }).lean();

    if (!dbUser) {
      return NextResponse.json(
        { error: "Your account is still being set up. Refresh the page and try again." },
        { status: 409 }
      );
    }

    if (canDownload(template, dbUser)) {
      return NextResponse.json({ alreadyPurchased: true });
    }
    if (!await downloadUrl(template)) {
      return NextResponse.json({ error: "ZIP temporarily unavailable. Please try later." }, { status: 503 });
    }

    return await createCheckout({
      clerkId: userId,
      phone: cleanPhone,
      amount: TEMPLATE_UNIT_PRICE,
      tags: { type: "template", templateId },
      origin: new URL(req.url).origin,
    });
  } catch (error) {
    console.error("Template Order API Error:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Could not prepare checkout. Please refresh and try again. (SETUP)" }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { getUserAccount } from "@/lib/actions/user.actions";
import { createCheckout, getCashfreePlanConfig } from "@/lib/payments/cashfree";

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

    if (user.plan === "DEVELOPER" && planConfig.plan === "PRO") {
      return NextResponse.json({ error: "Developer already includes Pro." }, { status: 409 });
    }
    return await createCheckout({
      clerkId: user.clerkId,
      phone: cleanPhone,
      amount: planConfig.amount,
      tags: { plan: planConfig.plan.toLowerCase() },
      origin: new URL(req.url).origin,
    });
  } catch (error) {
    console.error("Cashfree API Error:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Could not prepare checkout. Please refresh and try again. (SETUP)" }, { status: 500 });
  }
}

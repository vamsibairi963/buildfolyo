import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db"; // Adjust to your DB connection path
import User from "@/lib/models/User";

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const event = JSON.parse(rawBody);

    // Verify this is a successful payment event
    if (event.type === "PAYMENT_SUCCESS_WEBHOOK") {
      const customerEmail = event.data.customer_details.customer_email;
      const orderId = event.data.order.order_id;
      const amountPaid = event.data.order.order_amount;

      await connectToDatabase();

      // Logic to determine plan duration based on amount paid
      let planName = "FREE";
      let expiryDate = null;

      if (amountPaid === 999) { // Yearly Plan
        planName = "PRO_YEARLY";
        expiryDate = new Date();
        expiryDate.setFullYear(expiryDate.getFullYear() + 1);
      } else if (amountPaid === 2499) { // Lifetime Plan
        planName = "PRO_LIFETIME";
        expiryDate = new Date("2099-12-31"); 
      }

      // Find the user by email and upgrade them!
      const updatedUser = await User.findOneAndUpdate(
        { email: customerEmail },
        { 
          $set: { 
            isPro: true, 
            plan: planName,
            "subscriptionDetails.orderId": orderId,
            "subscriptionDetails.activatedAt": new Date(),
            "subscriptionDetails.expiresAt": expiryDate
          } 
        },
        { new: true }
      );

      if (updatedUser) {
        console.log(`🎉 SUCCESS: Upgraded ${customerEmail} to ${planName}`);
      } else {
        console.error(`🚨 ALERT: Paid user ${customerEmail} not found in database!`);
      }
    }

    // Always return 200 OK so Cashfree knows you received the message
    return NextResponse.json({ status: "Webhook Processed" });
    
  } catch (error) {
    console.error("Webhook Error:", error);
    return NextResponse.json({ error: "Webhook Failed" }, { status: 500 });
  }
}
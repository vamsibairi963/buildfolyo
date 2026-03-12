import { NextResponse } from "next/server";
import { Cashfree, CFEnvironment } from "cashfree-pg";
import { currentUser } from "@clerk/nextjs/server"; 

// 1. DYNAMIC ENVIRONMENT: Reads from .env.local automatically
const cashfreeEnvironment = 
  process.env.NEXT_PUBLIC_CASHFREE_ENVIRONMENT === "PRODUCTION" 
    ? CFEnvironment.PRODUCTION 
    : CFEnvironment.SANDBOX;

// Initialize Cashfree
const cashfree = new Cashfree(
  cashfreeEnvironment, 
  process.env.CASHFREE_APP_ID!,
  process.env.CASHFREE_SECRET_KEY!
);

export async function POST(req: Request) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized. Please log in." }, { status: 401 });
    }

    const body = await req.json();
    const { plan } = body; 

    // 👇 UPDATED: Pricing Logic perfectly matches the new 3-Tier system
    let amount = 0;
    if (plan === "pro") {
      amount = 39;
    } else if (plan === "developer") {
      amount = 79;
    } else {
      return NextResponse.json({ error: "Invalid plan selected" }, { status: 400 });
    }

    const orderId = `order_${Date.now()}_${user.id.slice(-6)}`;
    const primaryEmail = user.emailAddresses.find(
      (email) => email.id === user.primaryEmailAddressId
    )?.emailAddress || "developer@buildfolyo.in";

    const customerName = user.firstName 
      ? `${user.firstName} ${user.lastName || ""}`.trim() 
      : "Folyo Developer";

    const request = {
      order_amount: amount, 
      order_currency: "INR",
      order_id: orderId,
      customer_details: {
        customer_id: user.id, 
        customer_name: customerName,
        customer_email: primaryEmail,
        customer_phone: "9999999999", 
      },
      order_meta: {
        // Change this to http://localhost:3000/pricing?status={order_status} if testing locally!
        return_url: "https://buildfolyo.in/pricing?status={order_status}",
      },
    };

    const response = await cashfree.PGCreateOrder(request); 
    return NextResponse.json(response.data);
    
  } catch (error: any) {
    console.error("Cashfree API Error:", error.response?.data || error.message);
    return NextResponse.json({ error: "Order creation failed" }, { status: 500 });
  }
}
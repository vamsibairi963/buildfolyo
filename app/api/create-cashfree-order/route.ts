import { NextResponse } from "next/server";
import { Cashfree, CFEnvironment } from "cashfree-pg";

// Initialize with PRODUCTION environment
const cashfree = new Cashfree(
  CFEnvironment.PRODUCTION, 
  process.env.CASHFREE_APP_ID!,
  process.env.CASHFREE_SECRET_KEY!
);

export async function POST(req: Request) {
  try {
    const orderId = "order_" + Date.now();
    const request = {
      order_amount: 39, // Real launch price
      order_currency: "INR",
      order_id: orderId,
      customer_details: {
        customer_id: "cust_" + Date.now(),
        customer_phone: "9999999999", 
        customer_name: "Folyo Customer",
        customer_email: "vamsi@buildfolyo.in",
      },
      order_meta: {
        return_url: "https://buildfolyo.in/dashboard?order_id={order_id}",
      },
    };

    // Correct V5 Method (No version string)
    const response = await cashfree.PGCreateOrder(request); 
    return NextResponse.json(response.data);
    
  } catch (error: any) {
    console.error("Cashfree Prod Error:", error.response?.data || error.message);
    return NextResponse.json({ error: "Order creation failed" }, { status: 500 });
  }
}
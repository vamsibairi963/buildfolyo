import { auth } from "@clerk/nextjs/server";
import { cashfree, syncCashfreePayment } from "@/lib/payments/cashfree";
import { downloadUrl } from "@/lib/template-files";

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const id = body?.orderId;
  if (typeof id !== "string" || !/^tpl_[\w-]+$/.test(id) || !body.templateId) {
    return Response.json({ error: "Invalid order" }, { status: 400 });
  }
  try {
    const { data } = await cashfree.PGFetchOrder(id);
    if (data.customer_details?.customer_id !== userId || data.order_id !== id ||
        data.order_tags?.type !== "template" || data.order_tags.templateId !== body.templateId) {
      return Response.json({ error: "Order does not match this purchase." }, { status: 403 });
    }
    if (data.order_status !== "PAID") {
      return Response.json({ paid: false, orderStatus: data.order_status });
    }
    const { template } = await syncCashfreePayment(data);
    if (!template) throw new Error("Missing template");
    const url = await downloadUrl(template).catch(() => null);
    return Response.json({ paid: true, orderStatus: data.order_status, url });
  } catch {
    return Response.json({ error: "Could not verify payment. Retry verification." }, { status: 503 });
  }
}

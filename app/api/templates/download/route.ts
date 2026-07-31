import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { connectToDatabase } from "@/lib/db";
import User from "@/lib/models/User";
import { PORTFOLIO_TEMPLATES } from "@/lib/config/templates";

// Initialize the Supabase Admin Client using your secret keys
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  try {
    // 1. Verify User is Logged In
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const fileName = typeof body?.fileName === "string" ? body.fileName.trim() : "";
    const templateId = typeof body?.templateId === "string" ? body.templateId.trim() : "";

    const template = PORTFOLIO_TEMPLATES.find(
      (item) => item.id === templateId && item.sourceCodeFile === fileName
    );

    if (!template) {
      return NextResponse.json({ error: "Template download not found." }, { status: 404 });
    }

    // 2. Check access: DEVELOPER plan OR individually purchased
    await connectToDatabase();
    const dbUser = await User.findOne({ clerkId: userId }).lean();
    const hasAccess =
      dbUser?.plan === "DEVELOPER" ||
      (dbUser?.purchasedTemplates || []).includes(templateId);

    if (!hasAccess) {
      return NextResponse.json({
        error: "Access Denied. Purchase this template or upgrade to Developer.",
      }, { status: 403 });
    }

    // 3. Ask Supabase for a 60-second expiring URL
    const { data, error } = await supabase
      .storage
      .from("premium-templates")
      .createSignedUrl(template.sourceCodeFile, 60);

    if (error || !data) {
      console.error("Supabase Error:", error);
      return NextResponse.json({ error: "Failed to generate secure link." }, { status: 500 });
    }

    // 4. Send the secure link back to the frontend!
    return NextResponse.json({ downloadUrl: data.signedUrl });

  } catch (error) {
    console.error("Download API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

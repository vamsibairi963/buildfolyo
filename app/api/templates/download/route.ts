import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { getUserAccount } from "@/lib/actions/user.actions";
import { connectToDatabase } from "@/lib/db";
import User from "@/lib/models/User";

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

    const body = await req.json();
    const { fileName, templateId } = body; // templateId is optional (for purchased check)

    if (!fileName) {
      return NextResponse.json({ error: "File name is required" }, { status: 400 });
    }

    // 2. Check access: DEVELOPER plan OR individually purchased
    const dbUser = await getUserAccount();

    let hasAccess = dbUser?.plan === "DEVELOPER";

    if (!hasAccess && templateId) {
      // Check if user has individually purchased this template
      await connectToDatabase();
      const userDoc = await User.findOne({ clerkId: userId }).lean();
      hasAccess = (userDoc?.purchasedTemplates || []).includes(templateId);
    }

    if (!hasAccess) {
      return NextResponse.json({
        error: "Access Denied. Purchase this template or upgrade to Developer.",
      }, { status: 403 });
    }

    // 3. Ask Supabase for a 60-second expiring URL
    const { data, error } = await supabase
      .storage
      .from("premium-templates")
      .createSignedUrl(fileName, 60);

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
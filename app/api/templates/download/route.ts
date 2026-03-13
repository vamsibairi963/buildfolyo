import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
// Update this path if your user action is located elsewhere
import { getUserAccount } from "@/lib/actions/user.actions"; 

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
    const { fileName } = body; // e.g., "folyo-developer-pro.zip"

    if (!fileName) {
      return NextResponse.json({ error: "File name is required" }, { status: 400 });
    }

    // 2. Fetch User Plan from DB (The Gatekeeper)
    const dbUser = await getUserAccount();
    if (!dbUser || dbUser.plan !== "DEVELOPER") {
      return NextResponse.json({ 
        error: "Access Denied. Upgrade to Developer Tier to download source code." 
      }, { status: 403 });
    }

    // 3. Ask Supabase for a 60-second expiring URL
    const { data, error } = await supabase
      .storage
      .from('premium-templates')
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
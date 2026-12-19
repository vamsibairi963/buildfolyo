import { auth } from "@clerk/nextjs/server";
import { activePlan } from "@/lib/access";
import { connectToDatabase } from "@/lib/db";
import User from "@/lib/models/User";

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });
    await connectToDatabase();
    const account = await User.findOne({ clerkId: userId }).lean();
    if (activePlan(account) === "FREE") {
      return Response.json({ error: "Active subscription required" }, { status: 403 });
    }

    const key = process.env.POSTHOG_PERSONAL_API_KEY;
    const project = process.env.POSTHOG_PROJECT_ID;
    if (!key || !project) throw new Error("Missing PostHog configuration");
    const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.includes("eu.i.posthog.com")
      ? "https://eu.posthog.com" : "https://us.posthog.com";
    const days = Array.from({ length: 7 }, (_, i) =>
      `countIf(toDate(timestamp) = today() - ${6 - i})`);
    const response = await fetch(`${host}/api/projects/${project}/query/`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        query: {
          kind: "HogQLQuery",
          query: `SELECT count(), count(distinct distinct_id), ${days.join(", ")}
            FROM events WHERE event = 'portfolio_viewed' AND properties.owner_id = {owner}`,
          values: { owner: userId },
        },
      }),
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error(`PostHog returned ${response.status}`);
    const row = (await response.json()).results?.[0];
    if (!Array.isArray(row) || row.length !== 9 || !row.every(Number.isFinite)) {
      throw new Error("Invalid PostHog results");
    }
    const [totalViews, uniqueVisitors, ...dailyViews] = row;
    return Response.json({ totalViews, uniqueVisitors, dailyViews });
  } catch (error) {
    console.error("Analytics unavailable", error);
    return Response.json({ error: "Analytics unavailable" }, { status: 503 });
  }
}

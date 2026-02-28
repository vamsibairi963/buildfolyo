import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    // 1. We now grab the permanent User ID, NOT the changeable username!
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 });
    }

    const personalApiKey = process.env.POSTHOG_PERSONAL_API_KEY;
    const projectId = process.env.POSTHOG_PROJECT_ID;

    if (!personalApiKey || !projectId) {
      console.error("Missing PostHog environment variables!");
      return NextResponse.json({ totalViews: 0 }, { status: 500 });
    }

    const url = `https://us.i.posthog.com/api/projects/${projectId}/query/`;

    // 1. The Upgraded HogQL Query
    // We are now asking for TWO columns: Total Count AND Unique Count
    const queryPayload = {
      query: {
        kind: "HogQLQuery",
        query: `SELECT count(), count(distinct distinct_id) FROM events WHERE event = 'portfolio_viewed' AND properties.owner_id = '${userId}'`
      }
    };

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${personalApiKey}`
      },
      body: JSON.stringify(queryPayload),
      next: { revalidate: 60 } 
    });

    if (!response.ok) {
      throw new Error("Failed to fetch data from PostHog");
    }

    const data = await response.json();
    
    // 2. Parse the two separate numbers from PostHog's array
    // data.results[0] looks like this: [14, 2] (14 total views, 2 unique visitors)
    const totalViews = data.results?.[0]?.[0] || 0;
    const uniqueVisitors = data.results?.[0]?.[1] || 0;

    // 3. Send BOTH numbers back to your dashboard
    return NextResponse.json({ totalViews, uniqueVisitors });

  } catch (error) {
    console.error("Analytics Route Error:", error);
    return NextResponse.json({ totalViews: 0, uniqueVisitors: 0 }, { status: 500 });
  }
}
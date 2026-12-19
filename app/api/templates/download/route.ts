import { auth } from "@clerk/nextjs/server";
import { connectToDatabase } from "@/lib/db";
import User from "@/lib/models/User";
import { PORTFOLIO_TEMPLATES } from "@/lib/config/templates";
import { canDownload } from "@/lib/access";
import { archiveResponse, downloadUrl } from "@/lib/template-files";

async function download(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const direct = req.method === "GET";
    const body = direct ? null : await req.json().catch(() => null);
    const id = direct ? new URL(req.url).searchParams.get("templateId") : body?.templateId;
    const template = PORTFOLIO_TEMPLATES.find(item => item.id === id);
    if (!template || (!direct && body?.fileName !== template.sourceCodeFile)) {
      return Response.json({ error: "Template not found." }, { status: 404 });
    }

    if (template.isPremium !== false) {
      await connectToDatabase();
      const user = await User.findOne({ clerkId: userId }).lean();
      if (!canDownload(template, user)) {
        return Response.json({ error: "Purchase this template or upgrade to Developer." }, { status: 403 });
      }
    }
    if (direct) return await archiveResponse(template);
    const url = await downloadUrl(template);
    if (url) return Response.json({ downloadUrl: url });
  } catch (error) {
    console.error("Template download failed", error);
  }
  return Response.json({ error: "Download temporarily unavailable. Please retry." }, { status: 503 });
}

export const GET = download;
export const POST = download;

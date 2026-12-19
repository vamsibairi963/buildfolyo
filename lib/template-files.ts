import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import type { TemplateConfig } from "./config/templates";

// Only pass a server-side catalog entry to these functions.
function archivePath(template: TemplateConfig) {
  return path.join(process.cwd(), ".template-zips", template.sourceCodeFile);
}

export async function downloadUrl(template: TemplateConfig) {
  const file = await stat(archivePath(template)).catch(() => null);
  if (file?.isFile() && file.size > 0) {
    return "/api/templates/download?templateId=" + encodeURIComponent(template.id);
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  const { data } = await createClient(url, key).storage.from("premium-templates")
    .createSignedUrl(template.sourceCodeFile, 60, { download: template.sourceCodeFile });
  return data?.signedUrl ?? null;
}

export async function archiveResponse(template: TemplateConfig) {
  const bytes = await readFile(archivePath(template));
  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${template.sourceCodeFile}"`,
      "Cache-Control": "private, no-store",
    },
  });
}

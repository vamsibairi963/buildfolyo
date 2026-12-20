import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pipeline } from "node:stream/promises";

// This Next.js SDK loads Clerk JS 5. Cache only its prebuilt browser files,
// without installing the SDK's mobile and wallet dependencies into the app.
// Update the version and npm dist.integrity together when upgrading.
const version = "5.128.3";
const integrity = "sha512-N7F3Be4zy7C/KS5IvSNXl5BOwC+SNPMK0Z+SJbPWQ+EQPr1abCAGk93qxEc37GXjnM7OSd60ij6xl2ha3ERqSg==";

export async function localClerkScript() {
  const base = "/dev-auth/" + version;
  const dir = join(process.cwd(), "public", base);
  const script = base + "/clerk.browser.js";
  const marker = join(dir, ".complete");
  if (existsSync(marker) && existsSync(join(dir, "clerk.browser.js"))) return script;

  const response = await fetch("https://registry.npmjs.org/@clerk/clerk-js/-/clerk-js-" + version + ".tgz", {
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error("Clerk download failed with HTTP " + response.status);
  const archive = Buffer.from(await response.arrayBuffer());
  if ("sha512-" + createHash("sha512").update(archive).digest("base64") !== integrity) {
    throw new Error("Clerk package integrity check failed");
  }

  const { extract } = await import("tar");
  await mkdir(dir, { recursive: true });
  await pipeline([archive], extract({
    cwd: dir, strip: 2, strict: true,
    filter: (path, entry) => "type" in entry && entry.type === "File" &&
      /^package\/dist\/(?:[\w-]+_)?clerk\.browser(?:_[\w.]+)?\.js$/.test(path),
  }));
  if (!existsSync(join(dir, "clerk.browser.js"))) throw new Error("Clerk browser files missing");
  await writeFile(marker, integrity);
  return script;
}

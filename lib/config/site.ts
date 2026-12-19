export const MAIN_SITE_URL =
  process.env.NEXT_PUBLIC_APP_URL?.trim() || "https://buildfolyo.in";

export const DOCS_PATH = "/docs";

export const DOCS_EXTERNAL_URL =
  process.env.NEXT_PUBLIC_DOCS_URL?.trim() || 
  (process.env.NODE_ENV === "development" ? "http://localhost:3001" : "https://docs.buildfolyo.in");

export function buildExternalDocsUrl(pathname = "", search = "") {
  const normalizedBase = DOCS_EXTERNAL_URL.replace(/\/+$/, "");
  const normalizedPath = pathname.replace(/^\/+/, "");
  const nextPath = normalizedPath ? `/${normalizedPath}` : "";
  return `${normalizedBase}${nextPath}${search}`;
}

export function portfolioSubdomain(hostname: string) {
  const match = /^([a-z0-9-]+)\.(?:buildfolyo\.(?:com|in)|localhost)(?::\d+)?$/i.exec(hostname);
  return match && match[1].toLowerCase() !== "www" ? match[1].toLowerCase() : null;
}

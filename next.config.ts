import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { localClerkScript } from "./scripts/dev-clerk";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/api/templates/download": ["./.template-zips/*.zip"],
    "/api/create-template-order": ["./.template-zips/*.zip"],
    "/api/cashfree/verify-template-order": ["./.template-zips/*.zip"],
  },
};

export default async function config(phase: string): Promise<NextConfig> {
  if (phase !== PHASE_DEVELOPMENT_SERVER || process.env.NEXT_PUBLIC_CLERK_JS_URL) {
    return nextConfig;
  }
  try {
    return {
      ...nextConfig,
      env: { NEXT_PUBLIC_CLERK_JS_URL: await localClerkScript() },
    };
  } catch (error) {
    console.warn("Local Clerk assets unavailable. Using Clerk's hosted script.", error);
    return nextConfig;
  }
}

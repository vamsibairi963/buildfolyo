import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/api/templates/download": ["./.template-zips/*.zip"],
    "/api/create-template-order": ["./.template-zips/*.zip"],
    "/api/cashfree/verify-template-order": ["./.template-zips/*.zip"],
  },
};

export default nextConfig;

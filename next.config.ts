import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow Cursor Cloud Agent port-forward preview hosts in development.
  allowedDevOrigins: ["*.agent.cvm.dev"],
};

export default nextConfig;

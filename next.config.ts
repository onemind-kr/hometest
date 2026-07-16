import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cursor Agents Window previews via *.agent.cvm.dev (not plain localhost).
  allowedDevOrigins: [
    "*.agent.cvm.dev",
    "agent.cvm.dev",
    "p-3000-pod-hek5cocwdfhmrelxmbsjk7rjfi-0938bc90aa234cba29f4-us5p.agent.cvm.dev",
  ],
};

export default nextConfig;

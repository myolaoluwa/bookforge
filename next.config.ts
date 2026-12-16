import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Return canonical and sharing tags in the initial head for every crawler.
  htmlLimitedBots: /.*/,
};

export default nextConfig;

// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   output: "export",
//   trailingSlash: true,
//   basePath: "/autoload_v2",
//   assetPrefix: "/autoload_v2",
//   images: {
//     unoptimized: true,
//   },
// };

// export default nextConfig;

import type { NextConfig } from "next";

const isTomcatBuild = process.env.TOMCAT_BUILD === "true";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,

  ...(isTomcatBuild
    ? {
        basePath: "/autoload_v2",
        assetPrefix: "/autoload_v2",
      }
    : {}),

  images: {
    unoptimized: true,
  },
};

export default nextConfig;
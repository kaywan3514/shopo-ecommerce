// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
//   experimental: {
//     agentFeedback: true,
//   },
//   cacheComponents: true,
//   partialPrefetching: true,
//   turbopack: {
//     rules: {
//       "*.css": {
//         loaders: ["@tailwindcss/turbopack"],
//         as: "*.css",
//       },
//     },
//   },

// };

// export default nextConfig;

// !! ---------------------------------
// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   images: {
//     remotePatterns: [
//       {
//         protocol: "https",
//         hostname: "cdn.dummyjson.com",
//       },
//     ],
//   },
// };

// export default nextConfig;
// *-------------------------------------- موبایل
// ! فال شدن پلاگین :PWA:
// import withPWAInit from "next-pwa";

// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   images: {
//     remotePatterns: [
//       {
//         protocol: 'https',
//         hostname: 'cdn.dummyjson.com',
//       },
//     ],
//   },
// };

// const withPWA = withPWAInit({
//   dest: "public", // فایل‌های PWA رو توی پوشه public می‌سازه
//   disable: process.env.NODE_ENV === "development", // موقع توسعه غیرفعال باشه تا سرعت بالا بمونه
//   register: true,
//   skipWaiting: true,
// });

// export default withPWA(nextConfig);

// ! با پکیج مدرن ::: برای موبایل :::
import type { NextConfig } from "next";
import withPWAInit from "@ducanh2912/next-pwa";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
const withPWA = withPWAInit({
  dest: "public",
  // disable: process.env.NODE_ENV === "development",
  disable: true,
  register: true,
  workboxOptions: {
    skipWaiting: true,
    clientsClaim: true,
  },
});

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.dummyjson.com",
      },
    ],
  },
  turbopack: {}, // 👈 این خط را اضافه کن
};

export default withPWA(nextConfig);

// ----------------------------------------------------------------------

// *شناسنامه اپ :
// ! این فایل به سیستم عامل گوشی میگه که اپ شما چه نامی داره و چه ایکونی داره و چگونه باز میشه : 
import type { MetadataRoute } from "next";
export const dynamic = 'force-static'
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SHOP.CO - Modern E-Commerce",
    short_name: "SHOP.CO",
    description: "Find clothes that matches your style",
    start_url: "/",
    display: "standalone", // اپلیکیشن به صورت تمام‌صفحه و بدون نوار آدرس باز می‌شود
    background_color: "#ffffff",
    theme_color: "#000000",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}

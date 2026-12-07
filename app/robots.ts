// فایل روبوتس :::
import { MetadataRoute } from "next";
export const dynamic = 'force-static'
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/cart", "/checkout", "/profile"], // صفحات خصوصی نباید ایندکس بشن
    },
    // ادرس داده شده تو ورسل خود رو وارد کن :: دامنه خودت
    sitemap: "https://your-domain.vercel.app/sitemap.xml",
  };
}

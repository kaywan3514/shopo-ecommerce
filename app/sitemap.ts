// ! به گوگل میگن سایت ما چه صفحاتی و کدوم هارو ایندکس کنه ::: sitemap __ robots ::
import { MetadataRoute } from "next";
export const dynamic = 'force-static'
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://your-domain.vercel.app", // بعداً دامنه خودت رو بذار
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 1,
    },
    {
      url: "https://your-domain.vercel.app/shop",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: "https://your-domain.vercel.app/cart",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}

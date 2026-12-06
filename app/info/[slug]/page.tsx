// ! کامپوننت ساخت اطلاعات : نشون دادن متن ساده برای لینک های فوتر ::
// app/info/[slug]/page.tsx
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function InfoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  // تبدیل اسم لینک به یک متن خوانا (مثلا about-us میشه About Us)
  const title = resolvedParams.slug.replace(/-/g, " ").toUpperCase();

  return (
    <div className="max-w-[800px] mx-auto px-4 py-20 min-h-[60vh] flex flex-col items-center text-center">
      <h1 className="text-4xl md:text-5xl font-black uppercase mb-6 text-black dark:text-white transition-colors">
        {title}
      </h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8 leading-relaxed transition-colors">
        Welcome to the {title} page. This is a placeholder page for the SHOP.CO
        e-commerce platform. In a real application, you would find detailed
        information, policies, and resources here. Our team is dedicated to
        providing the best experience for our customers.
      </p>
      <Link
        href="/"
        className="bg-black dark:bg-white text-white dark:text-black px-8 py-3.5 rounded-full font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition flex items-center gap-2"
      >
        <ArrowLeft size={20} /> Back to Home
      </Link>
    </div>
  );
}

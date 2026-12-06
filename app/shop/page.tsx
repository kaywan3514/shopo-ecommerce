// کامپوننت صحفه اصلی : Build : Suspense :
import { getShopProducts, getCategories, searchProducts } from "@/lib/api";
import ProductCard from "@/components/ProductCard";
import { DesktopSidebar, MobileFilterButton } from "@/components/FilterSidebar";
import Pagination from "@/components/Pagination";
import SortDropdown from "@/components/SortDropdown";
import Link from "next/link";
import { Suspense } from "react"; // 👈 اضافه شد

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{
    category?: string;
    page?: string;
    q?: string;
    sortBy?: string;
    order?: string;
  }>;
}) {
  const resolvedParams = await searchParams;
  const currentCategory = resolvedParams.category || "";
  const currentPage = Number(resolvedParams.page) || 1;
  const searchQuery = resolvedParams.q || "";
  const sortBy = resolvedParams.sortBy || "";
  const order = resolvedParams.order || "asc";

  const limit = 9;
  const skip = (currentPage - 1) * limit;

  const [categories, productData] = await Promise.all([
    getCategories(),
    searchQuery
      ? searchProducts(searchQuery, limit, skip, sortBy, order)
      : getShopProducts(currentCategory, limit, skip, sortBy, order),
  ]);

  const products = productData.products;
  const totalProducts = productData.total;

  const pageTitle = searchQuery
    ? `Search results for "${searchQuery}"`
    : currentCategory
      ? currentCategory.replace(/-/g, " ")
      : "All Products";

  return (
    <div className="max-w-[1240px] mx-auto px-4 md:px-0 py-6 md:py-10">
      <div className="text-xs md:text-sm text-gray-500 mb-4 flex items-center gap-2">
        <Link href="/" className="hover:text-black">
          Home
        </Link>{" "}
        <span>&gt;</span>
        <Link href="/shop" className="hover:text-black">
          Shop
        </Link>{" "}
        <span>&gt;</span>
        <span className="text-black font-medium capitalize">{pageTitle}</span>
      </div>

      <div className="flex flex-col md:flex-row gap-6 md:gap-8">
        {/* 👇 سایدبار در Suspense قرار گرفت 👇 */}
        <Suspense
          fallback={
            <div className="w-[295px] hidden md:block bg-gray-100 animate-pulse rounded-[20px]"></div>
          }
        >
          <DesktopSidebar categories={categories} />
        </Suspense>

        <div className="flex-1 w-full">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <div className="flex justify-between items-center w-full md:w-auto">
              <h1 className="text-2xl md:text-[32px] font-black capitalize truncate max-w-[200px] md:max-w-none">
                {pageTitle}
              </h1>
              <div className="md:hidden">
                {/* 👇 دکمه فیلتر موبایل در Suspense قرار گرفت 👇 */}
                <Suspense fallback={null}>
                  <MobileFilterButton categories={categories} />
                </Suspense>
              </div>
            </div>

            <div className="flex items-center justify-between w-full md:w-auto gap-6 text-xs md:text-sm text-gray-500">
              <p>
                Showing {skip + 1}-{Math.min(skip + limit, totalProducts)} of{" "}
                {totalProducts} Products
              </p>
              {/* 👇 مرتب‌سازی در Suspense قرار گرفت 👇 */}
              <Suspense fallback={null}>
                <SortDropdown />
              </Suspense>
            </div>
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {products.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-gray-500">
              No products found.
            </div>
          )}

          {/* 👇 صفحه‌بندی در Suspense قرار گرفت 👇 */}
          <Suspense fallback={null}>
            <Pagination total={totalProducts} limit={limit} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

// !کامپوننت اصلی یا فایل اصلی صحفه فروشگاه :

// import { getShopProducts, getCategories, searchProducts } from "@/lib/api";
// import ProductCard from "@/components/ProductCard";
// import { DesktopSidebar, MobileFilterButton } from "@/components/FilterSidebar";
// import Pagination from "@/components/Pagination";
// import Link from "next/link";
// import { ChevronDown } from "lucide-react";
// import SortDropdown from "@/components/SortDropdown";

// export default async function ShopPage({
//   searchParams,
// }: {
//   searchParams: Promise<{
//     category?: string;
//     page?: string;
//     q?: string;
//     sortBy?: string;
//     order?: string;
//   }>;
// }) {
//   const resolvedParams = await searchParams;
//   const currentCategory = resolvedParams.category || "";
//   const currentPage = Number(resolvedParams.page) || 1;
//   const searchQuery = resolvedParams.q || ""; // گرفتن کلمه سرچ
//   const sortBy = resolvedParams.sortBy || ""; // 👈 پارامتر جدید
//   const order = resolvedParams.order || "asc"; // 👈 پارامتر جدید

//   const limit = 9;
//   const skip = (currentPage - 1) * limit;

//   // گرفتن دیتا بر اساس اینکه سرچ کردیم یا نه
//   const [categories, productData] = await Promise.all([
//     getCategories(),
//     searchQuery
//       ? searchProducts(searchQuery, limit, skip) // اگر سرچ شده بود
//       : getShopProducts(currentCategory, limit, skip), // اگر فیلتر عادی بود
//   ]);

//   const products = productData.products;
//   const totalProducts = productData.total;

//   // عنوان داینامیک برای هدر
//   const pageTitle = searchQuery
//     ? `Search results for "${searchQuery}"`
//     : currentCategory
//       ? currentCategory.replace(/-/g, " ")
//       : "All Products";

//   return (
//     <div className="max-w-[1240px] mx-auto px-4 md:px-0 py-6 md:py-10">
//       <div className="text-xs md:text-sm text-gray-500 mb-4 flex items-center gap-2">
//         <Link href="/" className="hover:text-black">
//           Home
//         </Link>{" "}
//         <span>&gt;</span>
//         <Link href="/shop" className="hover:text-black">
//           Shop
//         </Link>{" "}
//         <span>&gt;</span>
//         <span className="text-black font-medium capitalize">{pageTitle}</span>
//       </div>

//       <div className="flex flex-col md:flex-row gap-6 md:gap-8">
//         <DesktopSidebar categories={categories} />

//         <div className="flex-1 w-full">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
//             <div className="flex justify-between items-center w-full md:w-auto">
//               <h1 className="text-2xl md:text-[32px] font-black capitalize truncate max-w-[200px] md:max-w-none">
//                 {pageTitle}
//               </h1>
//               <div className="md:hidden">
//                 <MobileFilterButton categories={categories} />
//               </div>
//             </div>

//             <div className="flex items-center justify-between w-full md:w-auto gap-6 text-xs md:text-sm text-gray-500">
//               <p>
//                 Showing {skip + 1}-{Math.min(skip + limit, totalProducts)} of{" "}
//                 {totalProducts} Products
//               </p>
//               {/* //! استفاده از کامپوننت جدید مرتب سازی : */}
//               <SortDropdown />
//               {/* <div className="flex items-center gap-1 cursor-pointer hover:text-black">
//                 <span>
//                   Sort by:{" "}
//                   <span className="font-bold text-black">Most Popular</span>
//                 </span>
//                 <ChevronDown size={16} />
//               </div> */}
//             </div>
//           </div>

//           {products.length > 0 ? (
//             <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
//               {products.map((product: any) => (
//                 <ProductCard key={product.id} product={product} />
//               ))}
//             </div>
//           ) : (
//             <div className="text-center py-20 text-gray-500">
//               No products found for "{searchQuery}".
//             </div>
//           )}

//           <Pagination total={totalProducts} limit={limit} />
//         </div>
//       </div>
//     </div>
//   );
// }

// ----------------------------------------------------
// import { getShopProducts, getCategories } from "@/lib/api";
// import ProductCard from "@/components/ProductCard";
// import { DesktopSidebar, MobileFilterButton } from "@/components/FilterSidebar";
// import Pagination from "@/components/Pagination";
// import Link from "next/link";
// import { ChevronDown } from "lucide-react";

// export default async function ShopPage({
//   searchParams,
// }: {
//   searchParams: Promise<{ category?: string; page?: string }>;
// }) {
//   const resolvedParams = await searchParams;
//   const currentCategory = resolvedParams.category || "";
//   const currentPage = Number(resolvedParams.page) || 1;

//   const limit = 9;
//   const skip = (currentPage - 1) * limit;

//   const [categories, productData] = await Promise.all([
//     getCategories(),
//     getShopProducts(currentCategory, limit, skip),
//   ]);

//   const products = productData.products;
//   const totalProducts = productData.total;

//   return (
//     <div className="max-w-[1240px] mx-auto px-4 md:px-0 py-6 md:py-10">
//       {/* Breadcrumb */}
//       <div className="text-xs md:text-sm text-gray-500 mb-4 flex items-center gap-2">
//         <Link href="/" className="hover:text-black">
//           Home
//         </Link>{" "}
//         <span>&gt;</span>
//         <Link href="/shop" className="hover:text-black">
//           Shop
//         </Link>{" "}
//         <span>&gt;</span>
//         <span className="text-black font-medium capitalize">
//           {currentCategory
//             ? currentCategory.replace(/-/g, " ")
//             : "All Products"}
//         </span>
//       </div>

//       <div className="flex flex-col md:flex-row gap-6 md:gap-8">
//         <DesktopSidebar categories={categories} />

//         <div className="flex-1 w-full">
//           {/* 👇 هدر اصلاح‌شده (دقیقاً مثل عکس) */}
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
//             {/* سمت چپ: عنوان و دکمه فیلتر موبایل */}
//             <div className="flex justify-between items-center w-full md:w-auto">
//               <h1 className="text-2xl md:text-[32px] font-black capitalize">
//                 {currentCategory
//                   ? currentCategory.replace(/-/g, " ")
//                   : "All Products"}
//               </h1>
//               <div className="md:hidden">
//                 <MobileFilterButton categories={categories} />
//               </div>
//             </div>

//             {/* سمت راست: Showing و Sort by (در موبایل زیر هم، در دسکتاپ کنار هم) */}
//             <div className="flex items-center justify-between w-full md:w-auto gap-6 text-xs md:text-sm text-gray-500">
//               <p>
//                 Showing {skip + 1}-{Math.min(skip + limit, totalProducts)} of{" "}
//                 {totalProducts} Products
//               </p>
//               <div className="flex items-center gap-1 cursor-pointer hover:text-black">
//                 <span>
//                   Sort by:{" "}
//                   <span className="font-bold text-black">Most Popular</span>
//                 </span>
//                 <ChevronDown size={16} />
//               </div>
//             </div>
//           </div>

//           {/* گرید محصولات */}
//           {products.length > 0 ? (
//             <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
//               {products.map((product: any) => (
//                 <ProductCard key={product.id} product={product} />
//               ))}
//             </div>
//           ) : (
//             <div className="text-center py-20 text-gray-500">
//               No products found for this category.
//             </div>
//           )}

//           <Pagination total={totalProducts} limit={limit} />
//         </div>
//       </div>
//     </div>
//   );
// }
// ------------------------------------------------------------
// import { getShopProducts, getCategories } from "@/lib/api";
// import ProductCard from "@/components/ProductCard";
// import { DesktopSidebar, MobileFilterButton } from "@/components/FilterSidebar";
// import Pagination from "@/components/Pagination";
// import Link from "next/link";
// import { ChevronDown } from "lucide-react";

// export default async function ShopPage({
//   searchParams,
// }: {
//   searchParams: Promise<{ category?: string; page?: string }>;
// }) {
//   const resolvedParams = await searchParams;
//   const currentCategory = resolvedParams.category || "";
//   const currentPage = Number(resolvedParams.page) || 1;

//   const limit = 9;
//   const skip = (currentPage - 1) * limit;

//   const [categories, productData] = await Promise.all([
//     getCategories(),
//     getShopProducts(currentCategory, limit, skip),
//   ]);

//   const products = productData.products;
//   const totalProducts = productData.total;

//   return (
//     <div className="max-w-[1240px] mx-auto px-4 md:px-0 py-6 md:py-10">
//       {/* Breadcrumb */}
//       <div className="text-xs md:text-sm text-gray-500 mb-4 flex items-center gap-2">
//         <Link href="/" className="hover:text-black">
//           Home
//         </Link>{" "}
//         <span>&gt;</span>
//         <Link href="/shop" className="hover:text-black">
//           Shop
//         </Link>{" "}
//         <span>&gt;</span>
//         <span className="text-black font-medium capitalize">
//           {currentCategory
//             ? currentCategory.replace(/-/g, " ")
//             : "All Products"}
//         </span>
//       </div>

//       <div className="flex flex-col md:flex-row gap-6 md:gap-8">
//         <DesktopSidebar categories={categories} />

//         <div className="flex-1 w-full">
//           {/* هدر بالای محصولات (دقیقا مثل عکس موبایل و دسکتاپ) */}
//           <div className="flex justify-between items-center mb-2 md:mb-6">
//             {/* عنوان (Casual) */}
//             <h1 className="text-2xl md:text-[32px] font-black capitalize">
//               {currentCategory
//                 ? currentCategory.replace(/-/g, " ")
//                 : "All Products"}
//             </h1>

//             {/* دکمه فیلتر فقط در موبایل */}
//             <MobileFilterButton categories={categories} />
//           </div>

//           {/* نوار Showing و Sort by */}
//           <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-2 md:border-none md:pb-0">
//             <p className="text-xs md:text-sm text-gray-500">
//               Showing {skip + 1}-{Math.min(skip + limit, totalProducts)} of{" "}
//               {totalProducts} Products
//             </p>
//             <div className="flex items-center gap-1 cursor-pointer text-xs md:text-sm text-gray-500 hover:text-black">
//               <span>
//                 Sort by:{" "}
//                 <span className="font-bold text-black">Most Popular</span>
//               </span>
//               <ChevronDown size={16} />
//             </div>
//           </div>

//           {/* گرید محصولات */}
//           {products.length > 0 ? (
//             <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
//               {products.map((product: any) => (
//                 <ProductCard key={product.id} product={product} />
//               ))}
//             </div>
//           ) : (
//             <div className="text-center py-20 text-gray-500">
//               No products found for this category.
//             </div>
//           )}

//           <Pagination total={totalProducts} limit={limit} />
//         </div>
//       </div>
//     </div>
//   );
// }

// ! پیج ساختگی اول :: کامین سون :
// export default function ShopPage() {
//   return (
//     <div className="max-w-[1240px] mx-auto px-4 py-20 text-center">
//       <h1 className="text-4xl font-black">Shop Page (Coming Soon)</h1>
//     </div>
//   );
// }

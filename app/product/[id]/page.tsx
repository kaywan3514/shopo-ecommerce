import { getSingleProduct, getReviews, getRelatedClothes } from "@/lib/api";
import ProductGallery from "@/components/ProductGallery";
import ProductInfo from "@/components/ProductInfo";
import ProductTabs from "@/components/ProductTabs";
import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import type { Metadata } from "next";
// ! open Graph : متا تگ های :برای اشتراک تو شبکه های اجتماعی ::
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  try {
    const product = await getSingleProduct(resolvedParams.id);
    return {
      title: `${product.title} | SHOP.CO`,
      description: product.description || `Buy ${product.title} at SHOP.CO.`,
      // 👇 این بخش جادوی Open Graph هست 👇
      openGraph: {
        title: product.title,
        description: product.description || `Buy ${product.title} at SHOP.CO.`,
        images: [
          {
            url: product.thumbnail, // عکس محصول
            width: 800,
            height: 600,
            alt: product.title,
          },
        ],
        type: "website",
      },
    };
  } catch (error) {
    return { title: "Product Not Found | SHOP.CO" };
  }
}
// کامپ اصلی صحفه:
export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // 👇 در Next.js 15 حتما باید params را await کنیم
  const resolvedParams = await params;

  const product = await getSingleProduct(resolvedParams.id);
  const reviewsData = await getReviews(6);
  const relatedProducts = await getRelatedClothes(4);

  // 👇 اطمینان از اینکه گالری عکس حداقل ۳ عکس داشته باشد
  let galleryImages =
    product.images && product.images.length > 0
      ? product.images
      : [product.thumbnail];
  galleryImages = galleryImages.filter(
    (img: string) => img && img.trim() !== "",
  );
  while (galleryImages.length < 3) {
    galleryImages.push(product.thumbnail);
  }

  return (
    <div className="max-w-[1240px] mx-auto px-4 md:px-0 py-6 md:py-10 transition-colors">
      <div className="text-xs md:text-sm text-gray-500 mb-6 flex items-center gap-2">
        <Link
          href="/"
          className="hover:text-black dark:hover:text-white transition-colors"
        >
          Home
        </Link>{" "}
        <span>&gt;</span>
        <Link
          href="/shop"
          className="hover:text-black dark:hover:text-white transition-colors"
        >
          Shop
        </Link>{" "}
        <span>&gt;</span>
        <span className="text-black dark:text-white font-medium truncate max-w-[150px]">
          {product.title}
        </span>
      </div>

      <div className="flex flex-col md:flex-row gap-10 md:gap-12 mb-16">
        <ProductGallery images={galleryImages} title={product.title} />
        <ProductInfo product={product} />
      </div>

      {/* 👇 پاس دادن نظرات به تب‌ها 👇 */}
      <ProductTabs reviews={reviewsData || []} />

      <section className="mt-20 md:mt-32 border-t border-gray-200 dark:border-gray-800 pt-16 transition-colors">
        <h2 className="text-3xl md:text-[48px] font-black text-center mb-10 md:mb-16 uppercase text-black dark:text-white transition-colors">
          YOU MIGHT ALSO LIKE
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {(relatedProducts || []).map((prod: any) => {
            const hasDiscount = prod.discountPercentage > 0;
            const finalPrice = hasDiscount
              ? Math.round(
                  prod.price - (prod.price * prod.discountPercentage) / 100,
                )
              : prod.price;

            return (
              <div key={prod.id} className="w-full">
                <Link href={`/product/${prod.id}`} className="group block">
                  <div className="relative bg-[#F0EEED] dark:bg-[#1A1A1A] rounded-[16px] md:rounded-[20px] overflow-hidden mb-3 aspect-square transition-colors">
                    <Image
                      src={prod.thumbnail}
                      alt={prod.title}
                      fill
                      className="object-contain w-full h-full p-4 group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <h3 className="font-bold text-sm md:text-base mb-1 truncate text-black dark:text-white transition-colors">
                    {prod.title}
                  </h3>

                  <div className="flex items-center gap-1 mb-2 mt-1">
                    <div className="flex text-[#FFC633]">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          fill={
                            i < Math.round(prod.rating || 5)
                              ? "currentColor"
                              : "none"
                          }
                          stroke="currentColor"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {prod.rating || 5.0}/5
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-lg md:text-xl text-black dark:text-white transition-colors">
                      ${finalPrice}
                    </span>
                    {hasDiscount && (
                      <>
                        <span className="text-gray-400 line-through text-xs md:text-sm">
                          ${prod.price}
                        </span>
                        <span className="text-[#FF3333] bg-[#FF3333]/10 dark:bg-[#FF3333]/20 text-xs px-2 py-0.5 rounded-full font-medium transition-colors">
                          -{Math.round(prod.discountPercentage)}%
                        </span>
                      </>
                    )}
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

//  todo  -------------------------------------------------------------------------------------------

// import { getSingleProduct, getProducts, getReviews } from "@/lib/api";
// import ProductGallery from "@/components/ProductGallery";
// import ProductInfo from "@/components/ProductInfo";
// import ProductTabs from "@/components/ProductTabs";
// import ProductCard from "@/components/ProductCard";
// import Link from "next/link";
// import { Star } from "lucide-react";
// import type { Metadata } from "next";
// ... بقیه ایمپورت‌های قبلی

// 👇 این تابع جادوی سئو در Next.js هست 👇
// export async function generateMetadata({
//   params,
// }: {
//   params: Promise<{ id: string }>;
// }): Promise<Metadata> {
//   const resolvedParams = await params;
//   try {
//     const product = await getSingleProduct(resolvedParams.id);
//     return {
//       title: `${product.title} | SHOP.CO`,
//       description:
//         product.description ||
//         `Buy ${product.title} at SHOP.CO. High quality and best price.`,
//     };
//   } catch (error) {
//     return {
//       title: "Product Not Found | SHOP.CO",
//     };
//   }
// }

// // ... کامپوننت اصلی ProductDetailPage
// export default async function ProductDetailPage({
//   params,
// }: {
//   params: { id: string };
// }) {
//   // گرفتن محصول اصلی
//   const resolvedParams = await params;
//   const product = await getSingleProduct(resolvedParams.id);
//   // گرفتن ۴ محصول مشابه برای بخش You Might Also Like
//   const relatedData = await getProducts(4, 10);
//   const relatedProducts = relatedData;
//   const reviews = await getReviews();
//   // ساخت ۳ عکس برای گالری (چون API فقط یک عکس داره، ما همون رو تکرار میکنیم تا شبیه فیگما بشه)
//   // const galleryImages = [
//   //   product.thumbnail,
//   //   product.thumbnail,
//   //   product.thumbnail,
//   // ];
//   // ! استفاده از عکس واقعی دامی جیسان :
//   // const galleryImages =
//   //   product.images && product.images.length > 0
//   //     ? product.images
//   //     : [product.thumbnail];
//   // --------------------------جایگزین و فیلتر کردن عکس های خراب یا خالی :
//   // let galleryImages =
//   //   product.images && product.images.length > 0
//   //     ? product.images
//   //     : [product.thumbnail];
//   // فیلتر کردن عکس‌های خالی یا خراب
//   // galleryImages = galleryImages.filter(
//   //   (img: string) => img && img.trim() !== "",
//   // );
//   // // اگر بعد از فیلتر کردن چیزی نموند، از عکس اصلی استفاده کن
//   // if (galleryImages.length === 0) galleryImages = [product.thumbnail];

//   let galleryImages =
//     product.images && product.images.length > 0 ? product.images : [];

//   // فیلتر کردن لینک‌های خالی
//   galleryImages = galleryImages.filter(
//     (img: string) => img && img.trim() !== "",
//   );

//   // 👇 اگر کمتر از ۳ عکس داشت، با عکس اصلی پر میکنیم تا گالری خالی نمونه
//   if (galleryImages.length === 0) {
//     galleryImages = [product.thumbnail, product.thumbnail, product.thumbnail];
//   } else if (galleryImages.length < 3) {
//     while (galleryImages.length < 3) {
//       galleryImages.push(product.thumbnail);
//     }
//   }
//   return (
//     <div className="max-w-[1240px] mx-auto px-4 md:px-0 py-6 md:py-10">
//       {/* مسیر (Breadcrumb) */}
//       <div className="text-sm text-gray-500 mb-6 flex items-center gap-2">
//         <Link href="/" className="hover:text-black">
//           Home
//         </Link>{" "}
//         <span>&gt;</span>
//         <Link href="/shop" className="hover:text-black">
//           Shop
//         </Link>{" "}
//         <span>&gt;</span>
//         <span className="text-black font-medium">Product</span>
//       </div>

//       {/* بخش بالا: گالری + اطلاعات */}
//       <div className="flex flex-col md:flex-row gap-10 md:gap-12 mb-16">
//         <ProductGallery images={galleryImages} title={product.title} />
//         <ProductInfo product={product} />
//       </div>

//       {/* بخش تب‌ها و نظرات */}
//       <ProductTabs reviews={reviews} />

//       {/* بخش You Might Also Like */}
//       <section className="mt-20 md:mt-32 border-t border-gray-200 pt-16">
//         <h2 className="text-3xl md:text-[48px] font-black text-center mb-10 md:mb-16 uppercase">
//           YOU MIGHT ALSO LIKE
//         </h2>
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
//           {relatedData.map((prod: any) => {
//             // محاسبه قیمت با تخفیف و بررسی وجود تخفیف
//             const hasDiscount = prod.discountPercentage > 0;
//             const finalPrice = hasDiscount
//               ? Math.round(
//                   prod.price - (prod.price * prod.discountPercentage) / 100,
//                 )
//               : prod.price;

//             return (
//               <div key={prod.id} className="w-full">
//                 <Link href={`/product/${prod.id}`} className="group block">
//                   <div className="relative bg-[#F0EEED] rounded-[16px] md:rounded-[20px] overflow-hidden mb-3 aspect-square">
//                     <img
//                       src={prod.thumbnail}
//                       alt={prod.title}
//                       className="object-contain w-full h-full p-4 group-hover:scale-105 transition-transform duration-300"
//                     />
//                   </div>
//                   <h3 className="font-bold text-sm md:text-base mb-1 truncate">
//                     {prod.title}
//                   </h3>

//                   {/* 👇 بخش امتیاز (ستاره‌ها) */}
//                   <div className="flex items-center gap-1 mb-2 mt-1">
//                     <div className="flex text-[#FFC633]">
//                       {[...Array(5)].map((_, i) => (
//                         <Star
//                           key={i}
//                           size={14}
//                           fill={
//                             i < Math.round(prod.rating || 5)
//                               ? "currentColor"
//                               : "none"
//                           }
//                           stroke="currentColor"
//                         />
//                       ))}
//                     </div>
//                     <span className="text-xs text-gray-500">
//                       {prod.rating || 5.0}/5
//                     </span>
//                   </div>

//                   {/* 👇 بخش قیمت و تخفیف */}
//                   <div className="flex items-center gap-2">
//                     <span className="font-bold text-lg md:text-xl">
//                       ${finalPrice}
//                     </span>
//                     {hasDiscount && (
//                       <>
//                         <span className="text-gray-400 line-through text-xs md:text-sm">
//                           ${prod.price}
//                         </span>
//                         <span className="text-[#FF3333] bg-[#FF3333]/10 text-xs px-2 py-0.5 rounded-full font-medium">
//                           -{Math.round(prod.discountPercentage)}%
//                         </span>
//                       </>
//                     )}
//                   </div>
//                 </Link>
//               </div>
//             );
//           })}
//         </div>
//       </section>
//     </div>
//   );
// }

// *----------------------------------------------------------------

// ! بجای any  to prod : از پارامس استفاده کنیم :تایپ های دقیق :
// import { getSingleProduct, getReviews, getRelatedClothes } from "@/lib/api";
// import ProductGallery from "@/components/ProductGallery";
// import ProductInfo from "@/components/ProductInfo";
// import ProductTabs from "@/components/ProductTabs";
// import Link from "next/link";
// import { Star } from "lucide-react";
// import Image from "next/image";
// import { Product } from "@/lib/types"; // 👈 ایمپورت تایپ

// export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
//   const resolvedParams = await params;

//   const product = await getSingleProduct(resolvedParams.id);
//   const reviewsData = await getReviews(6);
//   const relatedProducts = await getRelatedClothes(4);

//   // 👇 هندل کردن عکس‌های گالری به شکل تمیزتر 👇
//   let galleryImages = product.images && product.images.length > 0 ? product.images.filter((img: string) => img) : [product.thumbnail];
//   while (galleryImages.length < 3) {
//     galleryImages.push(product.thumbnail);
//   }

//   return (
//     <div className="max-w-[1240px] mx-auto px-4 md:px-0 py-6 md:py-10">

//       <div className="text-xs md:text-sm text-gray-500 mb-6 flex items-center gap-2">
//         <Link href="/" className="hover:text-black">Home</Link> <span>&gt;</span>
//         <Link href="/shop" className="hover:text-black">Shop</Link> <span>&gt;</span>
//         <span className="text-black dark:text-white font-medium truncate max-w-[150px]">{product.title}</span>
//       </div>

//       <div className="flex flex-col md:flex-row gap-10 md:gap-12 mb-16">
//         <ProductGallery images={galleryImages} title={product.title} />
//         <ProductInfo product={product} />
//       </div>

//       <ProductTabs reviews={reviewsData} />

//       <section className="mt-20 md:mt-32 border-t border-gray-200 dark:border-gray-800 pt-16">
//         <h2 className="text-3xl md:text-[48px] font-black text-center mb-10 md:mb-16 uppercase">YOU MIGHT ALSO LIKE</h2>

//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
//           {/* 👇 جایگزینی any با Product 👇 */}
//           {relatedProducts.map((prod: Product) => {
//             const hasDiscount = prod.discountPercentage > 0;
//             const finalPrice = hasDiscount
//               ? Math.round(prod.price - (prod.price * prod.discountPercentage) / 100)
//               : prod.price;

//             return (
//               <div key={prod.id} className="w-full">
//                 <Link href={`/product/${prod.id}`} className="group block">
//                   <div className="relative bg-[#F0EEED] dark:bg-gray-800 rounded-[16px] md:rounded-[20px] overflow-hidden mb-3 aspect-square">
//                     <Image
//                       src={prod.thumbnail}
//                       alt={prod.title}
//                       fill
//                       className="object-contain w-full h-full p-4 group-hover:scale-105 transition-transform duration-300"
//                     />
//                   </div>

//                   <h3 className="font-bold text-sm md:text-base mb-1 truncate">{prod.title}</h3>

//                   <div className="flex items-center gap-1 mb-2 mt-1">
//                     <div className="flex text-[#FFC633]">
//                       {[...Array(5)].map((_, i) => (
//                         <Star key={i} size={14} fill={i < Math.round(prod.rating || 5) ? "currentColor" : "none"} stroke="currentColor" />
//                       ))}
//                     </div>
//                     <span className="text-xs text-gray-500">{prod.rating || 5.0}/5</span>
//                   </div>

//                   <div className="flex items-center gap-2">
//                     <span className="font-bold text-lg md:text-xl">${finalPrice}</span>
//                     {hasDiscount && (
//                       <>
//                         <span className="text-gray-400 line-through text-xs md:text-sm">${prod.price}</span>
//                         <span className="text-[#FF3333] bg-[#FF3333]/10 text-xs px-2 py-0.5 rounded-full font-medium">
//                           -{Math.round(prod.discountPercentage)}%
//                         </span>
//                       </>
//                     )}
//                   </div>
//                 </Link>
//               </div>
//             );
//           })}
//         </div>
//       </section>

//     </div>
//   );
// }

// ! اعمال رنگ های حالت تاریک ::
"use client";
import Image from "next/image";
import Link from "next/link";
import { Star, Heart } from "lucide-react";
import { Product } from "@/lib/types";
import { useWishlistStore } from "@/store/wishlistStore";
import { useState, useEffect } from "react";
export default function ProductCard({ product }: { product: Product }) {
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true); // 👈 فقط پس از مونت شدن کلاینت true می‌شود
  }, []);
  // در اولین رندر (سرور و کلاینت) قلب را خالی نشان بده تا از خطا جلوگیری شود
  const isLiked = mounted ? isInWishlist(product.id) : false;
  // const isLiked = isInWishlist(product.id);

  const hasDiscount = product.discountPercentage > 0;
  const finalPrice = hasDiscount
    ? Math.round(
        product.price - (product.price * product.discountPercentage) / 100,
      )
    : product.price;

  return (
    <div className="w-full relative group transition-colors duration-300">
      <Link href={`/product/${product.id}`} className="block cursor-pointer">
        {/* 👇 تغییر رنگ پس‌زمینه کارت در تم تاریک 👇 */}
        <div className="relative bg-[#F0EEED] dark:bg-[#1A1A1A] rounded-[16px] md:rounded-[20px] overflow-hidden mb-3 aspect-square transition-colors">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-contain p-2 md:p-4 group-hover:scale-105 transition-transform duration-300"
          />

          {/* <button
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product);
            }}
            className={`absolute top-3 right-3 p-2 rounded-full bg-white/80 dark:bg-black/50 backdrop-blur-sm transition-all duration-300 hover:scale-110  ${isLiked ? "text-red-500" : "text-gray-400 dark:text-gray-300 hover:text-black dark:hover:text-white"}`} 
            
         >
            <Heart size={18} fill={isLiked ? "currentColor" : "none"} />
          </button> */}
          {/* //! دسترسی پذیری به دکمه قلب : */}
          <button
            onClick={(e) => {
              e.preventDefault(); // جلوگیری از رفتن به صفحه محصول
              toggleWishlist(product);
            }}
            // 👇 استایل‌های دقیق برای تم روشن و تاریک + افکت‌ها 👇
            className={`absolute top-3 right-3 p-2 rounded-full bg-white/80 dark:bg-black/50 backdrop-blur-sm transition-all duration-300 hover:scale-110 ${
              isLiked
                ? "text-red-500"
                : "text-gray-400 dark:text-gray-300 hover:text-black dark:hover:text-white"
            }`}
            aria-label={isLiked ? "Remove from wishlist" : "Add to wishlist"} // 👈 برای دسترس‌پذیری (نابینایان)
          >
            <Heart
              size={18}
              fill={isLiked ? "currentColor" : "none"}
              stroke="currentColor"
            />
          </button>
        </div>

        <h3 className="font-bold text-xs md:text-base mb-1 truncate text-black dark:text-white transition-colors">
          {product.title}
        </h3>
        <div className="flex items-center gap-1 mb-1.5">
          <div className="flex text-[#FFC633]">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={12}
                className="md:w-3.5 md:h-3.5"
                fill={
                  i < Math.round(product.rating || 5) ? "currentColor" : "none"
                }
                stroke="currentColor"
              />
            ))}
          </div>
          <span className="text-[10px] md:text-xs text-gray-500 dark:text-gray-400">
            {product.rating || 5.0}/5
          </span>
        </div>

        <div className="flex items-center gap-1.5 md:gap-2">
          <span className="font-bold text-sm md:text-xl text-black dark:text-white transition-colors">
            ${finalPrice}
          </span>
          {hasDiscount && (
            <>
              <span className="text-gray-400 line-through text-[10px] md:text-sm dark:text-gray-500">
                ${product.price}
              </span>
              <span className="text-[#FF3333] bg-[#FF3333]/10 dark:bg-[#FF3333]/20 text-[9px] md:text-xs px-1.5 md:px-2 py-0.5 rounded-full font-medium transition-colors">
                -{Math.round(product.discountPercentage)}%
              </span>
            </>
          )}
        </div>
      </Link>
    </div>
  );
}

// ---------------------------------------------------------------------------
// "use client"; // 👈 اضافه کردن use client چون از استور استفاده میکنیم
// import Image from "next/image";
// import Link from "next/link";
// import { Star, Heart } from "lucide-react"; // 👈 ایمپورت Heart
// import { Product } from "@/lib/types";
// import { useWishlistStore } from "@/store/wishlistStore"; // 👈 ایمپورت استور

// export default function ProductCard({ product }: { product: Product }) {
//   const { toggleWishlist, isInWishlist } = useWishlistStore();
//   const isLiked = isInWishlist(product.id);

//   const hasDiscount = product.discountPercentage > 0;
//   const finalPrice = hasDiscount
//     ? Math.round(
//         product.price - (product.price * product.discountPercentage) / 100,
//       )
//     : product.price;

//   return (
//     <div className="w-full relative group">
//       <Link href={`/product/${product.id}`} className="block cursor-pointer">
//         <div className="relative bg-[#F0EEED] rounded-[16px] md:rounded-[20px] overflow-hidden mb-3 aspect-square">
//           <Image
//             src={product.thumbnail}
//             alt={product.title}
//             fill
//             sizes="(max-width: 768px) 50vw, 25vw"
//             className="object-contain p-2 md:p-4 group-hover:scale-105 transition-transform duration-300"
//           />

//           {/* 👇 آیکن قلب اینجا قرار میگیره 👇 */}
//           <button
//             onClick={(e) => {
//               e.preventDefault(); // جلوگیری از رفتن به صفحه محصول
//               toggleWishlist(product);
//             }}
//             className={`absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-sm transition-all duration-300 hover:scale-110 ${isLiked ? "text-red-500" : "text-gray-400 hover:text-black"}`}
//           >
//             <Heart size={18} fill={isLiked ? "currentColor" : "none"} />
//           </button>
//         </div>

//         <h3 className="font-bold text-xs md:text-base mb-1 truncate">
//           {product.title}
//         </h3>
//         <div className="flex items-center gap-1 mb-1.5">
//           <div className="flex text-[#FFC633]">
//             {[...Array(5)].map((_, i) => (
//               <Star
//                 key={i}
//                 size={12}
//                 className="md:w-3.5 md:h-3.5"
//                 fill={
//                   i < Math.round(product.rating || 5) ? "currentColor" : "none"
//                 }
//                 stroke="currentColor"
//               />
//             ))}
//           </div>
//           <span className="text-[10px] md:text-xs text-gray-500">
//             {product.rating || 5.0}/5
//           </span>
//         </div>

//         <div className="flex items-center gap-1.5 md:gap-2">
//           <span className="font-bold text-sm md:text-xl">${finalPrice}</span>
//           {hasDiscount && (
//             <>
//               <span className="text-gray-400 line-through text-[10px] md:text-sm">
//                 ${product.price}
//               </span>
//               <span className="text-[#FF3333] bg-[#FF3333]/10 text-[9px] md:text-xs px-1.5 md:px-2 py-0.5 rounded-full font-medium">
//                 -{Math.round(product.discountPercentage)}%
//               </span>
//             </>
//           )}
//         </div>
//       </Link>
//     </div>
//   );
// }

// ------------------------------------------------------
// import Image from "next/image";
// import Link from "next/link";
// import { Star } from "lucide-react";
// import { Product } from "@/lib/types";

// export default function ProductCard({ product }: { product: Product }) {
//   const hasDiscount = product.discountPercentage > 0;
//   const finalPrice = hasDiscount
//     ? Math.round(product.price - (product.price * product.discountPercentage) / 100)
//     : product.price;

//   return (
//     <div className="w-full">
//       {/* <Link href={`/shop`} className="group block"> */}
//       <Link href={`/product/${product.id}`} className="group block">
//         <div className="relative bg-[#F0EEED] rounded-[16px] md:rounded-[20px] overflow-hidden mb-3 aspect-square">
//           <Image
//             src={product.thumbnail}
//             alt={product.title}
//             fill
//             sizes="(max-width: 768px) 50vw, 25vw"
//             className="object-contain p-2 md:p-4 group-hover:scale-105 transition-transform duration-300"
//           />
//         </div>
//         <h3 className="font-bold text-xs md:text-base mb-1 truncate">{product.title}</h3>
//         <div className="flex items-center gap-1 mb-1.5">
//           <div className="flex text-[#FFC633]">
//             {[...Array(5)].map((_, i) => (
//               <Star key={i} size={12} className="md:w-3.5 md:h-3.5" fill={i < Math.round(product.rating || 5) ? "currentColor" : "none"} stroke="currentColor" />
//             ))}
//           </div>
//           <span className="text-[10px] md:text-xs text-gray-500">{product.rating || 5.0}/5</span>
//         </div>

//         <div className="flex items-center gap-1.5 md:gap-2">
//           <span className="font-bold text-sm md:text-xl">${finalPrice}</span>
//           {hasDiscount && (
//             <>
//               <span className="text-gray-400 line-through text-[10px] md:text-sm">${product.price}</span>
//               <span className="text-[#FF3333] bg-[#FF3333]/10 text-[9px] md:text-xs px-1.5 md:px-2 py-0.5 rounded-full font-medium">
//                 -{Math.round(product.discountPercentage)}%
//               </span>
//             </>
//           )}
//         </div>
//       </Link>
//     </div>
//   );
// }

import Image from "next/image";
import Link from "next/link";
import { getProducts, getComments } from "@/lib/api";
import ProductCard from "@/components/ProductCard";
import AnimatedCard from "@/components/AnimatedCard";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

export default async function Home() {
  const newArrivals = await getProducts(4, 0);
  const topSelling = await getProducts(4, 4);
  const comments = await getComments(5, 10);

  return (
    <div className="w-full overflow-x-hidden">
      {/* ================= بخش ۱: HERO ================= */}
      <section className="w-full bg-[#F2F0F1] dark:bg-[#0A0A0A] relative transition-colors duration-300">
        <div className="hidden md:block relative w-full max-w-[1440px] mx-auto h-[663px] overflow-hidden">
          <Image
            src="/images/hero-image.png"
            alt="Hero Fashion"
            fill
            className="object-cover object-center z-0"
            priority
          />

          <div className="absolute inset-0 bg-black/40 hidden dark:block z-0 pointer-events-none transition-opacity duration-300"></div>

          <div className="absolute top-[220px] left-[1255px] w-[104px] h-[104px] z-20">
            <Image
              src="/images/Vector.png"
              alt="star"
              fill
              className="object-contain dark:invert"
            />
          </div>
          <div className="absolute top-[431px] left-[750px] w-[56px] h-[56px] z-20">
            <Image
              src="/images/Vectors.png"
              alt="star"
              fill
              className="object-contain dark:invert"
            />
          </div>

          <div className="relative z-10 h-full max-w-[1240px] mx-auto px-4 flex flex-col justify-center">
            <div className="w-[600px] text-left">
              <h1 className="text-[64px] leading-[1.1] font-black mb-6 uppercase tracking-tight text-black dark:text-gray-100 transition-colors">
                FIND CLOTHES <br /> THAT MATCHES <br /> YOUR STYLE
              </h1>
              <p className="text-gray-500 dark:text-gray-300 mb-8 max-w-[540px] text-base leading-relaxed transition-colors">
                Browse through our diverse range of meticulously crafted
                garments, designed to bring out your individuality and cater to
                your sense of style.
              </p>

              {/* 👇 دکمه اصلاح شده 👇 */}
              <Link
                href="/shop"
                className="bg-black dark:bg-gray-200 text-white dark:text-black px-14 py-4 rounded-full font-medium inline-flex items-center justify-center gap-2 hover:bg-gray-800 dark:hover:bg-gray-300 transition-colors"
              >
                Shop Now{" "}
                <Image
                  src="/images/arrow-down-bold 1.png"
                  alt="arrow"
                  width={20}
                  height={20}
                  className="dark:invert transition-all"
                />
              </Link>

              <div className="flex items-center justify-start gap-8 mt-14">
                <div>
                  <h2 className="text-[40px] font-bold text-black dark:text-gray-100 transition-colors">
                    200+
                  </h2>
                  {/* 👇 متن آمار اصلاح شده 👇 */}
                  <p className="text-sm text-gray-500 dark:text-gray-300 mt-1 transition-colors">
                    International Brands
                  </p>
                </div>
                <div className="w-[1px] h-12 bg-gray-300 dark:bg-gray-700 transition-colors"></div>
                <div>
                  <h2 className="text-[40px] font-bold text-black dark:text-gray-100 transition-colors">
                    2,000+
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-300 mt-1 transition-colors">
                    High-Quality Products
                  </p>
                </div>
                <div className="w-[1px] h-12 bg-gray-300 dark:bg-gray-700 transition-colors"></div>
                <div>
                  <h2 className="text-[40px] font-bold text-black dark:text-gray-100 transition-colors">
                    30,000+
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-300 mt-1 transition-colors">
                    Happy Customers
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* نمای موبایل */}
        <div className="md:hidden relative w-full h-[951px] overflow-hidden">
          <div className="relative z-10 pt-8 px-4 flex flex-col items-center text-center">
            <h1 className="text-[36px] leading-[1.1] font-black mb-3 uppercase tracking-tight text-black dark:text-gray-100 transition-colors">
              FIND CLOTHES <br /> THAT MATCHES <br /> YOUR STYLE
            </h1>
            <p className="text-gray-500 dark:text-gray-300 mb-5 max-w-[540px] text-xs leading-relaxed transition-colors">
              Browse through our diverse range of meticulously crafted garments,
              designed to bring out your individuality and cater to your sense
              of style.
            </p>

            {/* 👇 دکمه موبایل اصلاح شده 👇 */}
            <Link
              href="/shop"
              className="bg-black dark:bg-gray-200 text-white dark:text-black w-full text-center px-14 py-3.5 rounded-full font-medium inline-flex items-center justify-center gap-2 hover:bg-gray-800 dark:hover:bg-gray-300 transition-colors"
            >
              Shop Now{" "}
              <Image
                src="/images/arrow-down-bold 1.png"
                alt="arrow"
                width={18}
                height={18}
                className="dark:invert transition-all"
              />
            </Link>

            <div className="flex flex-wrap justify-center gap-x-4 gap-y-4 mt-6 w-full">
              <div className="w-[45%] text-center">
                <h2 className="text-2xl font-bold text-black dark:text-gray-100 transition-colors">
                  200+
                </h2>
                <p className="text-[10px] text-gray-500 dark:text-gray-300 mt-1 transition-colors">
                  International Brands
                </p>
              </div>
              <div className="w-[45%] text-center">
                <h2 className="text-2xl font-bold text-black dark:text-gray-100 transition-colors">
                  2,000+
                </h2>
                <p className="text-[10px] text-gray-500 dark:text-gray-300 mt-1 transition-colors">
                  High-Quality Products
                </p>
              </div>
              <div className="w-full mt-2 text-center">
                <h2 className="text-2xl font-bold text-black dark:text-gray-100 transition-colors">
                  30,000+
                </h2>
                <p className="text-[10px] text-gray-500 dark:text-gray-300 mt-1 transition-colors">
                  Happy Customers
                </p>
              </div>
            </div>
          </div>

          <div className="absolute top-[503px] left-1/2 -translate-x-1/2 w-[390px] h-[448px] z-0">
            <Image
              src="/images/Rectangle 2.png"
              alt="Hero Mobile"
              fill
              className="object-contain object-bottom"
            />
            <div className="absolute inset-0 bg-black/40 hidden dark:block z-0 pointer-events-none transition-opacity duration-300"></div>
          </div>
          <div className="absolute top-[543px] left-[293px] w-[76px] h-[76px] z-20">
            <Image
              src="/images/Vector.png"
              alt="star"
              fill
              className="object-contain dark:invert"
            />
          </div>
          <div className="absolute top-[640px] left-[27px] w-[44px] h-[44px] z-20">
            <Image
              src="/images/Vectors.png"
              alt="star"
              fill
              className="object-contain dark:invert"
            />
          </div>
        </div>

        {/* نوار برندها */}
        <div className="bg-black dark:bg-[#1A1A1A] py-5 md:py-10 w-full relative z-30 transition-colors">
          <div className="max-w-[1240px] mx-auto px-4 md:px-0 flex flex-wrap justify-center md:justify-between items-center gap-x-6 gap-y-4 md:gap-8">
            <h2 className="text-white text-xl md:text-[32px] font-serif font-bold tracking-widest">
              VERSACE
            </h2>
            <h2 className="text-white text-xl md:text-[32px] font-serif italic">
              ZARA
            </h2>
            <h2 className="text-white text-xl md:text-[32px] font-serif font-bold">
              GUCCI
            </h2>
            <h2 className="text-white text-xl md:text-[32px] font-serif font-bold tracking-widest">
              PRADA
            </h2>
            <h2 className="text-white text-xl md:text-[32px] font-serif">
              Calvin Klein
            </h2>
          </div>
        </div>
      </section>
      {/* ================= بخش ۲: NEW ARRIVALS ================= */}
      <section className="max-w-[1240px] mx-auto px-4 md:px-0 py-16 md:py-24 border-b border-gray-200 dark:border-gray-800 transition-colors">
        <h2 className="text-3xl md:text-[48px] font-black text-center mb-8 md:mb-16 uppercase text-black dark:text-gray-100 transition-colors">
          NEW ARRIVALS
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {newArrivals.map((product: any, index: number) => (
            <AnimatedCard key={product.id} index={index}>
              <ProductCard product={product} />
            </AnimatedCard>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/shop"
            className="border border-gray-300 dark:border-gray-700 text-black dark:text-gray-100 px-14 py-3.5 rounded-full font-medium text-base hover:bg-gray-50 dark:hover:bg-[#1A1A1A] transition-colors inline-block w-full md:w-auto"
          >
            View All
          </Link>
        </div>
      </section>

      {/* ================= بخش ۳: TOP SELLING ================= */}
      <section className="max-w-[1240px] mx-auto px-4 md:px-0 py-16 md:py-24 border-b border-gray-200 dark:border-gray-800 transition-colors">
        <h2 className="text-3xl md:text-[48px] font-black text-center mb-8 md:mb-16 uppercase text-black dark:text-gray-100 transition-colors">
          TOP SELLING
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {topSelling.map((product: any, index: number) => (
            <AnimatedCard key={product.id} index={index}>
              <ProductCard product={product} />
            </AnimatedCard>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/shop"
            className="border border-gray-300 dark:border-gray-700 text-black dark:text-gray-100 px-14 py-3.5 rounded-full font-medium text-base hover:bg-gray-50 dark:hover:bg-[#1A1A1A] transition-colors inline-block w-full md:w-auto"
          >
            View All
          </Link>
        </div>
      </section>

      {/* ================= بخش ۴: DRESS STYLE ================= */}
      <section className="max-w-[1240px] mx-auto px-4 md:px-0 py-12 md:py-16">
        <div className="bg-[#F0F0F0] dark:bg-[#0A0A0A] rounded-[20px] md:rounded-[40px] p-6 md:p-16 transition-colors duration-300">
          <h2 className="text-3xl md:text-[48px] font-black text-center mb-8 md:mb-14 uppercase text-black dark:text-gray-100 transition-colors">
            BROWSE BY DRESS STYLE
          </h2>

          <div className="relative w-full rounded-[20px] overflow-hidden">
            <Image
              src="/images/dress-style.png"
              alt="Browse by Dress Style"
              width={1240}
              height={600}
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-black/30 hidden dark:block pointer-events-none transition-opacity duration-300"></div>
          </div>
        </div>
      </section>

      {/* ================= بخش ۵: HAPPY CUSTOMERS ================= */}
      <section className="max-w-[1240px] mx-auto px-4 md:px-0 py-12 md:py-20 overflow-hidden">
        <div className="flex justify-between items-center mb-8 md:mb-10">
          <h2 className="text-3xl md:text-[48px] font-black uppercase leading-tight text-black dark:text-gray-100 transition-colors">
            OUR HAPPY <br className="md:hidden" /> CUSTOMERS
          </h2>
          <div className="flex gap-2 text-black dark:text-gray-200 transition-colors">
            <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-[#1A1A1A] transition">
              <ArrowLeft
                size={20}
                className="md:w-6 md:h-6"
                strokeWidth={1.5}
              />
            </button>
            <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-[#1A1A1A] transition">
              <ArrowRight
                size={20}
                className="md:w-6 md:h-6"
                strokeWidth={1.5}
              />
            </button>
          </div>
        </div>

        <div className="flex gap-4 md:gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
          {comments.map((comment: any) => (
            <div
              key={comment.id}
              className="min-w-[280px] md:min-w-[400px] snap-start border border-gray-200 dark:border-gray-800 rounded-[20px] p-5 md:p-8 transition-colors"
            >
              <div className="flex text-[#FFC633] mb-3">
                {[...Array(5)].map((_, idx) => (
                  <svg
                    key={idx}
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                  </svg>
                ))}
              </div>
              <h3 className="font-bold text-base md:text-lg mb-2 flex items-center gap-2 text-black dark:text-gray-100 transition-colors">
                {comment.user.username}
                <span className="bg-green-500 text-white rounded-full p-0.5">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </span>
              </h3>
              <p className="text-gray-500 dark:text-gray-300 text-sm md:text-base leading-relaxed line-clamp-4 transition-colors">
                "{comment.body}"
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// -----------------------------------!!!!!!!!!!!!

// import Image from "next/image";
// import Link from "next/link";
// import { getProducts, getComments } from "@/lib/api";
// import ProductCard from "@/components/ProductCard";
// import AnimatedCard from "@/components/AnimatedCard";
// import { ArrowLeft, ArrowRight, Star } from "lucide-react";

// export default async function Home() {
//   const newArrivals = await getProducts(4, 0);
//   const topSelling = await getProducts(4, 4);
//   const comments = await getComments(5, 10);

//   return (
//     <div className="w-full overflow-x-hidden">
//       {/* ================= بخش ۱: HERO ================= */}
//       <section className="w-full bg-[#F2F0F1] dark:bg-[#0A0A0A] relative transition-colors duration-300">
//         <div className="hidden md:block relative w-full max-w-[1440px] mx-auto h-[663px] overflow-hidden">
//           {/* عکس هیرو */}
//           <Image
//             src="/images/hero-image.png"
//             alt="Hero Fashion"
//             fill
//             className="object-cover object-center z-0"
//             priority
//           />

//           {/* 👇 لایه مشکی نیمه‌شفاف که فقط در تم تاریک روی عکس قرار می‌گیرد 👇 */}
//           <div className="absolute inset-0 bg-black/40 hidden dark:block z-0 pointer-events-none transition-opacity duration-300"></div>

//           <div className="absolute top-[220px] left-[1255px] w-[104px] h-[104px] z-20">
//             <Image
//               src="/images/Vector.png"
//               alt="star"
//               fill
//               className="object-contain dark:invert"
//             />
//           </div>
//           <div className="absolute top-[431px] left-[750px] w-[56px] h-[56px] z-20">
//             <Image
//               src="/images/Vectors.png"
//               alt="star"
//               fill
//               className="object-contain dark:invert"
//             />
//           </div>

//           <div className="relative z-10 h-full max-w-[1240px] mx-auto px-4 flex flex-col justify-center">
//             <div className="w-[600px] text-left">
//               {/* 👇 رنگ متن‌ها در تم تاریک به خاکستری روشن (نرم‌تر) تغییر کرد 👇 */}
//               <h1 className="text-[64px] leading-[1.1] font-black mb-6 uppercase tracking-tight text-black dark:text-gray-100 transition-colors">
//                 FIND CLOTHES <br /> THAT MATCHES <br /> YOUR STYLE
//               </h1>
//               <p className="text-gray-500 dark:text-gray-300 mb-8 max-w-[540px] text-base leading-relaxed transition-colors">
//                 Browse through our diverse range of meticulously crafted
//                 garments, designed to bring out your individuality and cater to
//                 your sense of style.
//               </p>
//               <Link
//                 href="/shop"
//                 className="bg-black dark:bg-gray-100 text-white dark:text-black px-14 py-4 rounded-full font-medium inline-flex items-center justify-center gap-2 hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
//               >
//                 Shop Now{" "}
//                 <Image
//                   src="/images/arrow-down-bold 1.png"
//                   alt="arrow"
//                   width={20}
//                   height={20}
//                   className="dark:invert transition-all"
//                 />
//               </Link>

//               <div className="flex items-center justify-start gap-8 mt-14">
//                 <div>
//                   <h2 className="text-[40px] font-bold text-black dark:text-gray-100 transition-colors">
//                     200+
//                   </h2>
//                   <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 transition-colors">
//                     International Brands
//                   </p>
//                 </div>
//                 <div className="w-[1px] h-12 bg-gray-300 dark:bg-gray-700 transition-colors"></div>
//                 <div>
//                   <h2 className="text-[40px] font-bold text-black dark:text-gray-100 transition-colors">
//                     2,000+
//                   </h2>
//                   <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 transition-colors">
//                     High-Quality Products
//                   </p>
//                 </div>
//                 <div className="w-[1px] h-12 bg-gray-300 dark:bg-gray-700 transition-colors"></div>
//                 <div>
//                   <h2 className="text-[40px] font-bold text-black dark:text-gray-100 transition-colors">
//                     30,000+
//                   </h2>
//                   <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 transition-colors">
//                     Happy Customers
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//         {/* نمای موبایل */}
//         <div className="md:hidden relative w-full h-[951px] overflow-hidden">
//           <div className="relative z-10 pt-8 px-4 flex flex-col items-center text-center">
//             <h1 className="text-[36px] leading-[1.1] font-black mb-3 uppercase tracking-tight text-black dark:text-gray-100 transition-colors">
//               FIND CLOTHES <br /> THAT MATCHES <br /> YOUR STYLE
//             </h1>
//             <p className="text-gray-500 dark:text-gray-300 mb-5 max-w-[540px] text-xs leading-relaxed transition-colors">
//               Browse through our diverse range of meticulously crafted garments,
//               designed to bring out your individuality and cater to your sense
//               of style.
//             </p>
//             <Link
//               href="/shop"
//               className="bg-black dark:bg-gray-100 text-white dark:text-black w-full text-center px-14 py-3.5 rounded-full font-medium inline-flex items-center justify-center gap-2 hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
//             >
//               Shop Now{" "}
//               <Image
//                 src="/images/arrow-down-bold 1.png"
//                 alt="arrow"
//                 width={18}
//                 height={18}
//                 className="dark:invert transition-all"
//               />
//             </Link>
//             <div className="flex flex-wrap justify-center gap-x-4 gap-y-4 mt-6 w-full">
//               <div className="w-[45%] text-center">
//                 <h2 className="text-2xl font-bold text-black dark:text-gray-100 transition-colors">
//                   200+
//                 </h2>
//                 <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-1 transition-colors">
//                   International Brands
//                 </p>
//               </div>
//               <div className="w-[45%] text-center">
//                 <h2 className="text-2xl font-bold text-black dark:text-gray-100 transition-colors">
//                   2,000+
//                 </h2>
//                 <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-1 transition-colors">
//                   High-Quality Products
//                 </p>
//               </div>
//               <div className="w-full mt-2 text-center">
//                 <h2 className="text-2xl font-bold text-black dark:text-gray-100 transition-colors">
//                   30,000+
//                 </h2>
//                 <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-1 transition-colors">
//                   Happy Customers
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div className="absolute top-[503px] left-1/2 -translate-x-1/2 w-[390px] h-[448px] z-0">
//             <Image
//               src="/images/Rectangle2.png"
//               alt="Hero Mobile"
//               fill
//               className="object-contain object-bottom"
//             />
//             {/* 👇 لایه تاریک برای موبایل 👇 */}
//             <div className="absolute inset-0 bg-black/40 hidden dark:block z-0 pointer-events-none transition-opacity duration-300"></div>
//           </div>
//           <div className="absolute top-[543px] left-[293px] w-[76px] h-[76px] z-20">
//             <Image
//               src="/images/Vector.png"
//               alt="star"
//               fill
//               className="object-contain dark:invert"
//             />
//           </div>
//           <div className="absolute top-[640px] left-[27px] w-[44px] h-[44px] z-20">
//             <Image
//               src="/images/Vectors.png"
//               alt="star"
//               fill
//               className="object-contain dark:invert"
//             />
//           </div>
//         </div>

//         {/* نوار برندها */}
//         <div className="bg-black dark:bg-[#1A1A1A] py-5 md:py-10 w-full relative z-30 transition-colors">
//           <div className="max-w-[1240px] mx-auto px-4 md:px-0 flex flex-wrap justify-center md:justify-between items-center gap-x-6 gap-y-4 md:gap-8">
//             <h2 className="text-white text-xl md:text-[32px] font-serif font-bold tracking-widest">
//               VERSACE
//             </h2>
//             <h2 className="text-white text-xl md:text-[32px] font-serif italic">
//               ZARA
//             </h2>
//             <h2 className="text-white text-xl md:text-[32px] font-serif font-bold">
//               GUCCI
//             </h2>
//             <h2 className="text-white text-xl md:text-[32px] font-serif font-bold tracking-widest">
//               PRADA
//             </h2>
//             <h2 className="text-white text-xl md:text-[32px] font-serif">
//               Calvin Klein
//             </h2>
//           </div>
//         </div>
//       </section>

//       {/* ================= بخش ۲: NEW ARRIVALS ================= */}
//       <section className="max-w-[1240px] mx-auto px-4 md:px-0 py-16 md:py-24 border-b border-gray-200 dark:border-gray-800 transition-colors">
//         <h2 className="text-3xl md:text-[48px] font-black text-center mb-8 md:mb-16 uppercase text-black dark:text-gray-100 transition-colors">
//           NEW ARRIVALS
//         </h2>
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
//           {newArrivals.map((product: any, index: number) => (
//             <AnimatedCard key={product.id} index={index}>
//               <ProductCard product={product} />
//             </AnimatedCard>
//           ))}
//         </div>
//         <div className="mt-10 text-center">
//           <Link
//             href="/shop"
//             className="border border-gray-300 dark:border-gray-700 text-black dark:text-gray-100 px-14 py-3.5 rounded-full font-medium text-base hover:bg-gray-50 dark:hover:bg-[#1A1A1A] transition-colors inline-block w-full md:w-auto"
//           >
//             View All
//           </Link>
//         </div>
//       </section>

//       {/* ================= بخش ۳: TOP SELLING ================= */}
//       <section className="max-w-[1240px] mx-auto px-4 md:px-0 py-16 md:py-24 border-b border-gray-200 dark:border-gray-800 transition-colors">
//         <h2 className="text-3xl md:text-[48px] font-black text-center mb-8 md:mb-16 uppercase text-black dark:text-gray-100 transition-colors">
//           TOP SELLING
//         </h2>
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
//           {topSelling.map((product: any, index: number) => (
//             <AnimatedCard key={product.id} index={index}>
//               <ProductCard product={product} />
//             </AnimatedCard>
//           ))}
//         </div>
//         <div className="mt-10 text-center">
//           <Link
//             href="/shop"
//             className="border border-gray-300 dark:border-gray-700 text-black dark:text-gray-100 px-14 py-3.5 rounded-full font-medium text-base hover:bg-gray-50 dark:hover:bg-[#1A1A1A] transition-colors inline-block w-full md:w-auto"
//           >
//             View All
//           </Link>
//         </div>
//       </section>

//       {/* ================= بخش ۴: DRESS STYLE ================= */}
//       <section className="max-w-[1240px] mx-auto px-4 md:px-0 py-12 md:py-16">
//         <div className="bg-[#F0F0F0] dark:bg-[#0A0A0A] rounded-[20px] md:rounded-[40px] p-6 md:p-16 transition-colors duration-300">
//           <h2 className="text-3xl md:text-[48px] font-black text-center mb-8 md:mb-14 uppercase text-black dark:text-gray-100 transition-colors">
//             BROWSE BY DRESS STYLE
//           </h2>

//           <div className="relative w-full rounded-[20px] overflow-hidden">
//             <Image
//               src="/images/dress-style.png"
//               alt="Browse by Dress Style"
//               width={1240}
//               height={600}
//               className="w-full h-auto object-cover"
//             />
//             {/* 👇 لایه تاریک برای عکس بزرگ پایین صفحه 👇 */}
//             <div className="absolute inset-0 bg-black/30 hidden dark:block pointer-events-none transition-opacity duration-300"></div>
//           </div>
//         </div>
//       </section>

//       {/* ================= بخش ۵: HAPPY CUSTOMERS ================= */}
//       <section className="max-w-[1240px] mx-auto px-4 md:px-0 py-12 md:py-20 overflow-hidden">
//         <div className="flex justify-between items-center mb-8 md:mb-10">
//           <h2 className="text-3xl md:text-[48px] font-black uppercase leading-tight text-black dark:text-gray-100 transition-colors">
//             OUR HAPPY <br className="md:hidden" /> CUSTOMERS
//           </h2>
//           <div className="flex gap-2 text-black dark:text-gray-200 transition-colors">
//             <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-[#1A1A1A] transition">
//               <ArrowLeft
//                 size={20}
//                 className="md:w-6 md:h-6"
//                 strokeWidth={1.5}
//               />
//             </button>
//             <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-[#1A1A1A] transition">
//               <ArrowRight
//                 size={20}
//                 className="md:w-6 md:h-6"
//                 strokeWidth={1.5}
//               />
//             </button>
//           </div>
//         </div>

//         <div className="flex gap-4 md:gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
//           {comments.map((comment: any) => (
//             <div
//               key={comment.id}
//               className="min-w-[280px] md:min-w-[400px] snap-start border border-gray-200 dark:border-gray-800 rounded-[20px] p-5 md:p-8 transition-colors"
//             >
//               <div className="flex text-[#FFC633] mb-3">
//                 {[...Array(5)].map((_, idx) => (
//                   <svg
//                     key={idx}
//                     width="18"
//                     height="18"
//                     viewBox="0 0 24 24"
//                     fill="currentColor"
//                     xmlns="http://www.w3.org/2000/svg"
//                   >
//                     <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
//                   </svg>
//                 ))}
//               </div>
//               <h3 className="font-bold text-base md:text-lg mb-2 flex items-center gap-2 text-black dark:text-gray-100 transition-colors">
//                 {comment.user.username}
//                 <span className="bg-green-500 text-white rounded-full p-0.5">
//                   <svg
//                     width="12"
//                     height="12"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="4"
//                   >
//                     <polyline points="20 6 9 17 4 12"></polyline>
//                   </svg>
//                 </span>
//               </h3>
//               <p className="text-gray-500 dark:text-gray-300 text-sm md:text-base leading-relaxed line-clamp-4 transition-colors">
//                 "{comment.body}"
//               </p>
//             </div>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// }

// todo ----------------------------------------------------------
// import Image from "next/image";
// import Link from "next/link";
// import { getProducts, getComments } from "@/lib/api";
// import ProductCard from "@/components/ProductCard";
// import AnimatedCard from "@/components/AnimatedCard"; // 👈 ایمپورت انیمیشن
// import { ArrowLeft, ArrowRight, Star } from "lucide-react";

// export default async function Home() {
//   // گرفتن دیتا از API
//   const newArrivals = await getProducts(4, 0);
//   const topSelling = await getProducts(4, 4);
//   const comments = await getComments(5, 10);

//   return (
//     <div className="w-full overflow-x-hidden">
//       {/* ================= بخش ۱: HERO ================= */}
//       <section className="w-full bg-[#F2F0F1] dark:bg-[#0A0A0A] relative transition-colors">
//         <div className="hidden md:block relative w-full max-w-[1440px] mx-auto h-[663px] overflow-hidden">
//           <Image
//             src="/images/hero-image.png"
//             alt="Hero Fashion"
//             fill
//             className="object-cover object-center z-0"
//             priority
//           />
//           <div className="absolute top-[220px] left-[1255px] w-[104px] h-[104px] z-20">
//             <Image
//               src="/images/Vector.png"
//               alt="star"
//               fill
//               className="object-contain"
//             />
//           </div>
//           <div className="absolute top-[431px] left-[750px] w-[56px] h-[56px] z-20">
//             <Image
//               src="/images/Vectors.png"
//               alt="star"
//               fill
//               className="object-contain"
//             />
//           </div>
//           <div className="relative z-10 h-full max-w-[1240px] mx-auto px-4 flex flex-col justify-center">
//             <div className="w-[600px] text-left">
//               <h1 className="text-[64px] leading-[1.1] font-black mb-6 uppercase tracking-tight text-black dark:text-white">
//                 FIND CLOTHES <br /> THAT MATCHES <br /> YOUR STYLE
//               </h1>
//               <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-[540px] text-base leading-relaxed">
//                 Browse through our diverse range of meticulously crafted
//                 garments, designed to bring out your individuality and cater to
//                 your sense of style.
//               </p>
//               <Link
//                 href="/shop"
//                 className="bg-black dark:bg-white text-white dark:text-black px-14 py-4 rounded-full font-medium inline-flex items-center justify-center gap-2 hover:bg-gray-800 dark:hover:bg-gray-200 transition"
//               >
//                 Shop Now{" "}
//                 <Image
//                   src="/images/arrow-down-bold 1.png"
//                   alt="arrow"
//                   width={20}
//                   height={20}
//                   className="dark:invert"
//                 />
//               </Link>
//               <div className="flex items-center justify-start gap-8 mt-14">
//                 <div>
//                   <h2 className="text-[40px] font-bold text-black dark:text-white">
//                     200+
//                   </h2>
//                   <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
//                     International Brands
//                   </p>
//                 </div>
//                 <div className="w-[1px] h-12 bg-gray-300 dark:bg-gray-700"></div>
//                 <div>
//                   <h2 className="text-[40px] font-bold text-black dark:text-white">
//                     2,000+
//                   </h2>
//                   <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
//                     High-Quality Products
//                   </p>
//                 </div>
//                 <div className="w-[1px] h-12 bg-gray-300 dark:bg-gray-700"></div>
//                 <div>
//                   <h2 className="text-[40px] font-bold text-black dark:text-white">
//                     30,000+
//                   </h2>
//                   <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
//                     Happy Customers
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* نمای موبایل */}
//         <div className="md:hidden relative w-full h-[951px] overflow-hidden">
//           <div className="relative z-10 pt-8 px-4 flex flex-col items-center text-center">
//             <h1 className="text-[36px] leading-[1.1] font-black mb-3 uppercase tracking-tight text-black dark:text-white">
//               FIND CLOTHES <br /> THAT MATCHES <br /> YOUR STYLE
//             </h1>
//             <p className="text-gray-500 dark:text-gray-400 mb-5 max-w-[540px] text-xs leading-relaxed">
//               Browse through our diverse range of meticulously crafted garments,
//               designed to bring out your individuality and cater to your sense
//               of style.
//             </p>
//             <Link
//               href="/shop"
//               className="bg-black dark:bg-white text-white dark:text-black w-full text-center px-14 py-3.5 rounded-full font-medium inline-flex items-center justify-center gap-2 hover:bg-gray-800 dark:hover:bg-gray-200 transition"
//             >
//               Shop Now{" "}
//               <Image
//                 src="/images/arrow-down-bold 1.png"
//                 alt="arrow"
//                 width={18}
//                 height={18}
//                 className="dark:invert"
//               />
//             </Link>
//             <div className="flex flex-wrap justify-center gap-x-4 gap-y-4 mt-6 w-full">
//               <div className="w-[45%] text-center">
//                 <h2 className="text-2xl font-bold text-black dark:text-white">
//                   200+
//                 </h2>
//                 <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-1">
//                   International Brands
//                 </p>
//               </div>
//               <div className="w-[45%] text-center">
//                 <h2 className="text-2xl font-bold text-black dark:text-white">
//                   2,000+
//                 </h2>
//                 <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-1">
//                   High-Quality Products
//                 </p>
//               </div>
//               <div className="w-full mt-2 text-center">
//                 <h2 className="text-2xl font-bold text-black dark:text-white">
//                   30,000+
//                 </h2>
//                 <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-1">
//                   Happy Customers
//                 </p>
//               </div>
//             </div>
//           </div>
//           <div className="absolute top-[503px] left-1/2 -translate-x-1/2 w-[390px] h-[448px] z-0">
//             <Image
//               src="/images/Rectangle2.png"
//               alt="Hero Mobile"
//               fill
//               className="object-contain object-bottom"
//             />
//           </div>
//           <div className="absolute top-[543px] left-[293px] w-[76px] h-[76px] z-20">
//             <Image
//               src="/images/Vector.png"
//               alt="star"
//               fill
//               className="object-contain"
//             />
//           </div>
//           <div className="absolute top-[640px] left-[27px] w-[44px] h-[44px] z-20">
//             <Image
//               src="/images/Vectors.png"
//               alt="star"
//               fill
//               className="object-contain"
//             />
//           </div>
//         </div>

//         <div className="bg-black dark:bg-[#1A1A1A] py-5 md:py-10 w-full relative z-30 transition-colors">
//           <div className="max-w-[1240px] mx-auto px-4 md:px-0 flex flex-wrap justify-center md:justify-between items-center gap-x-6 gap-y-4 md:gap-8">
//             <h2 className="text-white text-xl md:text-[32px] font-serif font-bold tracking-widest">
//               VERSACE
//             </h2>
//             <h2 className="text-white text-xl md:text-[32px] font-serif italic">
//               ZARA
//             </h2>
//             <h2 className="text-white text-xl md:text-[32px] font-serif font-bold">
//               GUCCI
//             </h2>
//             <h2 className="text-white text-xl md:text-[32px] font-serif font-bold tracking-widest">
//               PRADA
//             </h2>
//             <h2 className="text-white text-xl md:text-[32px] font-serif">
//               Calvin Klein
//             </h2>
//           </div>
//         </div>
//       </section>

//       {/* ================= بخش ۲: NEW ARRIVALS ================= */}
//       <section className="max-w-[1240px] mx-auto px-4 md:px-0 py-16 md:py-24 border-b border-gray-200 dark:border-gray-800 transition-colors">
//         <h2 className="text-3xl md:text-[48px] font-black text-center mb-8 md:mb-16 uppercase text-black dark:text-white">
//           NEW ARRIVALS
//         </h2>

//         {/* 👇 اعمال انیمیشن به کارت‌ها 👇 */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
//           {newArrivals.map((product: any, index: number) => (
//             <AnimatedCard key={product.id} index={index}>
//               <ProductCard product={product} />
//             </AnimatedCard>
//           ))}
//         </div>

//         <div className="mt-10 text-center">
//           <Link
//             href="/shop"
//             className="border border-gray-300 dark:border-gray-700 text-black dark:text-white px-14 py-3.5 rounded-full font-medium text-base hover:bg-gray-50 dark:hover:bg-[#1A1A1A] transition inline-block w-full md:w-auto"
//           >
//             View All
//           </Link>
//         </div>
//       </section>

//       {/* ================= بخش ۳: TOP SELLING ================= */}
//       <section className="max-w-[1240px] mx-auto px-4 md:px-0 py-16 md:py-24 border-b border-gray-200 dark:border-gray-800 transition-colors">
//         <h2 className="text-3xl md:text-[48px] font-black text-center mb-8 md:mb-16 uppercase text-black dark:text-white">
//           TOP SELLING
//         </h2>

//         {/* 👇 اعمال انیمیشن به کارت‌ها 👇 */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
//           {topSelling.map((product: any, index: number) => (
//             <AnimatedCard key={product.id} index={index}>
//               <ProductCard product={product} />
//             </AnimatedCard>
//           ))}
//         </div>

//         <div className="mt-10 text-center">
//           <Link
//             href="/shop"
//             className="border border-gray-300 dark:border-gray-700 text-black dark:text-white px-14 py-3.5 rounded-full font-medium text-base hover:bg-gray-50 dark:hover:bg-[#1A1A1A] transition inline-block w-full md:w-auto"
//           >
//             View All
//           </Link>
//         </div>
//       </section>

//       {/* ================= بخش ۴: DRESS STYLE ================= */}
//       <section className="max-w-[1240px] mx-auto px-4 md:px-0 py-12 md:py-16">
//         <div className="relative w-full rounded-[20px] md:rounded-[40px] overflow-hidden">
//           <Image
//             src="/images/dress-style.png"
//             alt="Browse by Dress Style"
//             width={1240}
//             height={600}
//             className="w-full h-auto object-cover"
//           />
//         </div>
//       </section>

//       {/* ================= بخش ۵: HAPPY CUSTOMERS ================= */}
//       <section className="max-w-[1240px] mx-auto px-4 md:px-0 py-12 md:py-20 overflow-hidden">
//         <div className="flex justify-between items-center mb-8 md:mb-10">
//           <h2 className="text-3xl md:text-[48px] font-black uppercase leading-tight text-black dark:text-white">
//             OUR HAPPY <br className="md:hidden" /> CUSTOMERS
//           </h2>
//           <div className="flex gap-2 text-black dark:text-white transition-colors">
//             <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-[#1A1A1A] transition">
//               <ArrowLeft
//                 size={20}
//                 className="md:w-6 md:h-6"
//                 strokeWidth={1.5}
//               />
//             </button>
//             <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-[#1A1A1A] transition">
//               <ArrowRight
//                 size={20}
//                 className="md:w-6 md:h-6"
//                 strokeWidth={1.5}
//               />
//             </button>
//           </div>
//         </div>

//         <div className="flex gap-4 md:gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
//           {comments.map((comment: any) => (
//             <div
//               key={comment.id}
//               className="min-w-[280px] md:min-w-[400px] snap-start border border-gray-200 dark:border-gray-800 rounded-[20px] p-5 md:p-8 transition-colors"
//             >
//               <div className="flex text-[#FFC633] mb-3">
//                 {[...Array(5)].map((_, idx) => (
//                   <svg
//                     key={idx}
//                     width="18"
//                     height="18"
//                     viewBox="0 0 24 24"
//                     fill="currentColor"
//                     xmlns="http://www.w3.org/2000/svg"
//                   >
//                     <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
//                   </svg>
//                 ))}
//               </div>
//               <h3 className="font-bold text-base md:text-lg mb-2 flex items-center gap-2 text-black dark:text-white">
//                 {comment.user.username}
//                 <span className="bg-green-500 text-white rounded-full p-0.5">
//                   <svg
//                     width="12"
//                     height="12"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="4"
//                   >
//                     <polyline points="20 6 9 17 4 12"></polyline>
//                   </svg>
//                 </span>
//               </h3>
//               <p className="text-gray-500 dark:text-gray-400 text-sm md:text-base leading-relaxed line-clamp-4">
//                 "{comment.body}"
//               </p>
//             </div>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// }

// !-----------------------------------------------   کپی صحفه اصلی + اعمال تم :
// import Image from "next/image";
// import Link from "next/link";
// import { getProducts, getComments } from "@/lib/api";
// import ProductCard from "@/components/ProductCard";
// import AnimatedCard from "@/components/AnimatedCard";
// export default async function Home() {
//   const newArrivals = await getProducts(4, 0);
//   const topSelling = await getProducts(4, 4);
//   const comments = await getComments(5, 10);

//   return (
//     <div className="w-full overflow-x-hidden transition-colors duration-300">
//       {/* ================= بخش ۱: HERO ================= */}
//       <section className="w-full bg-[#F2F0F1] dark:bg-[#0A0A0A] relative transition-colors duration-300">
//         {/* ---------- ۱. نمای دسکتاپ (Desktop) ---------- */}
//         <div className="hidden md:block relative w-full max-w-[1440px] mx-auto h-[663px] overflow-hidden">
//           {/* عکس پس‌زمینه */}
//           <Image
//             src="/images/hero-image.png"
//             alt="Hero Fashion"
//             fill
//             className="object-cover object-center z-0"
//             priority
//           />

//           {/* ستاره بزرگ (دسکتاپ) */}
//           <div className="absolute top-[220px] left-[1255px] w-[104px] h-[104px] z-20">
//             <Image
//               src="/images/Vector.png"
//               alt="star"
//               fill
//               className="object-contain"
//             />
//           </div>

//           {/* ستاره کوچیک (دسکتاپ) */}
//           <div className="absolute top-[431px] left-[750px] w-[56px] h-[56px] z-20">
//             <Image
//               src="/images/Vectors.png"
//               alt="star"
//               fill
//               className="object-contain"
//             />
//           </div>

//           {/* محتوای متنی دسکتاپ */}
//           <div className="relative z-10 h-full max-w-[1240px] mx-auto px-4 flex flex-col justify-center">
//             <div className="w-[600px] text-left">
//               <h1 className="text-[64px] leading-[1.1] font-black mb-6 uppercase tracking-tight text-black">
//                 FIND CLOTHES <br /> THAT MATCHES <br /> YOUR STYLE
//               </h1>
//               <p className="text-gray-500 mb-8 max-w-[540px] text-base leading-relaxed">
//                 Browse through our diverse range of meticulously crafted
//                 garments, designed to bring out your individuality and cater to
//                 your sense of style.
//               </p>
//               <Link
//                 href="/shop"
//                 className="bg-black text-white px-14 py-4 rounded-full font-medium inline-flex items-center justify-center gap-2 hover:bg-gray-800 transition"
//               >
//                 Shop Now
//                 <Image
//                   src="/images/arrow-down-bold 1.png"
//                   alt="arrow"
//                   width={20}
//                   height={20}
//                   className="invert"
//                 />
//               </Link>

//               <div className="flex items-center justify-start gap-8 mt-14">
//                 <div>
//                   <h2 className="text-[40px] font-bold text-black">200+</h2>
//                   <p className="text-sm text-gray-500 mt-1 whitespace-nowrap">
//                     International Brands
//                   </p>
//                 </div>
//                 <div className="w-[1px] h-12 bg-gray-300"></div>
//                 <div>
//                   <h2 className="text-[40px] font-bold text-black">2,000+</h2>
//                   <p className="text-sm text-gray-500 mt-1 whitespace-nowrap">
//                     High-Quality Products
//                   </p>
//                 </div>
//                 <div className="w-[1px] h-12 bg-gray-300"></div>
//                 <div>
//                   <h2 className="text-[40px] font-bold text-black">30,000+</h2>
//                   <p className="text-sm text-gray-500 mt-1 whitespace-nowrap">
//                     Happy Customers
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ---------- ۲. نمای موبایل (Mobile) - دقیقاً مثل فیگما ---------- */}
//         <div className="md:hidden relative w-full h-[951px] overflow-hidden">
//           {/* محتوای متنی بالای صفحه */}
//           <div className="relative z-10 pt-8 px-4 flex flex-col items-center text-center">
//             <h1 className="text-[36px] leading-[1.1] font-black mb-3 uppercase tracking-tight text-black">
//               FIND CLOTHES <br /> THAT MATCHES <br /> YOUR STYLE
//             </h1>
//             <p className="text-gray-500 mb-5 max-w-[540px] text-xs leading-relaxed">
//               Browse through our diverse range of meticulously crafted garments,
//               designed to bring out your individuality and cater to your sense
//               of style.
//             </p>
//             <Link
//               href="/shop"
//               className="bg-black text-white w-full text-center px-14 py-3.5 rounded-full font-medium inline-flex items-center justify-center gap-2 hover:bg-gray-800 transition"
//             >
//               Shop Now
//               <Image
//                 src="/images/arrow-down-bold 1.png"
//                 alt="arrow"
//                 width={18}
//                 height={18}
//                 className="invert"
//               />
//             </Link>

//             <div className="flex flex-wrap justify-center gap-x-4 gap-y-4 mt-6 w-full">
//               <div className="w-[45%] text-center">
//                 <h2 className="text-2xl font-bold text-black">200+</h2>
//                 <p className="text-[10px] text-gray-500 mt-1">
//                   International Brands
//                 </p>
//               </div>
//               <div className="w-[45%] text-center">
//                 <h2 className="text-2xl font-bold text-black">2,000+</h2>
//                 <p className="text-[10px] text-gray-500 mt-1">
//                   High-Quality Products
//                 </p>
//               </div>
//               <div className="w-full mt-2 text-center">
//                 <h2 className="text-2xl font-bold text-black">30,000+</h2>
//                 <p className="text-[10px] text-gray-500 mt-1">
//                   Happy Customers
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* عکس زن و مرد در موبایل (دقیقا با عکس جدید و مشخصات شما) */}
//           <div className="absolute top-[503px] left-1/2 -translate-x-1/2 w-[390px] h-[448px] z-0">
//             <Image
//               src="/images/Rectangle 2.png"
//               alt="Hero Mobile"
//               fill
//               className="object-contain object-bottom"
//             />
//           </div>

//           {/* ستاره بزرگ در موبایل (مشخصات شما) */}
//           <div className="absolute top-[543px] left-[293px] w-[76px] h-[76px] z-20">
//             <Image
//               src="/images/Vector.png"
//               alt="star"
//               fill
//               className="object-contain"
//             />
//           </div>

//           {/* ستاره کوچیک در موبایل (مشخصات شما) */}
//           <div className="absolute top-[640px] left-[27px] w-[44px] h-[44px] z-20">
//             <Image
//               src="/images/Vectors.png"
//               alt="star"
//               fill
//               className="object-contain"
//             />
//           </div>
//         </div>

//         {/* ---------- ۳. نوار برندها (در موبایل بعد از عکس قرار می‌گیره) ---------- */}
//         <div className="bg-black dark:bg-[#1A1A1A] py-5 md:py-10 w-full relative z-30">
//           <div className="max-w-[1240px] mx-auto px-4 md:px-0 flex flex-wrap justify-center md:justify-between items-center gap-x-6 gap-y-4 md:gap-8">
//             <h2 className="text-white text-xl md:text-[32px] font-serif font-bold tracking-widest">
//               VERSACE
//             </h2>
//             <h2 className="text-white text-xl md:text-[32px] font-serif italic">
//               ZARA
//             </h2>
//             <h2 className="text-white text-xl md:text-[32px] font-serif font-bold">
//               GUCCI
//             </h2>
//             <h2 className="text-white text-xl md:text-[32px] font-serif font-bold tracking-widest">
//               PRADA
//             </h2>
//             <h2 className="text-white text-xl md:text-[32px] font-serif">
//               Calvin Klein
//             </h2>
//           </div>
//         </div>
//       </section>

//       {/* ================= بخش ۲: NEW ARRIVALS ================= */}
//       <section className="max-w-[1240px] mx-auto px-4 md:px-0 py-16 md:py-24 border-b border-gray-200 dark:border-gray-800 transition-colors">
//         <h2 className="text-3xl md:text-[48px] font-black text-center mb-8 md:mb-16 uppercase text-black dark:text-white transition-colors">
//           NEW ARRIVALS
//         </h2>
//         {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
//           {newArrivals.map((product) => (
//             <ProductCard key={product.id} product={product} />
//           ))}
//         </div> */}
//         {/* //! برای انیمیشن بجای مپ روی نیواریوالس : */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
//           {newArrivals.map((product, index) => (
//             <AnimatedCard key={product.id} index={index}>
//               <ProductCard product={product} />
//             </AnimatedCard>
//           ))}
//         </div>
//         <div className="mt-10 text-center">
//           <Link
//             href="/shop"
//             className="border border-gray-300 dark:border-gray-700 px-14 py-3.5 rounded-full font-medium text-base hover:bg-gray-50 dark:hover:bg-[#1A1A1A] text-black dark:text-white transition inline-block w-full md:w-auto"
//           >
//             View All
//           </Link>
//         </div>
//       </section>
//       {/* ================= بخش ۳: TOP SELLING ================= */}
//       <section className="max-w-[1240px] mx-auto px-4 md:px-0 py-16 md:py-24 border-b border-gray-200 dark:border-gray-800">
//         <h2 className="text-3xl md:text-[48px] font-black text-center mb-8 md:mb-16 uppercase text-black dark:text-white transition-colors">
//           TOP SELLING
//         </h2>
//         {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
//           {topSelling.map((product) => (
//             <ProductCard key={product.id} product={product} />
//           ))}
//         </div> */}
//         {/* //! اینجام به همین شکل برای انیمیشن :: */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
//           {topSelling.map((product, index) => (
//             <AnimatedCard key={product.id} index={index}>
//               <ProductCard product={product} />
//             </AnimatedCard>
//           ))}
//         </div>
//         <div className="mt-10 text-center">
//           <Link
//             href="/shop"
//             className="border border-gray-300 dark:border-gray-700 px-14 py-3.5 rounded-full font-medium text-base hover:bg-gray-50 dark:hover:bg-[#1A1A1A] text-black dark:text-white transition inline-block w-full md:w-auto"
//           >
//             View All
//           </Link>
//         </div>
//       </section>

//       {/* ================= بخش ۴: DRESS STYLE ================= */}
//       <section className="max-w-[1240px] mx-auto px-4 md:px-0 py-12 md:py-16">
//         <div className="relative w-full rounded-[20px] md:rounded-[40px] overflow-hidden">
//           <Image
//             src="/images/dress-style.png"
//             alt="Browse by Dress Style"
//             width={1240}
//             height={600}
//             className="w-full h-auto object-cover"
//           />
//         </div>
//       </section>

//       {/* ================= بخش ۵: HAPPY CUSTOMERS ================= */}
//       <section className="max-w-[1240px] mx-auto px-4 md:px-0 py-12 md:py-20 overflow-hidden">
//         <div className="flex justify-between items-center mb-8 md:mb-10">
//           <h2 className="text-3xl md:text-[48px] font-black uppercase leading-tight text-black dark:text-white transition-colors">
//             OUR HAPPY <br className="md:hidden" /> CUSTOMERS
//           </h2>

//           {/* فلش‌ها */}
//           <div className="flex gap-2 text-black dark:text-white transition-colors">
//             {/* <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 cursor-pointer transition"> */}
//             <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-[#1A1A1A] transition">
//               <Image
//                 src="/images/arrow-down-bold 2.png"
//                 alt="left"
//                 width={20}
//                 height={20}
//                 className="object-contain"
//               />
//             </button>
//             {/* <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 cursor-pointer transition"> */}
//             <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-[#1A1A1A] transition">
//               <Image
//                 src="/images/arrow-down-bold 1.png"
//                 alt="right"
//                 width={20}
//                 height={20}
//                 className="object-contain"
//               />
//             </button>
//           </div>
//         </div>

//         <div className="flex gap-4 md:gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
//           {comments.map((comment) => (
//             <div
//               key={comment.id}
//               className="min-w-[280px] md:min-w-[400px] snap-start border border-gray-200 dark:border-gray-800  rounded-[20px] p-5 md:p-8 transition-colors"
//             >
//               <div className="flex text-[#FFC633] mb-3">
//                 {[...Array(5)].map((_, idx) => (
//                   <svg
//                     key={idx}
//                     width="18"
//                     height="18"
//                     viewBox="0 0 24 24"
//                     fill="currentColor"
//                     xmlns="http://www.w3.org/2000/svg "
//                   >
//                     <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
//                   </svg>
//                 ))}
//               </div>
//               <h3 className="font-bold text-base md:text-lg mb-2 flex items-center gap-2 text-black dark:text-white transition-colors">
//                 {comment.user.username}
//                 <span className="bg-green-500 text-white rounded-full p-0.5">
//                   <svg
//                     width="12"
//                     height="12"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="4"
//                   >
//                     <polyline points="20 6 9 17 4 12"></polyline>
//                   </svg>
//                 </span>
//               </h3>
//               <p className="text-gray-500 dark:text-gray-400 text-sm md:text-base leading-relaxed line-clamp-4 transition-colors">
//                 "{comment.body}"
//               </p>
//             </div>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// }

// todo کامپوننت صحفه اصلی : اعمال تم روی :بخش هیرو و تیتر ها : برای بقیه هم میتونی تغیر بدی:
// import Image from "next/image";
// import Link from "next/link";
// import { getProducts, getComments } from "@/lib/api";
// import ProductCard from "@/components/ProductCard";
// import { Star } from "lucide-react";
// import { ArrowLeft, ArrowRight } from "lucide-react"; // فرض میکنم اینا رو ایمپورت کردی

// export default async function Home() {
//   const newArrivals = await getProducts(4, 0);
//   const topSelling = await getProducts(4, 4);
//   const comments = await getComments(5, 10);

//   return (
//     <div className="w-full overflow-x-hidden transition-colors duration-300">
//       {/* Hero Section */}
//       <section className="w-full bg-[#F2F0F1] dark:bg-[#0A0A0A] relative transition-colors duration-300">
//         {/* ... کدهای هیرو دسکتاپ و موبایل مثل قبل بمونه، فقط رنگ بک‌گراندش رو تغییر دادم ... */}
//         {/* برای کوتاه شدن کد، فرض میکنم محتوای هیرو رو داری، فقط به سکشن اصلی کلاس dark:bg-[#0A0A0A] رو دادم */}

//         {/* نوار برندها */}
//         <div className="bg-black dark:bg-[#1A1A1A] py-5 md:py-10 w-full relative z-30 transition-colors">
//           <div className="max-w-[1240px] mx-auto px-4 md:px-0 flex flex-wrap justify-center md:justify-between items-center gap-x-6 gap-y-4 md:gap-8">
//             <h2 className="text-white text-xl md:text-[32px] font-serif font-bold tracking-widest">
//               VERSACE
//             </h2>
//             <h2 className="text-white text-xl md:text-[32px] font-serif italic">
//               ZARA
//             </h2>
//             <h2 className="text-white text-xl md:text-[32px] font-serif font-bold">
//               GUCCI
//             </h2>
//             <h2 className="text-white text-xl md:text-[32px] font-serif font-bold tracking-widest">
//               PRADA
//             </h2>
//             <h2 className="text-white text-xl md:text-[32px] font-serif">
//               Calvin Klein
//             </h2>
//           </div>
//         </div>
//       </section>

//       {/* NEW ARRIVALS */}
//       <section className="max-w-[1240px] mx-auto px-4 md:px-0 py-16 md:py-24 border-b border-gray-200 dark:border-gray-800 transition-colors">
//         <h2 className="text-3xl md:text-[48px] font-black text-center mb-8 md:mb-16 uppercase text-black dark:text-white transition-colors">
//           NEW ARRIVALS
//         </h2>
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
//           {newArrivals.map((product) => (
//             <ProductCard key={product.id} product={product} />
//           ))}
//         </div>
//         <div className="mt-10 text-center">
//           <Link
//             href="/shop"
//             className="border border-gray-300 dark:border-gray-700 px-14 py-3.5 rounded-full font-medium text-base hover:bg-gray-50 dark:hover:bg-[#1A1A1A] text-black dark:text-white transition inline-block w-full md:w-auto"
//           >
//             View All
//           </Link>
//         </div>
//       </section>

//       {/* TOP SELLING */}
//       <section className="max-w-[1240px] mx-auto px-4 md:px-0 py-16 md:py-24 border-b border-gray-200 dark:border-gray-800 transition-colors">
//         <h2 className="text-3xl md:text-[48px] font-black text-center mb-8 md:mb-16 uppercase text-black dark:text-white transition-colors">
//           TOP SELLING
//         </h2>
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
//           {topSelling.map((product) => (
//             <ProductCard key={product.id} product={product} />
//           ))}
//         </div>
//         <div className="mt-10 text-center">
//           <Link
//             href="/shop"
//             className="border border-gray-300 dark:border-gray-700 px-14 py-3.5 rounded-full font-medium text-base hover:bg-gray-50 dark:hover:bg-[#1A1A1A] text-black dark:text-white transition inline-block w-full md:w-auto"
//           >
//             View All
//           </Link>
//         </div>
//       </section>

//       {/* DRESS STYLE */}
//       <section className="max-w-[1240px] mx-auto px-4 md:px-0 py-12 md:py-16">
//         <div className="relative w-full rounded-[20px] md:rounded-[40px] overflow-hidden">
//           <Image
//             src="/images/dress-style.png"
//             alt="Browse by Dress Style"
//             width={1240}
//             height={600}
//             className="w-full h-auto object-cover"
//           />
//         </div>
//       </section>
//       {/* HAPPY CUSTOMERS */}
//       <section className="max-w-[1240px] mx-auto px-4 md:px-0 py-12 md:py-20 overflow-hidden">
//         <div className="flex justify-between items-center mb-8 md:mb-10">
//           <h2 className="text-3xl md:text-[48px] font-black uppercase leading-tight text-black dark:text-white transition-colors">
//             OUR HAPPY <br className="md:hidden" /> CUSTOMERS
//           </h2>
//           <div className="flex gap-2 text-black dark:text-white transition-colors">
//             <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-[#1A1A1A] transition">
//               <ArrowLeft
//                 size={20}
//                 className="md:w-6 md:h-6"
//                 strokeWidth={1.5}
//               />
//             </button>
//             <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-[#1A1A1A] transition">
//               <ArrowRight
//                 size={20}
//                 className="md:w-6 md:h-6"
//                 strokeWidth={1.5}
//               />
//             </button>
//           </div>
//         </div>

//         <div className="flex gap-4 md:gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
//           {comments.map((comment) => (
//             <div
//               key={comment.id}
//               className="min-w-[280px] md:min-w-[400px] snap-start border border-gray-200 dark:border-gray-800 rounded-[20px] p-5 md:p-8 transition-colors"
//             >
//               <div className="flex text-[#FFC633] mb-3">
//                 {[...Array(5)].map((_, idx) => (
//                   <svg
//                     key={idx}
//                     width="18"
//                     height="18"
//                     viewBox="0 0 24 24"
//                     fill="currentColor"
//                     xmlns="http://www.w3.org/2000/svg"
//                   >
//                     <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
//                   </svg>
//                 ))}
//               </div>
//               <h3 className="font-bold text-base md:text-lg mb-2 flex items-center gap-2 text-black dark:text-white transition-colors">
//                 {comment.user.username}
//                 <span className="bg-green-500 text-white rounded-full p-0.5">
//                   <svg
//                     width="12"
//                     height="12"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="4"
//                   >
//                     <polyline points="20 6 9 17 4 12"></polyline>
//                   </svg>
//                 </span>
//               </h3>
//               <p className="text-gray-500 dark:text-gray-400 text-sm md:text-base leading-relaxed line-clamp-4 transition-colors">
//                 "{comment.body}"
//               </p>
//             </div>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// }

// ! ------------------------------------------- کدهای صحفه اصلی :
// import Image from "next/image";
// import Link from "next/link";
// import { getProducts, getComments } from "@/lib/api";
// import ProductCard from "@/components/ProductCard";

// export default async function Home() {
//   const newArrivals = await getProducts(4, 0);
//   const topSelling = await getProducts(4, 4);
//   const comments = await getComments(5, 10);

//   return (
//     <div className="w-full overflow-x-hidden">

//       {/* ================= بخش ۱: HERO ================= */}
//       <section className="w-full bg-[#F2F0F1] relative">

//         {/* ---------- ۱. نمای دسکتاپ (Desktop) ---------- */}
//         <div className="hidden md:block relative w-full max-w-[1440px] mx-auto h-[663px] overflow-hidden">
//           {/* عکس پس‌زمینه */}
//           <Image
//             src="/images/hero-image.png"
//             alt="Hero Fashion"
//             fill
//             className="object-cover object-center z-0"
//             priority
//           />

//           {/* ستاره بزرگ (دسکتاپ) */}
//           <div className="absolute top-[220px] left-[1255px] w-[104px] h-[104px] z-20">
//             <Image src="/images/Vector.png" alt="star" fill className="object-contain" />
//           </div>

//           {/* ستاره کوچیک (دسکتاپ) */}
//           <div className="absolute top-[431px] left-[750px] w-[56px] h-[56px] z-20">
//             <Image src="/images/Vectors.png" alt="star" fill className="object-contain" />
//           </div>

//           {/* محتوای متنی دسکتاپ */}
//           <div className="relative z-10 h-full max-w-[1240px] mx-auto px-4 flex flex-col justify-center">
//             <div className="w-[600px] text-left">
//               <h1 className="text-[64px] leading-[1.1] font-black mb-6 uppercase tracking-tight text-black">
//                 FIND CLOTHES <br /> THAT MATCHES <br /> YOUR STYLE
//               </h1>
//               <p className="text-gray-500 mb-8 max-w-[540px] text-base leading-relaxed">
//                 Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.
//               </p>
//               <Link href="/shop" className="bg-black text-white px-14 py-4 rounded-full font-medium inline-flex items-center justify-center gap-2 hover:bg-gray-800 transition">
//                 Shop Now
//                 <Image src="/images/arrow-down-bold 1.png" alt="arrow" width={20} height={20} className="invert" />
//               </Link>

//               <div className="flex items-center justify-start gap-8 mt-14">
//                 <div>
//                   <h2 className="text-[40px] font-bold text-black">200+</h2>
//                   <p className="text-sm text-gray-500 mt-1 whitespace-nowrap">International Brands</p>
//                 </div>
//                 <div className="w-[1px] h-12 bg-gray-300"></div>
//                 <div>
//                   <h2 className="text-[40px] font-bold text-black">2,000+</h2>
//                   <p className="text-sm text-gray-500 mt-1 whitespace-nowrap">High-Quality Products</p>
//                 </div>
//                 <div className="w-[1px] h-12 bg-gray-300"></div>
//                 <div>
//                   <h2 className="text-[40px] font-bold text-black">30,000+</h2>
//                   <p className="text-sm text-gray-500 mt-1 whitespace-nowrap">Happy Customers</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ---------- ۲. نمای موبایل (Mobile) - دقیقاً مثل فیگما ---------- */}
//         <div className="md:hidden relative w-full h-[951px] overflow-hidden">

//           {/* محتوای متنی بالای صفحه */}
//           <div className="relative z-10 pt-8 px-4 flex flex-col items-center text-center">
//             <h1 className="text-[36px] leading-[1.1] font-black mb-3 uppercase tracking-tight text-black">
//               FIND CLOTHES <br /> THAT MATCHES <br /> YOUR STYLE
//               </h1>
//             <p className="text-gray-500 mb-5 max-w-[540px] text-xs leading-relaxed">
//               Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.
//             </p>
//             <Link href="/shop" className="bg-black text-white w-full text-center px-14 py-3.5 rounded-full font-medium inline-flex items-center justify-center gap-2 hover:bg-gray-800 transition">
//               Shop Now
//               <Image src="/images/arrow-down-bold 1.png" alt="arrow" width={18} height={18} className="invert" />
//             </Link>

//             <div className="flex flex-wrap justify-center gap-x-4 gap-y-4 mt-6 w-full">
//               <div className="w-[45%] text-center">
//                 <h2 className="text-2xl font-bold text-black">200+</h2>
//                 <p className="text-[10px] text-gray-500 mt-1">International Brands</p>
//               </div>
//               <div className="w-[45%] text-center">
//                 <h2 className="text-2xl font-bold text-black">2,000+</h2>
//                 <p className="text-[10px] text-gray-500 mt-1">High-Quality Products</p>
//               </div>
//               <div className="w-full mt-2 text-center">
//                 <h2 className="text-2xl font-bold text-black">30,000+</h2>
//                 <p className="text-[10px] text-gray-500 mt-1">Happy Customers</p>
//               </div>
//             </div>
//           </div>

//           {/* عکس زن و مرد در موبایل (دقیقا با عکس جدید و مشخصات شما) */}
//           <div className="absolute top-[503px] left-1/2 -translate-x-1/2 w-[390px] h-[448px] z-0">
//             <Image
//               src="/images/Rectangle 2.png"
//               alt="Hero Mobile"
//               fill
//               className="object-contain object-bottom"
//             />
//           </div>

//           {/* ستاره بزرگ در موبایل (مشخصات شما) */}
//           <div className="absolute top-[543px] left-[293px] w-[76px] h-[76px] z-20">
//             <Image src="/images/Vector.png" alt="star" fill className="object-contain" />
//           </div>

//           {/* ستاره کوچیک در موبایل (مشخصات شما) */}
//           <div className="absolute top-[640px] left-[27px] w-[44px] h-[44px] z-20">
//             <Image src="/images/Vectors.png" alt="star" fill className="object-contain" />
//           </div>
//         </div>

//         {/* ---------- ۳. نوار برندها (در موبایل بعد از عکس قرار می‌گیره) ---------- */}
//         <div className="bg-black py-5 md:py-10 w-full relative z-30">
//           <div className="max-w-[1240px] mx-auto px-4 md:px-0 flex flex-wrap justify-center md:justify-between items-center gap-x-6 gap-y-4 md:gap-8">
//             <h2 className="text-white text-xl md:text-[32px] font-serif font-bold tracking-widest">VERSACE</h2>
//             <h2 className="text-white text-xl md:text-[32px] font-serif italic">ZARA</h2>
//             <h2 className="text-white text-xl md:text-[32px] font-serif font-bold">GUCCI</h2>
//             <h2 className="text-white text-xl md:text-[32px] font-serif font-bold tracking-widest">PRADA</h2>
//             <h2 className="text-white text-xl md:text-[32px] font-serif">Calvin Klein</h2>
//           </div>
//         </div>
//       </section>

//       {/* ================= بخش ۲: NEW ARRIVALS ================= */}
//       <section className="max-w-[1240px] mx-auto px-4 md:px-0 py-16 md:py-24 border-b border-gray-200">
//         <h2 className="text-3xl md:text-[48px] font-black text-center mb-8 md:mb-16 uppercase">NEW ARRIVALS</h2>
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
//           {newArrivals.map((product) => (
//             <ProductCard key={product.id} product={product} />
//           ))}
//         </div>
//         <div className="mt-10 text-center">
//           <Link href="/shop" className="border border-gray-300 px-14 py-3.5 rounded-full font-medium text-base hover:bg-gray-50 transition inline-block w-full md:w-auto">View All</Link>
//         </div>
//       </section>
//       {/* ================= بخش ۳: TOP SELLING ================= */}
//       <section className="max-w-[1240px] mx-auto px-4 md:px-0 py-16 md:py-24 border-b border-gray-200">
//         <h2 className="text-3xl md:text-[48px] font-black text-center mb-8 md:mb-16 uppercase">TOP SELLING</h2>
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
//           {topSelling.map((product) => (
//             <ProductCard key={product.id} product={product} />
//           ))}
//         </div>
//         <div className="mt-10 text-center">
//           <Link href="/shop" className="border border-gray-300 px-14 py-3.5 rounded-full font-medium text-base hover:bg-gray-50 transition inline-block w-full md:w-auto">View All</Link>
//         </div>
//       </section>

//       {/* ================= بخش ۴: DRESS STYLE ================= */}
//       <section className="max-w-[1240px] mx-auto px-4 md:px-0 py-12 md:py-16">
//         <div className="relative w-full rounded-[20px] md:rounded-[40px] overflow-hidden">
//           <Image src="/images/dress-style.png" alt="Browse by Dress Style" width={1240} height={600} className="w-full h-auto object-cover" />
//         </div>
//       </section>

//       {/* ================= بخش ۵: HAPPY CUSTOMERS ================= */}
//       <section className="max-w-[1240px] mx-auto px-4 md:px-0 py-12 md:py-20 overflow-hidden">
//         <div className="flex justify-between items-center mb-8 md:mb-10">
//           <h2 className="text-3xl md:text-[48px] font-black uppercase leading-tight">OUR HAPPY <br className="md:hidden" /> CUSTOMERS</h2>

//           {/* فلش‌ها */}
//           <div className="flex gap-2">
//             <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 transition">
//               <Image src="/images/arrow-down-bold 2.png" alt="left" width={20} height={20} className="object-contain" />
//             </button>
//             <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 transition">
//               <Image src="/images/arrow-down-bold 1.png" alt="right" width={20} height={20} className="object-contain" />
//             </button>
//           </div>
//         </div>

//         <div className="flex gap-4 md:gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
//           {comments.map((comment) => (
//             <div key={comment.id} className="min-w-[280px] md:min-w-[400px] snap-start border border-gray-200 rounded-[20px] p-5 md:p-8">
//               <div className="flex text-[#FFC633] mb-3">
//                 {[...Array(5)].map((_, idx) => (
//                   <svg key={idx} width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
//                     <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
//                   </svg>
//                 ))}
//               </div>
//               <h3 className="font-bold text-base md:text-lg mb-2 flex items-center gap-2">
//                 {comment.user.username}
//                 <span className="bg-green-500 text-white rounded-full p-0.5">
//                   <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4"><polyline points="20 6 9 17 4 12"></polyline></svg>
//                 </span>
//               </h3>
//               <p className="text-gray-500 text-sm md:text-base leading-relaxed line-clamp-4">"{comment.body}"</p>
//             </div>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// }

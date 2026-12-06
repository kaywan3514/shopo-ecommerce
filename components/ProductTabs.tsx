// * پر کردن تب های سوالات و جزییات محصول ::::
"use client";
import { useState } from "react";
import { Star, SlidersHorizontal, ChevronDown } from "lucide-react";

export default function ProductTabs({ reviews = [] }: { reviews: any[] }) {
  const [activeTab, setActiveTab] = useState("Rating & Reviews"); // پیش‌فرض روی ریویوها
  const tabs = ["Product Details", "Rating & Reviews", "FAQs"];

  return (
    <div className="w-full mt-12 md:mt-24 px-4 md:px-0 transition-colors">
      {/* هدر تب‌ها */}
      <div className="flex border-b border-gray-200 dark:border-gray-800">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 pb-3 md:pb-4 text-xs md:text-lg font-medium transition-colors ${
              activeTab === tab
                ? "border-b-2 border-black dark:border-white text-black dark:text-white"
                : "text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* محتوای تب: Product Details */}
      {activeTab === "Product Details" && (
        <div className="pt-8 text-black dark:text-white transition-colors">
          <h3 className="text-xl font-bold mb-4">Product Description</h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base leading-relaxed mb-6">
            Experience the perfect blend of style and comfort with our premium
            collection. Designed with meticulous attention to detail, this
            garment features a tailored fit that flatters all body types.
            Crafted from high-quality, breathable fabric, it ensures all-day
            comfort whether you're at work or out with friends. The versatile
            design makes it an essential addition to your wardrobe.
          </p>
          <h4 className="font-bold mb-2">Key Features:</h4>
          <ul className="list-disc pl-5 text-gray-600 dark:text-gray-400 text-sm md:text-base space-y-2">
            <li>100% Premium Cotton Material</li>
            <li>Breathable and lightweight fabric</li>
            <li>Modern tailored fit</li>
            <li>Fade-resistant colors</li>
          </ul>
        </div>
      )}

      {/* محتوای تب: Rating & Reviews */}
      {activeTab === "Rating & Reviews" && (
        <div className="pt-6 md:pt-8 transition-colors">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <h3 className="text-xl md:text-2xl font-bold text-black dark:text-white">
              All Reviews{" "}
              <span className="text-gray-400 text-sm font-normal">
                ({reviews.length})
              </span>
            </h3>

            <div className="flex items-center gap-2 w-full md:w-auto">
              <button className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#F0F0F0] dark:bg-[#1A1A1A] flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-800 shrink-0 text-black dark:text-white transition-colors">
                <SlidersHorizontal
                  size={16}
                  className="md:w-[18px] md:h-[18px]"
                />
              </button>
              <button className="bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white px-3 md:px-6 py-2 md:py-2.5 rounded-full text-xs md:text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-800 transition flex items-center justify-center gap-1 md:gap-2 shrink-0">
                Latest <ChevronDown size={14} className="md:w-4 md:h-4" />
              </button>
              <button className="bg-black dark:bg-white text-white dark:text-black px-3 md:px-6 py-2 md:py-2.5 rounded-full text-xs md:text-sm font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition flex-1 md:flex-none shrink-0">
                Write a Review
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {reviews.map((review, index) => (
              <div
                key={review.id || index}
                className="border border-gray-200 dark:border-gray-800 rounded-[20px] p-5 md:p-6 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex text-[#FFC633]">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className="md:w-[18px] md:h-[18px]"
                          fill={i < 4 ? "currentColor" : "none"}
                          stroke="currentColor"
                        />
                      ))}
                    </div>
                    <button className="text-gray-400 hover:text-black dark:hover:text-white font-bold">
                      •••
                    </button>
                  </div>

                  <h4 className="font-bold text-base md:text-lg mb-2 flex items-center gap-2 text-black dark:text-white">
                    {review.user?.username || "Anonymous"}
                    <span className="bg-green-500 text-white rounded-full p-0.5">
                      <svg
                        width="10"
                        height="10"
                        className="md:w-3 md:h-3"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="4"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </span>
                  </h4>

                  <p className="text-gray-500 dark:text-gray-400 text-xs md:text-sm leading-relaxed mb-4 md:mb-6">
                    "{review.body}"
                  </p>
                </div>

                <p className="text-gray-400 dark:text-gray-500 text-[10px] md:text-xs font-medium">
                  Posted on August {14 + (index % 5)}, 2023
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 md:mt-10 text-center">
            <button className="border border-gray-300 dark:border-gray-700 text-black dark:text-white px-8 md:px-10 py-3 rounded-full text-sm md:text-base font-medium hover:bg-gray-50 dark:hover:bg-[#1A1A1A] transition w-full md:w-auto">
              Load More Reviews
            </button>
          </div>
        </div>
      )}

      {/* محتوای تب: FAQs */}
      {activeTab === "FAQs" && (
        <div className="pt-8 text-black dark:text-white transition-colors">
          <h3 className="text-xl font-bold mb-6">Frequently Asked Questions</h3>
          <div className="flex flex-col gap-4">
            <div className="border border-gray-200 dark:border-gray-800 rounded-xl p-4">
              <h4 className="font-bold mb-2">What is your return policy?</h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                We offer a 30-day return policy for all unused items in their
                original packaging.
              </p>
            </div>
            <div className="border border-gray-200 dark:border-gray-800 rounded-xl p-4">
              <h4 className="font-bold mb-2">How long does shipping take?</h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Standard shipping usually takes 3-5 business days. Express
                options are available at checkout.
              </p>
            </div>
            <div className="border border-gray-200 dark:border-gray-800 rounded-xl p-4">
              <h4 className="font-bold mb-2">Do you ship internationally?</h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Yes, we ship to most countries worldwide. Shipping costs will be
                calculated at checkout.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// !------------------------------------------------------------------
// ! وقتی کامپوننت داده نباشه و به درستی بازم کار بکنه ::: مقدار دیفالت یا آرایه خالی : || ?? :
// کامپوننت نطرات و تب ها ::
// "use client";
// import { useState } from "react";
// import { Star, SlidersHorizontal, ChevronDown } from "lucide-react";

// export default function ProductTabs({ reviews }: { reviews: any[] }) {
//   const [activeTab, setActiveTab] = useState("Reviews");
//   const tabs = ["Product Details", "Rating & Reviews", "FAQs"];

//   return (
//     <div className="w-full mt-12 md:mt-24 px-4 md:px-0 transition-colors">
//       <div className="flex border-b border-gray-200 dark:border-gray-800">
//         {tabs.map((tab) => (
//           <button
//             key={tab}
//             onClick={() => setActiveTab(tab)}
//             className={`flex-1 pb-3 md:pb-4 text-xs md:text-lg font-medium transition-colors ${
//               activeTab === tab
//                 ? "border-b-2 border-black dark:border-white text-black dark:text-white"
//                 : "text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"
//             }`}
//           >
//             {tab}
//           </button>
//         ))}
//       </div>

//       {activeTab === "Reviews" && (
//         <div className="pt-6 md:pt-8">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
//             <h3 className="text-xl md:text-2xl font-bold text-black dark:text-white">
//               All Reviews{" "}
//               <span className="text-gray-400 text-sm font-normal">(451)</span>
//             </h3>

//             <div className="flex items-center gap-2 w-full md:w-auto">
//               <button className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#F0F0F0] dark:bg-[#1A1A1A] flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-800 shrink-0 text-black dark:text-white">
//                 <SlidersHorizontal
//                   size={16}
//                   className="md:w-[18px] md:h-[18px]"
//                 />
//               </button>
//               <button className="bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white px-3 md:px-6 py-2 md:py-2.5 rounded-full text-xs md:text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-800 transition flex items-center justify-center gap-1 md:gap-2 shrink-0">
//                 Latest <ChevronDown size={14} className="md:w-4 md:h-4" />
//               </button>
//               <button className="bg-black dark:bg-white text-white dark:text-black px-3 md:px-6 py-2 md:py-2.5 rounded-full text-xs md:text-sm font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition flex-1 md:flex-none shrink-0">
//                 Write a Review
//               </button>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
//             {(reviews || []).map((review, index) => (   // بجای خطا ارایه خالی بده :   || ?? []:
//               <div
//                 key={review.id}
//                 className="border border-gray-200 dark:border-gray-800 rounded-[20px] p-5 md:p-6 flex flex-col justify-between transition-colors"
//               >
//                 <div>
//                   <div className="flex justify-between items-start mb-3">
//                     <div className="flex text-[#FFC633]">
//                       {[...Array(5)].map((_, i) => (
//                         <Star
//                           key={i}
//                           size={16}
//                           className="md:w-[18px] md:h-[18px]"
//                           fill={
//                             i < (index % 2 === 0 ? 4 : 5)
//                               ? "currentColor"
//                               : "none"
//                           }
//                           stroke="currentColor"
//                         />
//                       ))}
//                     </div>
//                     <button className="text-gray-400 hover:text-black dark:hover:text-white font-bold">
//                       •••
//                     </button>
//                   </div>

//                   <h4 className="font-bold text-base md:text-lg mb-2 flex items-center gap-2 text-black dark:text-white">
//                     {review.user.username}
//                     <span className="bg-green-500 text-white rounded-full p-0.5">
//                       <svg
//                         width="10"
//                         height="10"
//                         className="md:w-3 md:h-3"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="4"
//                       >
//                         <polyline points="20 6 9 17 4 12"></polyline>
//                       </svg>
//                     </span>
//                   </h4>

//                   <p className="text-gray-500 dark:text-gray-400 text-xs md:text-sm leading-relaxed mb-4 md:mb-6">
//                     "{review.body}"
//                   </p>
//                 </div>

//                 <p className="text-gray-400 dark:text-gray-500 text-[10px] md:text-xs font-medium">
//                   Posted on August {14 + index}, 2023
//                 </p>
//               </div>
//             ))}
//           </div>

//           <div className="mt-8 md:mt-10 text-center">
//             <button className="border border-gray-300 dark:border-gray-700 text-black dark:text-white px-8 md:px-10 py-3 rounded-full text-sm md:text-base font-medium hover:bg-gray-50 dark:hover:bg-[#1A1A1A] transition w-full md:w-auto">
//               Load More Reviews
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// *----------------------------------------------------------------------
// "use client";
// import { useState } from "react";
// import { Star, SlidersHorizontal } from "lucide-react";

// // دیتای ثابت برای نظرات دقیقاً مثل عکس فیگما
// const mockReviews = [
//   {
//     id: 1,
//     name: "Samantha D.",
//     text: '"I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It\'s become my favorite go-to shirt."',
//     date: "Posted on August 14, 2023",
//     rating: 5,
//   },
//   {
//     id: 2,
//     name: "Alex M.",
//     text: '"The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UI/UX designer myself, I\'m quite picky about aesthetics, and this t-shirt definitely gets a thumbs up from me."',
//     date: "Posted on August 15, 2023",
//     rating: 5,
//   },
//   {
//     id: 3,
//     name: "Ethan R.",
//     text: '"This t-shirt is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect. I can see the designer\'s touch in every aspect of this shirt."',
//     date: "Posted on August 16, 2023",
//     rating: 4,
//   },
//   {
//     id: 4,
//     name: "Olivia P.",
//     text: '"As a UI/UX enthusiast, I value simplicity and functionality. This t-shirt not only represents those principles but also feels great to wear. It\'s evident that the designer poured their creativity into making this t-shirt stand out."',
//     date: "Posted on August 17, 2023",
//     rating: 4,
//   },
//   {
//     id: 5,
//     name: "Liam K.",
//     text: "\"This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer's skill. It's like wearing a piece of art that reflects my passion for both design and fashion.\"",
//     date: "Posted on August 18, 2023",
//     rating: 5,
//   },
//   {
//     id: 6,
//     name: "Ava H.",
//     text: "\"I'm not just wearing a t-shirt; I'm wearing a piece of design philosophy. The intricate details and thoughtful layout of the design make this shirt a conversation starter.\"",
//     date: "Posted on August 19, 2023",
//     rating: 4,
//   },
// ];

// export default function ProductTabs() {
//   const [activeTab, setActiveTab] = useState("Reviews");

//   const tabs = ["Product Details", "Rating & Reviews", "FAQs"];

//   return (
//     <div className="w-full mt-16 md:mt-24">
//       {/* تب‌ها */}
//       <div className="flex border-b border-gray-200">
//         {tabs.map((tab) => (
//           <button
//             key={tab}
//             onClick={() => setActiveTab(tab)}
//             className={`flex-1 pb-4 text-sm md:text-lg font-medium transition-colors ${
//               activeTab === tab
//                 ? "border-b-2 border-black text-black"
//                 : "text-gray-500 hover:text-black"
//             }`}
//           >
//             {tab}
//           </button>
//         ))}
//       </div>

//       {/* محتوای تب Reviews */}
//       {activeTab === "Reviews" && (
//         <div className="pt-8">
//           <div className="flex justify-between items-center mb-6">
//             <h3 className="text-xl md:text-2xl font-bold">
//               All Reviews{" "}
//               <span className="text-gray-400 text-sm font-normal">(451)</span>
//             </h3>
//             <div className="flex gap-2">
//               <button className="w-10 h-10 rounded-full bg-[#F0F0F0] flex items-center justify-center hover:bg-gray-200">
//                 <SlidersHorizontal size={18} />
//               </button>
//               <button className="bg-black text-white px-4 md:px-6 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition">
//                 Write a Review
//               </button>
//             </div>
//           </div>

//           {/* گرید نظرات */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
//             {mockReviews.map((review) => (
//               <div
//                 key={review.id}
//                 className="border border-gray-200 rounded-[20px] p-6"
//               >
//                 <div className="flex justify-between items-start mb-3">
//                   <div className="flex text-[#FFC633]">
//                     {[...Array(5)].map((_, i) => (
//                       <Star
//                         key={i}
//                         size={16}
//                         fill={i < review.rating ? "currentColor" : "none"}
//                         stroke="currentColor"
//                       />
//                     ))}
//                   </div>
//                   <button className="text-gray-400 hover:text-black">
//                     •••
//                   </button>
//                 </div>
//                 <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
//                   {review.name}{" "}
//                   <span className="bg-green-500 text-white rounded-full p-0.5">
//                     <svg
//                       width="10"
//                       height="10"
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="4"
//                     >
//                       <polyline points="20 6 9 17 4 12"></polyline>
//                     </svg>
//                   </span>
//                 </h4>
//                 <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-4">
//                   {review.text}
//                 </p>
//                 <p className="text-gray-400 text-xs font-medium">
//                   {review.date}
//                 </p>
//               </div>
//             ))}
//           </div>

//           <div className="mt-8 text-center">
//             <button className="border border-gray-300 px-10 py-3 rounded-full font-medium hover:bg-gray-50 transition">
//               Load More Reviews
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

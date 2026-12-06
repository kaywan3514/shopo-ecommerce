// کامپوننت گالری عکس : براساس ایندکس
"use client";
import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  // 👇 انتخاب عکس رو بر اساس شماره (Index) انجام میدیم، نه لینک عکس
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <div className="flex flex-col md:flex-row gap-4 w-full md:w-1/2 px-4 md:px-0 transition-colors">
      {/* عکس‌های کوچیک */}
      <div className="flex flex-row md:flex-col gap-3 overflow-x-auto md:overflow-visible w-full md:w-[150px] order-2 md:order-1 pb-2 md:pb-0 scrollbar-hide">
        {images.map((img, index) => (
          <div
            key={index}
            onClick={() => setSelectedIndex(index)} // 👈 فقط ایندکس رو آپدیت میکنیم
            className={`relative w-[100px] h-[100px] md:w-full md:h-[150px] shrink-0 rounded-[16px] md:rounded-[20px] overflow-hidden border-2 cursor-pointer transition-all ${
              selectedIndex === index
                ? "border-black dark:border-white"
                : "border-transparent"
            } bg-[#F0EEED] dark:bg-[#1A1A1A]`}
          >
            <img
              src={img}
              alt={`${title} - ${index}`}
              className="object-contain w-full h-full p-2"
              onError={(e) => {
                (e.target as HTMLImageElement).src = images[0];
              }}
            />
          </div>
        ))}
      </div>

      {/* عکس اصلی */}
      <div className="relative w-full aspect-square bg-[#F0EEED] dark:bg-[#1A1A1A] rounded-[20px] overflow-hidden order-1 md:order-2 flex items-center justify-center transition-colors">
        <img
          src={images[selectedIndex]} // 👈 عکس اصلی بر اساس ایندکس انتخاب میشه
          alt={title}
          className="object-contain w-full h-full p-4 md:p-6"
          onError={(e) => {
            (e.target as HTMLImageElement).src = images[0];
          }}
        />
      </div>
    </div>
  );
}

// *--------------------------------------------------------------------------------
// عکس ها با کلیک عوض بشن : پس باید کلاینت کامپوننت باشه :
// ویژگی : onError : با تگ ایمیج :
// "use client";
// import { useState } from "react";
// import Image from "next/image";

// export default function ProductGallery({
//   images,
//   title,
// }: {
//   images: string[];
//   title: string;
// }) {
//   const [mainImage, setMainImage] = useState(images[0]);

//   return (
//     <div className="flex flex-col md:flex-row gap-4 w-full md:w-1/2 px-4 md:px-0">
//       {/* عکس‌های کوچیک */}
//       <div className="flex flex-row md:flex-col gap-3 overflow-x-auto md:overflow-visible w-full md:w-[150px] order-2 md:order-1 pb-2 md:pb-0 scrollbar-hide">
//         {images.map((img, index) => (
//           <div
//             key={index}
//             onClick={() => setMainImage(img)}
//             className={`relative w-[100px] h-[100px] md:w-full md:h-[150px] shrink-0 rounded-[16px] md:rounded-[20px] overflow-hidden border-2 cursor-pointer ${
//               mainImage === img ? "border-black" : "border-transparent"
//             } bg-[#F0EEED]`}
//           >
//             {/* 👇 استفاده از تگ img معمولی با قابلیت onError */}
//             <img
//               src={img}
//               alt={`${title} - ${index}`}
//               className="object-contain w-full h-full p-2"
//               onError={(e) => {
//                 // اگر عکس لود نشد، عکس اصلی رو جایگزین کن
//                 (e.target as HTMLImageElement).src = images[0];
//               }}
//             />
//           </div>
//         ))}
//       </div>

//       {/* عکس اصلی */}
//       <div className="relative w-full aspect-square bg-[#F0EEED] rounded-[20px] overflow-hidden order-1 md:order-2 flex items-center justify-center">
//         <img
//           src={mainImage}
//           alt={title}
//           className="object-contain w-full h-full p-4 md:p-6"
//           onError={(e) => {
//             (e.target as HTMLImageElement).src = images[0];
//           }}
//         />
//       </div>
//     </div>
//   );
// }

// ------------------------------------------------ ایمیج ریکتی :
// "use client";
// import { useState } from "react";
// import Image from "next/image";

// export default function ProductGallery({
//   images,
//   title,
// }: {
//   images: string[];
//   title: string;
// }) {
//   const [mainImage, setMainImage] = useState(images[0]);

//   return (
//     <div className="flex flex-col-reverse md:flex-row gap-4 w-full md:w-1/2">
//       {/* عکس‌های کوچیک (Thumbnails) */}
//       <div className="flex flex-row md:flex-col gap-3 overflow-x-auto md:overflow-visible w-full md:w-[150px]">
//         {images.map((img, index) => (
//           <div
//             key={index}
//             onClick={() => setMainImage(img)}
//             className={`relative w-[100px] h-[100px] md:w-full md:h-[150px] rounded-[20px] overflow-hidden border-2 cursor-pointer ${
//               mainImage === img ? "border-black" : "border-transparent"
//             } bg-[#F0EEED]`}
//           >
//             <Image
//               src={img}
//               alt={`${title} - ${index}`}
//               fill
//               className="object-contain p-2"
//             />
//           </div>
//         ))}
//       </div>

//       {/* عکس اصلی */}
//       <div className="relative flex-1 aspect-square bg-[#F0EEED] rounded-[20px] overflow-hidden">
//         <Image
//           src={mainImage}
//           alt={title}
//           fill
//           className="object-contain p-6"
//           priority
//         />
//       </div>
//     </div>
//   );
// }

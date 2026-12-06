// ایجاد کامپوننت صحفه بندی :
"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({
  total,
  limit,
}: {
  total: number;
  limit: number;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;
  const totalPages = Math.ceil(total / limit);

  if (totalPages <= 1) return null;

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page.toString());
    router.push(`/shop?${params.toString()}`);
  };

  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3)
        pages.push(1, 2, 3, 4, "...", totalPages - 1, totalPages);
      else if (currentPage >= totalPages - 2)
        pages.push(
          1,
          2,
          "...",
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages,
        );
      else
        pages.push(
          1,
          "...",
          currentPage - 1,
          currentPage,
          currentPage + 1,
          "...",
          totalPages,
        );
    }
    return pages;
  };

  return (
    // 👇 اضافه کردن کلاس‌های dark برای کل کانتینر 👇
    <div className="flex items-center justify-between border-t border-gray-200 dark:border-gray-800 pt-6 mt-10 w-full transition-colors">
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex items-center gap-1 md:gap-2 px-3 md:px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-full text-xs md:text-sm font-medium text-black dark:text-white hover:bg-gray-50 dark:hover:bg-[#1A1A1A] disabled:opacity-50 transition-colors"
      >
        <ChevronLeft size={16} /> Previous
      </button>

      <div className="flex items-center gap-1 md:gap-2 overflow-x-auto scrollbar-hide">
        {getPageNumbers().map((page, index) => (
          <button
            key={index}
            onClick={() => typeof page === "number" && handlePageChange(page)}
            disabled={page === "..."}
            className={`w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-lg text-xs md:text-sm shrink-0 transition-colors ${
              currentPage === page
                ? "bg-[#F0F0F0] dark:bg-[#1A1A1A] font-bold text-black dark:text-white"
                : "text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
            }`}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex items-center gap-1 md:gap-2 px-3 md:px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-full text-xs md:text-sm font-medium text-black dark:text-white hover:bg-gray-50 dark:hover:bg-[#1A1A1A] disabled:opacity-50 transition-colors"
      >
        Next <ChevronRight size={16} />
      </button>
    </div>
  );
}

// -------------------------------------------------------
//! منطق نمایش اعداد 1 تا 10 ::
// "use client";
// import { useRouter, useSearchParams } from "next/navigation";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// export default function Pagination({
//   total,
//   limit,
// }: {
//   total: number;
//   limit: number;
// }) {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const currentPage = Number(searchParams.get("page")) || 1;
//   const totalPages = Math.ceil(total / limit);

//   if (totalPages <= 1) return null;

//   const handlePageChange = (page: number) => {
//     if (page < 1 || page > totalPages) return;
//     const params = new URLSearchParams(searchParams.toString());
//     params.set("page", page.toString());
//     router.push(`/shop?${params.toString()}`);
//   };

//   // 👇 منطق جدید: نمایش تا ۱۰ عدد به صورت کامل
//   const getPageNumbers = () => {
//     const pages = [];
//     if (totalPages <= 10) {
//       // اگر تعداد صفحات ۱۰ یا کمتر بود، همه رو نشون بده
//       for (let i = 1; i <= totalPages; i++) {
//         pages.push(i);
//       }
//     } else {
//       // اگر بیشتر از ۱۰ بود، منطق استاندارد با نقطه‌چین
//       if (currentPage <= 5) {
//         pages.push(
//           1,
//           2,
//           3,
//           4,
//           5,
//           6,
//           "...",
//           totalPages - 2,
//           totalPages - 1,
//           totalPages,
//         );
//       } else if (currentPage >= totalPages - 4) {
//         pages.push(
//           1,
//           2,
//           3,
//           "...",
//           totalPages - 5,
//           totalPages - 4,
//           totalPages - 3,
//           totalPages - 2,
//           totalPages - 1,
//           totalPages,
//         );
//       } else {
//         pages.push(
//           1,
//           2,
//           3,
//           "...",
//           currentPage - 1,
//           currentPage,
//           currentPage + 1,
//           "...",
//           totalPages - 2,
//           totalPages - 1,
//           totalPages,
//         );
//       }
//     }
//     return pages;
//   };

//   return (
//     <div className="flex items-center justify-between border-t border-gray-200 pt-6 mt-10 w-full">
//       <button
//         onClick={() => handlePageChange(currentPage - 1)}
//         disabled={currentPage === 1}
//         className="flex items-center gap-1 md:gap-2 px-3 md:px-4 py-2 border border-gray-300 rounded-full text-xs md:text-sm font-medium hover:bg-gray-50 disabled:opacity-50 transition cursor-pointer"
//       >
//         <ChevronLeft size={16} /> Previous
//       </button>

//       <div className="flex items-center gap-1 md:gap-2 overflow-x-auto scrollbar-hide">
//         {getPageNumbers().map((page, index) => (
//           <button
//             key={index}
//             onClick={() => typeof page === "number" && handlePageChange(page)}
//             disabled={page === "..."}
//             className={`w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-lg text-xs md:text-sm shrink-0 cursor-pointer ${
//               currentPage === page
//                 ? "bg-[#F0F0F0] font-bold"
//                 : "text-gray-500 hover:bg-gray-100"
//             }`}
//           >
//             {page}
//           </button>
//         ))}
//       </div>

//       <button
//         onClick={() => handlePageChange(currentPage + 1)}
//         disabled={currentPage === totalPages}
//         className="flex items-center gap-1 md:gap-2 px-3 md:px-4 py-2 border border-gray-300 rounded-full text-xs md:text-sm font-medium hover:bg-gray-50 disabled:opacity-50 transition cursor-pointer"
//       >
//         Next <ChevronRight size={16} />
//       </button>
//     </div>
//   );
// }

// ! پجینیشن حالت اصلی  :
// "use client";
// import { useRouter, useSearchParams } from "next/navigation";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// export default function Pagination({ total, limit }: { total: number, limit: number }) {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const currentPage = Number(searchParams.get("page")) || 1;
//   const totalPages = Math.ceil(total / limit);

//   if (totalPages <= 1) return null;

//   const handlePageChange = (page: number) => {
//     if (page < 1 || page > totalPages) return;
//     const params = new URLSearchParams(searchParams.toString());
//     params.set("page", page.toString());
//     router.push(`/shop?${params.toString()}`);
//   };

//   // ساخت آرایه شماره صفحات
//   const getPageNumbers = () => {
//     const pages = [];
//     for (let i = 1; i <= totalPages; i++) {
//         // فقط ۳ صفحه اول، ۳ صفحه آخر و صفحه فعلی رو نشون بده
//         if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
//             pages.push(i);
//         } else if (pages[pages.length - 1] !== "...") {
//             pages.push("...");
//         }
//     }
//     return pages;
//   };

//   return (
//     <div className="flex items-center justify-between border-t border-gray-200 pt-6 mt-10">
//       <button
//         onClick={() => handlePageChange(currentPage - 1)}
//         disabled={currentPage === 1}
//         className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-full text-sm font-medium hover:bg-gray-50 disabled:opacity-50 transition"
//       >
//         <ChevronLeft size={16} /> Previous
//       </button>

//       <div className="flex items-center gap-1 md:gap-2">
//         {getPageNumbers().map((page, index) => (
//           <button
//             key={index}
//             onClick={() => typeof page === 'number' && handlePageChange(page)}
//             disabled={page === "..."}
//             className={`w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-lg text-sm ${
//               currentPage === page
//                 ? "bg-[#F0F0F0] font-bold"
//                 : "text-gray-500 hover:bg-gray-100"
//             }`}
//           >
//             {page}
//           </button>
//         ))}
//       </div>

//       <button
//         onClick={() => handlePageChange(currentPage + 1)}
//         disabled={currentPage === totalPages}
//         className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-full text-sm font-medium hover:bg-gray-50 disabled:opacity-50 transition"
//       >
//         Next <ChevronRight size={16} />
//       </button>
//     </div>
//   );
// }

// برای انیمشن دراور ئر موبایل :تعریف کلس :animate-side-in-left :اگه خواستی میتونی حذفش کنی

"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, Check } from "lucide-react";

export default function SortDropdown() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const options = [
    { label: "Most Popular", value: "", sortBy: "", order: "" },
    {
      label: "Price: Low to High",
      value: "price-asc",
      sortBy: "price",
      order: "asc",
    },
    {
      label: "Price: High to Low",
      value: "price-desc",
      sortBy: "price",
      order: "desc",
    },
    {
      label: "Highest Rated",
      value: "rating-desc",
      sortBy: "rating",
      order: "desc",
    },
  ];

  const currentSortBy = searchParams.get("sortBy") || "";
  const currentOrder = searchParams.get("order") || "";
  const currentOption =
    options.find(
      (opt) => opt.sortBy === currentSortBy && opt.order === currentOrder,
    ) || options[0];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      )
        setIsOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option: (typeof options)[0]) => {
    const params = new URLSearchParams(searchParams.toString());
    if (option.sortBy) {
      params.set("sortBy", option.sortBy);
      params.set("order", option.order);
    } else {
      params.delete("sortBy");
      params.delete("order");
    }
    params.set("page", "1");
    router.push(`/shop?${params.toString()}`);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* 👇 متن دکمه در تم تاریک سفید میشه 👇 */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 text-xs md:text-sm text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition"
      >
        <span>
          Sort by:{" "}
          <span className="font-bold text-black dark:text-white">
            {currentOption.label}
          </span>
        </span>
        <ChevronDown
          size={16}
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        // 👇 باکس کشویی در تم تاریک تیره میشه 👇
        <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-[#1A1A1A] border border-gray-200 dark:border-gray-800 rounded-xl shadow-lg z-50 overflow-hidden transition-colors">
          {options.map((option) => (
            <button
              key={option.value}
              onClick={() => handleSelect(option)}
              className="w-full text-left px-4 py-3 text-sm text-black dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 flex items-center justify-between transition-colors"
            >
              {option.label}
              {currentOption.value === option.value && <Check size={16} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// !---------------------------------------------------------
// منوی مرتب سازی :
// "use client";
// import { useState, useRef, useEffect } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import { ChevronDown, Check } from "lucide-react";

// export default function SortDropdown() {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const [isOpen, setIsOpen] = useState(false);
//   const dropdownRef = useRef<HTMLDivElement>(null);

//   // گزینه‌های مرتب‌سازی
//   const options = [
//     { label: "Most Popular", value: "", sortBy: "", order: "" },
//     {
//       label: "Price: Low to High",
//       value: "price-asc",
//       sortBy: "price",
//       order: "asc",
//     },
//     {
//       label: "Price: High to Low",
//       value: "price-desc",
//       sortBy: "price",
//       order: "desc",
//     },
//     {
//       label: "Highest Rated",
//       value: "rating-desc",
//       sortBy: "rating",
//       order: "desc",
//     },
//   ];

//   // پیدا کردن گزینه فعلی
//   const currentSortBy = searchParams.get("sortBy") || "";
//   const currentOrder = searchParams.get("order") || "";
//   const currentOption =
//     options.find(
//       (opt) => opt.sortBy === currentSortBy && opt.order === currentOrder,
//     ) || options[0];

//   // بستن منو وقتی بیرون کلیک میشه
//   useEffect(() => {
//     function handleClickOutside(event: MouseEvent) {
//       if (
//         dropdownRef.current &&
//         !dropdownRef.current.contains(event.target as Node)
//       ) {
//         setIsOpen(false);
//       }
//     }
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const handleSelect = (option: (typeof options)[0]) => {
//     const params = new URLSearchParams(searchParams.toString());

//     if (option.sortBy) {
//       params.set("sortBy", option.sortBy);
//       params.set("order", option.order);
//     } else {
//       params.delete("sortBy");
//       params.delete("order");
//     }
//     params.set("page", "1"); // برگشت به صفحه اول
//     router.push(`/shop?${params.toString()}`);
//     setIsOpen(false);
//   };

//   return (
//     <div className="relative" ref={dropdownRef}>
//       <button
//         onClick={() => setIsOpen(!isOpen)}
//         className="flex items-center gap-1 text-xs md:text-sm text-gray-500 hover:text-black transition"
//       >
//         <span>
//           Sort by:{" "}
//           <span className="font-bold text-black">{currentOption.label}</span>
//         </span>
//         <ChevronDown
//           size={16}
//           className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
//         />
//       </button>

//       {isOpen && (
//         <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden">
//           {options.map((option) => (
//             <button
//               key={option.value}
//               onClick={() => handleSelect(option)}
//               className="w-full text-left px-4 py-3 text-sm hover:bg-gray-50 flex items-center justify-between transition"
//             >
//               {option.label}
//               {currentOption.value === option.value && <Check size={16} />}
//             </button>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

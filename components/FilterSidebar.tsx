// !اعمال درست کد رنگ ها روی دکمه ها :
"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  X,
  SlidersHorizontal,
  Check,
} from "lucide-react";

function FilterContent({
  categories,
  closeDrawer,
}: {
  categories: string[];
  closeDrawer?: () => void;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get("category") || "";

  const [selectedCategory, setSelectedCategory] = useState(currentCategory);
  const [selectedColor, setSelectedColor] = useState("#00C12B");
  const [selectedSize, setSelectedSize] = useState("Large");
  const [selectedStyle, setSelectedStyle] = useState("Casual");

  const applyFilter = () => {
    const params = new URLSearchParams(searchParams.toString());
    if (selectedCategory) params.set("category", selectedCategory);
    else params.delete("category");
    params.set("page", "1");
    router.push(`/shop?${params.toString()}`);
    if (closeDrawer) closeDrawer();
  };

  useEffect(() => {
    setSelectedCategory(currentCategory);
  }, [currentCategory]);

  const colors = [
    { name: "Green", hex: "#00C12B" },
    { name: "Red", hex: "#F50606" },
    { name: "Yellow", hex: "#F5DD06" },
    { name: "Orange", hex: "#F57906" },
    { name: "Cyan", hex: "#06CAF5" },
    { name: "Blue", hex: "#063AF5" },
    { name: "Purple", hex: "#7D06F5" },
    { name: "Pink", hex: "#F506A4" },
    { name: "White", hex: "#FFFFFF" },
    { name: "Black", hex: "#000000" },
  ];

  return (
    <div className="w-full h-full flex flex-col justify-between bg-white dark:bg-[#0A0A0A] transition-colors">
      <div className="overflow-y-auto pr-2 scrollbar-hide">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-black dark:text-white">
            Filters
          </h2>
          {closeDrawer && (
            <button
              onClick={closeDrawer}
              className="text-black dark:text-white"
            >
              <X size={24} />
            </button>
          )}
        </div>
        <hr className="border-gray-200 dark:border-gray-800 mb-4" />

        {/* Categories */}
        <div className="mb-6">
          <div className="flex justify-between items-center cursor-pointer mb-3">
            <span className="font-medium text-gray-700 dark:text-gray-300">
              Categories
            </span>
            <ChevronDown size={18} className="text-black dark:text-white" />
          </div>
          <ul className="flex flex-col gap-3 text-sm text-gray-500 dark:text-gray-400 max-h-[200px] overflow-y-auto scrollbar-hide">
            <li
              onClick={() => setSelectedCategory("")}
              className={`cursor-pointer hover:text-black dark:hover:text-white ${selectedCategory === "" ? "font-bold text-black dark:text-white" : ""}`}
            >
              All Products
            </li>
            {categories.slice(0, 10).map((cat) => (
              <li
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex justify-between items-center cursor-pointer hover:text-black dark:hover:text-white capitalize ${selectedCategory === cat ? "font-bold text-black dark:text-white" : ""}`}
              >
                {cat.replace(/-/g, " ")} <ChevronRight size={14} />
              </li>
            ))}
          </ul>
        </div>
        <hr className="border-gray-200 dark:border-gray-800 mb-4" />

        {/* Price */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-3">
            <span className="font-medium text-gray-700 dark:text-gray-300">
              Price
            </span>
            <ChevronDown size={18} className="text-black dark:text-white" />
          </div>
          <div className="relative w-full h-1 bg-[#F0F0F0] dark:bg-gray-800 rounded-full mt-6 mb-3">
            <div
              className="absolute left-0 h-full bg-black dark:bg-white rounded-full"
              style={{ width: "60%" }}
            ></div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 bg-white dark:bg-[#0A0A0A] border-2 border-black dark:border-white rounded-full shadow-sm cursor-pointer"></div>
            <div className="absolute left-[60%] top-1/2 -translate-y-1/2 w-5 h-5 bg-white dark:bg-[#0A0A0A] border-2 border-black dark:border-white rounded-full shadow-sm cursor-pointer"></div>
          </div>
          <div className="flex justify-between text-xs font-bold text-black dark:text-white">
            <span>$50</span>
            <span>$200</span>
          </div>
        </div>
        <hr className="border-gray-200 dark:border-gray-800 mb-4" />

        {/* Colors */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-3">
            <span className="font-medium text-gray-700 dark:text-gray-300">
              Colors
            </span>
            <ChevronDown size={18} className="text-black dark:text-white" />
          </div>
          <div className="flex flex-wrap gap-2.5">
            {colors.map((color) => (
              <div
                key={color.name}
                onClick={() => setSelectedColor(color.hex)}
                // 👇 استایل رنگ‌ها دقیقاً به همین شکل روی دکمه اعمال میشه
                style={{ backgroundColor: color.hex }}
                className={`w-8 h-8 rounded-full border border-gray-200 dark:border-gray-700 cursor-pointer flex items-center justify-center shadow-sm ${selectedColor === color.hex ? "ring-1 ring-offset-1 ring-black dark:ring-white dark:ring-offset-[#0A0A0A]" : ""}`}
              >
                {selectedColor === color.hex && (
                  <Check
                    size={14}
                    className={
                      color.name === "White" ? "text-black" : "text-white"
                    }
                  />
                )}
              </div>
            ))}
          </div>
        </div>
        <hr className="border-gray-200 dark:border-gray-800 mb-4" />

        {/* Size */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-3">
            <span className="font-medium text-gray-700 dark:text-gray-300">
              Size
            </span>
            <ChevronDown size={18} className="text-black dark:text-white" />
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              "XX-Small",
              "X-Small",
              "Small",
              "Medium",
              "Large",
              "X-Large",
              "XX-Large",
              "3X-Large",
              "4X-Large",
            ].map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-4 py-2.5 rounded-full text-[11px] font-medium border transition ${selectedSize === size ? "bg-black text-white dark:bg-white dark:text-black border-black dark:border-white" : "bg-[#F0F0F0] dark:bg-[#1A1A1A] text-gray-500 dark:text-gray-400 border-transparent hover:bg-gray-200 dark:hover:bg-gray-800"}`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-200 dark:border-gray-800 mt-4 bg-white dark:bg-[#0A0A0A] sticky bottom-0">
        <button
          onClick={applyFilter}
          className="w-full bg-black dark:bg-white text-white dark:text-black py-3.5 rounded-full font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition"
        >
          Apply Filter
        </button>
      </div>
    </div>
  );
}

export function DesktopSidebar({ categories }: { categories: string[] }) {
  return (
    <aside className="hidden md:block w-[295px] shrink-0 border border-gray-200 dark:border-gray-800 rounded-[20px] p-6 h-fit sticky top-24 bg-white dark:bg-[#0A0A0A] transition-colors">
      <FilterContent categories={categories} />
    </aside>
  );
}

export function MobileFilterButton({ categories }: { categories: string[] }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="md:hidden p-2 rounded-full border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 flex-shrink-0 text-black dark:text-white"
      >
        <SlidersHorizontal size={18} />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex md:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          ></div>
          <div className="relative w-[300px] h-full bg-white dark:bg-[#0A0A0A] p-5 shadow-xl animate-slide-in-left overflow-y-auto">
            <FilterContent
              categories={categories}
              closeDrawer={() => setIsOpen(false)}
            />
          </div>
        </div>
      )}
    </>
  );
}

// *------------------------------------------------
// "use client";
// import { useState, useEffect } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import {
//   ChevronDown,
//   ChevronRight,
//   X,
//   SlidersHorizontal,
//   Check,
// } from "lucide-react";

// function FilterContent({
//   categories,
//   closeDrawer,
// }: {
//   categories: string[];
//   closeDrawer?: () => void;
// }) {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const currentCategory = searchParams.get("category") || "";

//   const [selectedCategory, setSelectedCategory] = useState(currentCategory);
//   const [selectedColor, setSelectedColor] = useState("#00C12B");
//   const [selectedSize, setSelectedSize] = useState("Large");
//   const [selectedStyle, setSelectedStyle] = useState("Casual");

//   const applyFilter = () => {
//     const params = new URLSearchParams(searchParams.toString());
//     if (selectedCategory) params.set("category", selectedCategory);
//     else params.delete("category");
//     params.set("page", "1");
//     router.push(`/shop?${params.toString()}`);
//     if (closeDrawer) closeDrawer();
//   };

//   useEffect(() => {
//     setSelectedCategory(currentCategory);
//   }, [currentCategory]);

//   const colors = [
//     { name: "Green", hex: "#00C12B" },
//     { name: "Red", hex: "#F50606" },
//     { name: "Yellow", hex: "#F5DD06" },
//     { name: "Orange", hex: "#F57906" },
//     { name: "Cyan", hex: "#06CAF5" },
//     { name: "Blue", hex: "#063AF5" },
//     { name: "Purple", hex: "#7D06F5" },
//     { name: "Pink", hex: "#F506A4" },
//     { name: "White", hex: "#FFFFFF" },
//     { name: "Black", hex: "#000000" },
//   ];

//   return (
//     <div className="w-full h-full flex flex-col justify-between bg-white dark:bg-[#0A0A0A] transition-colors">
//       <div className="overflow-y-auto pr-2 scrollbar-hide">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-xl font-bold text-black dark:text-white">
//             Filters
//           </h2>
//           {closeDrawer && (
//             <button
//               onClick={closeDrawer}
//               className="text-black dark:text-white"
//             >
//               <X size={24} />
//             </button>
//           )}
//         </div>
//         <hr className="border-gray-200 dark:border-gray-800 mb-4" />

//         {/* Categories */}
//         <div className="mb-6">
//           <div className="flex justify-between items-center cursor-pointer mb-3">
//             <span className="font-medium text-gray-700 dark:text-gray-300">
//               Categories
//             </span>
//             <ChevronDown size={18} className="text-black dark:text-white" />
//           </div>
//           <ul className="flex flex-col gap-3 text-sm text-gray-500 dark:text-gray-400 max-h-[200px] overflow-y-auto scrollbar-hide">
//             <li
//               onClick={() => setSelectedCategory("")}
//               className={`cursor-pointer hover:text-black dark:hover:text-white ${selectedCategory === "" ? "font-bold text-black dark:text-white" : ""}`}
//             >
//               All Products
//             </li>
//             {categories.slice(0, 10).map((cat) => (
//               <li
//                 key={cat}
//                 onClick={() => setSelectedCategory(cat)}
//                 className={`flex justify-between items-center cursor-pointer hover:text-black dark:hover:text-white capitalize ${selectedCategory === cat ? "font-bold text-black dark:text-white" : ""}`}
//               >
//                 {cat.replace(/-/g, " ")} <ChevronRight size={14} />
//               </li>
//             ))}
//           </ul>
//         </div>
//         <hr className="border-gray-200 dark:border-gray-800 mb-4" />

//         {/* Price */}
//         <div className="mb-6">
//           <div className="flex justify-between items-center mb-3">
//             <span className="font-medium text-gray-700 dark:text-gray-300">
//               Price
//             </span>
//             <ChevronDown size={18} className="text-black dark:text-white" />
//           </div>
//           <div className="relative w-full h-1 bg-[#F0F0F0] dark:bg-gray-800 rounded-full mt-6 mb-3">
//             <div
//               className="absolute left-0 h-full bg-black dark:bg-white rounded-full"
//               style={{ width: "60%" }}
//             ></div>
//             <div className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 bg-white dark:bg-[#0A0A0A] border-2 border-black dark:border-white rounded-full shadow-sm cursor-pointer"></div>
//             <div className="absolute left-[60%] top-1/2 -translate-y-1/2 w-5 h-5 bg-white dark:bg-[#0A0A0A] border-2 border-black dark:border-white rounded-full shadow-sm cursor-pointer"></div>
//           </div>
//           <div className="flex justify-between text-xs font-bold text-black dark:text-white">
//             <span>$50</span>
//             <span>$200</span>
//           </div>
//         </div>
//         <hr className="border-gray-200 dark:border-gray-800 mb-4" />

//         {/* Colors */}
//         <div className="mb-6">
//           <div className="flex justify-between items-center mb-3">
//             <span className="font-medium text-gray-700 dark:text-gray-300">
//               Colors
//             </span>
//             <ChevronDown size={18} className="text-black dark:text-white" />
//           </div>
//           <div className="flex flex-wrap gap-2.5">
//             {colors.map((color) => (
//               <div
//                 key={color.name}
//                 onClick={() => setSelectedColor(color.hex)}
//                 className={`w-8 h-8 rounded-full border border-gray-200 dark:border-gray-700 cursor-pointer flex items-center justify-center shadow-sm ${selectedColor === color.hex ? "ring-1 ring-offset-1 ring-black dark:ring-white dark:ring-offset-[#0A0A0A]" : ""}} style={{ backgroundColor: color.hex }`}
//               >
//                 {selectedColor === color.hex && (
//                   <Check
//                     size={14}
//                     className={
//                       color.name === "White" ? "text-black" : "text-white"
//                     }
//                   />
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>
//         <hr className="border-gray-200 dark:border-gray-800 mb-4" />

//         {/* Size */}
//         <div className="mb-6">
//           <div className="flex justify-between items-center mb-3">
//             <span className="font-medium text-gray-700 dark:text-gray-300">
//               Size
//             </span>
//             <ChevronDown size={18} className="text-black dark:text-white" />
//           </div>
//           <div className="flex flex-wrap gap-2">
//             {[
//               "XX-Small",
//               "X-Small",
//               "Small",
//               "Medium",
//               "Large",
//               "X-Large",
//               "XX-Large",
//               "3X-Large",
//               "4X-Large",
//             ].map((size) => (
//               <button
//                 key={size}
//                 onClick={() => setSelectedSize(size)}
//                 className={`px-4 py-2.5 rounded-full text-[11px] font-medium border transition ${selectedSize === size ? "bg-black text-white dark:bg-white dark:text-black border-black dark:border-white" : "bg-[#F0F0F0] dark:bg-[#1A1A1A] text-gray-500 dark:text-gray-400 border-transparent hover:bg-gray-200 dark:hover:bg-gray-800"}`}
//               >
//                 {size}
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div className="pt-4 border-t border-gray-200 dark:border-gray-800 mt-4 bg-white dark:bg-[#0A0A0A] sticky bottom-0">
//         <button
//           onClick={applyFilter}
//           className="w-full bg-black dark:bg-white text-white dark:text-black py-3.5 rounded-full font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition"
//         >
//           Apply Filter
//         </button>
//       </div>
//     </div>
//   );
// }

// export function DesktopSidebar({ categories }: { categories: string[] }) {
//   return (
//     <aside className="hidden md:block w-[295px] shrink-0 border border-gray-200 dark:border-gray-800 rounded-[20px] p-6 h-fit sticky top-24 bg-white dark:bg-[#0A0A0A] transition-colors">
//       <FilterContent categories={categories} />
//     </aside>
//   );
// }

// export function MobileFilterButton({ categories }: { categories: string[] }) {
//   const [isOpen, setIsOpen] = useState(false);
//   return (
//     <>
//       <button
//         onClick={() => setIsOpen(true)}
//         className="md:hidden p-2 rounded-full border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 flex-shrink-0 text-black dark:text-white"
//       >
//         <SlidersHorizontal size={18} />
//       </button>

//       {isOpen && (
//         <div className="fixed inset-0 z-[100] flex md:hidden">
//           <div
//             className="fixed inset-0 bg-black/50 backdrop-blur-sm"
//             onClick={() => setIsOpen(false)}
//           ></div>
//           <div className="relative w-[300px] h-full bg-white dark:bg-[#0A0A0A] p-5 shadow-xl animate-slide-in-left overflow-y-auto">
//             <FilterContent
//               categories={categories}
//               closeDrawer={() => setIsOpen(false)}
//             />
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// !-----------------------------------------------------------------------------
// ساخت کامپوننت سایدبار فیلترها :
// این کامپوننت در دستکتاپ ثابت ولی در موبایل به صورت دراور از چپ باز میشه :
// ! منطق فیلتر شدن دقیقا به یوآرال  وصله  تا باکلیک روی هر دسته محصولات اون دسته لود بشن :

// "use client";
// import { useState, useEffect } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import {
//   ChevronDown,
//   ChevronRight,
//   X,
//   SlidersHorizontal,
//   Check,
// } from "lucide-react";

// function FilterContent({
//   categories,
//   closeDrawer,
// }: {
//   categories: string[];
//   closeDrawer?: () => void;
// }) {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const currentCategory = searchParams.get("category") || "";
//   // استیت‌ها دقیقا طبق عکس فیگما
//   const [selectedCategory, setSelectedCategory] = useState(currentCategory);
//   const [selectedColor, setSelectedColor] = useState("#00C12B"); // رنگ سبز پیش‌فرض
//   const [selectedSize, setSelectedSize] = useState("Large"); // سایز Large پیش‌فرض
//   const [selectedStyle, setSelectedStyle] = useState("Casual");

//   // هندل کردن دکمه Apply Filter
//   const applyFilter = () => {
//     const params = new URLSearchParams(searchParams.toString());
//     if (selectedCategory) {
//       params.set("category", selectedCategory);
//     } else {
//       params.delete("category");
//     }
//     params.set("page", "1"); // برگشت به صفحه اول
//     router.push(`/shop?${params.toString()}`);
//     if (closeDrawer) closeDrawer(); // بستن دراور در موبایل
//   };

//   // برای اینکه وقتی URL عوض شد، دکمه‌های فیلتر هم آپدیت بشن
//   useEffect(() => {
//     setSelectedCategory(currentCategory);
//   }, [currentCategory]);

//   const colors = [
//     { name: "Green", hex: "#00C12B" },
//     { name: "Red", hex: "#F50606" },
//     { name: "Yellow", hex: "#F5DD06" },
//     { name: "Orange", hex: "#F57906" },
//     { name: "Cyan", hex: "#06CAF5" },
//     { name: "Blue", hex: "#063AF5" },
//     { name: "Purple", hex: "#7D06F5" },
//     { name: "Pink", hex: "#F506A4" },
//     { name: "White", hex: "#FFFFFF" },
//     { name: "Black", hex: "#000000" },
//   ];

//   const sizes = [
//     "XX-Small",
//     "X-Small",
//     "Small",
//     "Medium",
//     "Large",
//     "X-Large",
//     "XX-Large",
//     "3X-Large",
//     "4X-Large",
//   ];
//   const styles = ["Casual", "Formal", "Party", "Gym"];

//   return (
//     <div className="w-full h-full flex flex-col justify-between bg-white">
//       <div className="overflow-y-auto pr-2 scrollbar-hide">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-xl font-bold">Filters</h2>
//           {closeDrawer && (
//             <button onClick={closeDrawer}>
//               <X size={24} />
//             </button>
//           )}
//         </div>
//         <hr className="border-gray-200 mb-4" />

//         {/* Categories */}
//         <div className="mb-6">
//           <div className="flex justify-between items-center cursor-pointer mb-3">
//             <span className="font-medium text-gray-700">Categories</span>
//             <ChevronDown size={18} />
//           </div>
//           <ul className="flex flex-col gap-3 text-sm text-gray-500 max-h-[200px] overflow-y-auto scrollbar-hide">
//             <li
//               onClick={() => setSelectedCategory("")}
//               className={`cursor-pointer hover:text-black ${selectedCategory === "" ? "font-bold text-black" : ""}`}
//             >
//               All Products
//             </li>
//             {categories.slice(0, 10).map((cat) => (
//               <li
//                 key={cat}
//                 onClick={() => setSelectedCategory(cat)}
//                 className={`flex justify-between items-center cursor-pointer hover:text-black capitalize ${selectedCategory === cat ? "font-bold text-black" : ""}`}
//               >
//                 {cat.replace(/-/g, " ")} <ChevronRight size={14} />
//               </li>
//             ))}
//           </ul>
//         </div>
//         <hr className="border-gray-200 mb-4" />

//         {/* Price (اسلایدر دقیقا مثل عکس) */}
//         <div className="mb-6">
//           <div className="flex justify-between items-center mb-3">
//             <span className="font-medium text-gray-700">Price</span>
//             <ChevronDown size={18} />
//           </div>
//           <div className="relative w-full h-1 bg-[#F0F0F0] rounded-full mt-6 mb-3">
//             {/* نوار مشکی پرکننده */}
//             <div
//               className="absolute left-0 h-full bg-black rounded-full"
//               style={{ width: "60%" }}
//             ></div>
//             {/* دستگیره سمت چپ */}
//             <div className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 bg-white border-2 border-black rounded-full shadow-sm cursor-pointer"></div>
//             {/* دستگیره سمت راست */}
//             <div className="absolute left-[60%] top-1/2 -translate-y-1/2 w-5 h-5 bg-white border-2 border-black rounded-full shadow-sm cursor-pointer"></div>
//           </div>
//           <div className="flex justify-between text-xs font-bold text-black">
//             <span>$50</span>
//             <span>$200</span>
//           </div>
//         </div>
//         <hr className="border-gray-200 mb-4" />

//         {/* Colors (با تیک سفید برای رنگ انتخاب شده) */}
//         <div className="mb-6">
//           <div className="flex justify-between items-center mb-3">
//             <span className="font-medium text-gray-700">Colors</span>
//             <ChevronDown size={18} />
//           </div>
//           <div className="flex flex-wrap gap-2.5">
//             {colors.map((color) => (
//               <div
//                 key={color.name}
//                 onClick={() => setSelectedColor(color.hex)}
//                 className={`w-8 h-8 rounded-full border border-gray-200 cursor-pointer flex items-center justify-center shadow-sm ${selectedColor === color.hex ? "ring-1 ring-offset-1 ring-black" : ""}`}
//                 style={{ backgroundColor: color.hex }}
//               >
//                 {selectedColor === color.hex && (
//                   <Check
//                     size={14}
//                     className={
//                       color.name === "White" ? "text-black" : "text-white"
//                     }
//                   />
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>
//         <hr className="border-gray-200 mb-4" />

//         {/* Size (سایز Large فعال است) */}
//         <div className="mb-6">
//           <div className="flex justify-between items-center mb-3">
//             <span className="font-medium text-gray-700">Size</span>
//             <ChevronDown size={18} />
//           </div>
//           <div className="flex flex-wrap gap-2">
//             {sizes.map((size) => (
//               <button
//                 key={size}
//                 onClick={() => setSelectedSize(size)}
//                 className={`px-4 py-2.5 rounded-full text-[11px] font-medium border transition ${selectedSize === size ? "bg-black text-white border-black" : "bg-[#F0F0F0] text-gray-500 border-transparent hover:bg-gray-200"}`}
//               >
//                 {size}
//               </button>
//             ))}
//           </div>
//         </div>
//         <hr className="border-gray-200 mb-4" />

//         {/* Dress Style */}
//         <div className="mb-6">
//           <div className="flex justify-between items-center mb-3">
//             <span className="font-medium text-gray-700">Dress Style</span>
//             <ChevronDown size={18} />
//           </div>
//           <ul className="flex flex-col gap-3 text-sm text-gray-500">
//             {styles.map((style) => (
//               <li
//                 key={style}
//                 onClick={() => setSelectedStyle(style)}
//                 className={`flex justify-between items-center cursor-pointer hover:text-black ${selectedStyle === style ? "font-bold text-black" : ""}`}
//               >
//                 {style} <ChevronRight size={14} />
//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>

//       <div className="pt-4 border-t border-gray-200 mt-4 bg-white sticky bottom-0">
//         <button
//           onClick={applyFilter}
//           className="w-full bg-black text-white py-3.5 rounded-full font-medium hover:bg-gray-800 transition cursor-pointer"
//         >
//           Apply Filter
//         </button>
//       </div>
//     </div>
//   );
// }

// export function DesktopSidebar({ categories }: { categories: string[] }) {
//   return (
//     <aside className="hidden md:block w-[295px] shrink-0 border border-gray-200 rounded-[20px] p-6 h-fit sticky top-24">
//       <FilterContent categories={categories} />
//     </aside>
//   );
// }
// export function MobileFilterButton({ categories }: { categories: string[] }) {
//   const [isOpen, setIsOpen] = useState(false);
//   return (
//     <>
//       <button
//         onClick={() => setIsOpen(true)}
//         className="md:hidden p-2 rounded-full border border-gray-200 hover:bg-gray-50 flex-shrink-0"
//       >
//         <SlidersHorizontal size={18} />
//       </button>

//       {isOpen && (
//         <div className="fixed inset-0 z-[100] flex md:hidden">
//           <div
//             className="fixed inset-0 bg-black/50"
//             onClick={() => setIsOpen(false)}
//           ></div>
//           <div className="relative w-[300px] h-full bg-white p-5 shadow-xl animate-slide-in-left overflow-y-auto">
//             <FilterContent
//               categories={categories}
//               closeDrawer={() => setIsOpen(false)}
//             />
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

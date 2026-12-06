// * استفاده از ست کوانتیتی برای ضد ضربه بودن تعداد:
"use client";
import { useState } from "react";
import { Star, Minus, Plus } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import toast from "react-hot-toast";

export default function ProductInfo({ product }: { product: any }) {
  const [selectedSize, setSelectedSize] = useState("Large");
  const [selectedColor, setSelectedColor] = useState("Olive Green");
  const [quantity, setQuantity] = useState(1);

  const { addItem, openCart } = useCartStore((state) => state);

  const sizes = ["Small", "Medium", "Large", "X-Large"];
  const colors = [
    { name: "Olive Green", hex: "#4F4631" },
    { name: "Dark Green", hex: "#314F4A" },
    { name: "Navy Blue", hex: "#31344F" },
  ];

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      quantity,
      size: selectedSize,
      color: selectedColor,
    });
    openCart();
    toast.success("Product added to cart successfully!");
  };

  return (
    <div className="w-full md:w-1/2 flex flex-col transition-colors">
      <h1 className="text-3xl md:text-[40px] font-black uppercase mb-3 text-black dark:text-white">
        {product.title}
      </h1>

      <div className="flex items-center gap-2 mb-4">
        <div className="flex text-[#FFC633]">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={18}
              fill={
                i < Math.round(product.rating || 4.5) ? "currentColor" : "none"
              }
              stroke="currentColor"
            />
          ))}
        </div>
        <span className="text-sm text-black dark:text-white">
          {product.rating || "4.5"}/5
        </span>
      </div>

      <div className="flex items-center gap-3 mb-6">
        <span className="text-2xl md:text-[32px] font-bold text-black dark:text-white">
          ${product.price}
        </span>
        <span className="text-2xl md:text-[32px] font-bold text-gray-300 dark:text-gray-600 line-through">
          ${Math.round(product.price * 1.5)}
        </span>
        <span className="text-[#FF3333] bg-[#FF3333]/10 dark:bg-[#FF3333]/20 text-sm px-3 py-1 rounded-full font-medium">
          -40%
        </span>
      </div>

      <p className="text-gray-500 dark:text-gray-400 text-sm md:text-base leading-relaxed mb-6">
        This graphic t-shirt which is perfect for any occasion. Crafted from a
        soft and breathable fabric, it offers superior comfort and style.
      </p>

      <hr className="border-gray-200 dark:border-gray-800 mb-6 transition-colors" />

      <div className="mb-6">
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-3">
          Select Colors
        </p>
        <div className="flex gap-3">
          {colors.map((color) => (
            <button
              key={color.name}
              onClick={() => setSelectedColor(color.name)}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition ${
                selectedColor === color.name
                  ? "ring-2 ring-black dark:ring-white ring-offset-2 dark:ring-offset-[#0A0A0A]"
                  : ""
              }`}
              style={{ backgroundColor: color.hex }}
            >
              {selectedColor === color.name && (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="3"
                >
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>

      <hr className="border-gray-200 dark:border-gray-800 mb-6 transition-colors" />

      <div className="mb-6">
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-3">
          Choose Size
        </p>
        <div className="grid grid-cols-4 gap-2 md:gap-3">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`py-2.5 md:py-3 px-1 md:px-6 rounded-full text-xs md:text-sm font-medium transition-colors w-full text-center ${
                selectedSize === size
                  ? "bg-black text-white dark:bg-white dark:text-black"
                  : "bg-[#F0F0F0] dark:bg-[#1A1A1A] text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <hr className="border-gray-200 dark:border-gray-800 mb-6 transition-colors" />

      <div className="flex items-center gap-4">
        <div className="flex items-center justify-between bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white rounded-full px-4 py-3 w-[120px] transition-colors">
          {/* 👇 دکمه‌های کم و زیاد کردن با تابع دقیق */}
          <button onClick={() => setQuantity((prev) => Math.max(1, prev - 1))} aria-label="Decrease quntity">
            <Minus size={18} />
          </button>
          <span className="font-medium">{quantity}</span>
          <button onClick={() => setQuantity((prev) => prev + 1)} aria-label="Increase quntity">
            <Plus size={18} />
          </button>
        </div>
        <button
          onClick={handleAddToCart}
          className="flex-1 bg-black dark:bg-white text-white dark:text-black py-3.5 rounded-full font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition flex items-center justify-center gap-2"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
 
// !-------------------------------------------------------
// کامپوننت اطلاعات و سبد خرید :مشخصات :مشکل شمارنده
// "use client";
// import { useState } from "react";
// import { Star, Minus, Plus, ShoppingCart } from "lucide-react";
// import { useCartStore } from "@/store/cartStore";
// import toast from "react-hot-toast";

// export default function ProductInfo({ product }: { product: any }) {
//   const [selectedSize, setSelectedSize] = useState("Large");
//   const [selectedColor, setSelectedColor] = useState("Olive Green");
//   const [quantity, setQuantity] = useState(1);

//   const { addItem, openCart } = useCartStore((state) => state);

//   const sizes = ["Small", "Medium", "Large", "X-Large"];
//   const colors = [
//     { name: "Olive Green", hex: "#4F4631" },
//     { name: "Dark Green", hex: "#314F4A" },
//     { name: "Navy Blue", hex: "#31344F" },
//   ];

//   const handleAddToCart = () => {
//     addItem({
//       id: product.id,
//       title: product.title,
//       price: product.price,
//       thumbnail: product.thumbnail,
//       quantity,
//       size: selectedSize,
//       color: selectedColor,
//     });
//     openCart();
//     toast.success("Product added to cart successfully!");
//   };

//   return (
//     <div className="w-full md:w-1/2 flex flex-col transition-colors">
//       <h1 className="text-3xl md:text-[40px] font-black uppercase mb-3 text-black dark:text-white">
//         {product.title}
//       </h1>

//       <div className="flex items-center gap-2 mb-4">
//         <div className="flex text-[#FFC633]">
//           {[...Array(5)].map((_, i) => (
//             <Star
//               key={i}
//               size={18}
//               fill={
//                 i < Math.round(product.rating || 4.5) ? "currentColor" : "none"
//               }
//               stroke="currentColor"
//             />
//           ))}
//         </div>
//         <span className="text-sm text-black dark:text-white">
//           {product.rating || "4.5"}/5
//         </span>
//       </div>

//       <div className="flex items-center gap-3 mb-6">
//         <span className="text-2xl md:text-[32px] font-bold text-black dark:text-white">
//           ${product.price}
//         </span>
//         <span className="text-2xl md:text-[32px] font-bold text-gray-300 dark:text-gray-600 line-through">
//           ${Math.round(product.price * 1.5)}
//         </span>
//         <span className="text-[#FF3333] bg-[#FF3333]/10 dark:bg-[#FF3333]/20 text-sm px-3 py-1 rounded-full font-medium">
//           -40%
//         </span>
//       </div>

//       <p className="text-gray-500 dark:text-gray-400 text-sm md:text-base leading-relaxed mb-6">
//         This graphic t-shirt which is perfect for any occasion. Crafted from a
//         soft and breathable fabric, it offers superior comfort and style.
//       </p>

//       <hr className="border-gray-200 dark:border-gray-800 mb-6 transition-colors" />

//       {/* انتخاب رنگ */}
//       <div className="mb-6">
//         <p className="text-gray-500 dark:text-gray-400 text-sm mb-3">
//           Select Colors
//         </p>
//         <div className="flex gap-3">
//           {colors.map((color) => (
//             <button
//               key={color.name}
//               onClick={() => setSelectedColor(color.name)}
//               className={`w-10 h-10 rounded-full flex items-center justify-center transition ${
//                 selectedColor === color.name
//                   ? "ring-2 ring-black dark:ring-white ring-offset-2 dark:ring-offset-[#0A0A0A]"
//                   : ""
//               }`}
//               style={{ backgroundColor: color.hex }}
//             >
//               {selectedColor === color.name && (
//                 <svg
//                   width="16"
//                   height="16"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="white"
//                   strokeWidth="3"
//                 >
//                   <polyline points="20 6 9 17 4 12"></polyline>
//                 </svg>
//               )}
//             </button>
//           ))}
//         </div>
//       </div>

//       <hr className="border-gray-200 dark:border-gray-800 mb-6 transition-colors" />

//       {/* انتخاب سایز */}
//       <div className="mb-6">
//         <p className="text-gray-500 dark:text-gray-400 text-sm mb-3">
//           Choose Size
//         </p>
//         <div className="grid grid-cols-4 gap-2 md:gap-3">
//           {sizes.map((size) => (
//             <button
//               key={size}
//               onClick={() => setSelectedSize(size)}
//               // 👇 استایل تم تاریک/روشن برای سایزها 👇
//               className={`py-2.5 md:py-3 px-1 md:px-6 rounded-full text-xs md:text-sm font-medium transition-colors w-full text-center ${
//                 selectedSize === size
//                   ? "bg-black text-white dark:bg-white dark:text-black"
//                   : "bg-[#F0F0F0] dark:bg-[#1A1A1A] text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800"
//               }`}
//             >
//               {size}
//             </button>
//           ))}
//         </div>
//       </div>

//       <hr className="border-gray-200 dark:border-gray-800 mb-6 transition-colors" />

//       {/* تعداد و افزودن */}
//       <div className="flex items-center gap-4">
//         {/* 👇 استایل تم تاریک/روشن برای دکمه تعداد 👇 */}
//         <div className="flex items-center justify-between bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white rounded-full px-4 py-3 w-[120px] transition-colors">
//           <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
//             <Minus size={18} />
//           </button>
//           <span className="font-medium">{quantity}</span>
//           <button onClick={() => setQuantity(quantity + 1)}>
//             <Plus size={18} />
//           </button>
//         </div>
//         <button
//           onClick={handleAddToCart}
//           className="flex-1 bg-black dark:bg-white text-white dark:text-black py-3.5 rounded-full font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition flex items-center justify-center gap-2"
//         >
//           Add to Cart
//         </button>
//       </div>
//     </div>
//   );
// }

// !--------------------------------------------------------------------
// "use client";
// import { useState } from "react";
// import { Star, Minus, Plus, ShoppingCart } from "lucide-react";
// import { useCartStore } from "@/store/cartStore";
// import toast from "react-hot-toast";

// export default function ProductInfo({ product }: { product: any }) {
//   const [selectedSize, setSelectedSize] = useState("Large");
//   const [selectedColor, setSelectedColor] = useState("Olive Green");
//   const [quantity, setQuantity] = useState(1);
//   const { addItem, openCart } = useCartStore((state) => state);

//   const sizes = ["Small", "Medium", "Large", "X-Large"];
//   const colors = [
//     { name: "Olive Green", hex: "#4F4631" },
//     { name: "Dark Green", hex: "#314F4A" },
//     { name: "Navy Blue", hex: "#31344F" },
//   ];

//   const handleAddToCart = () => {
//     addItem({
//       id: product.id,
//       title: product.title,
//       price: product.price,
//       thumbnail: product.thumbnail,
//       quantity,
//       size: selectedSize,
//       color: selectedColor,
//     });
//     // alert("Added to cart!"); // جایگزین الرت با  توست : کامنت شود این
//     openCart(); // منو کشویی باز بشه
//     toast.success("Product added to cart successfully!");
//   };

//   return (
//     <div className="w-full md:w-1/2 flex flex-col">
//       <h1 className="text-3xl md:text-[40px] font-black uppercase mb-3">
//         {product.title}
//       </h1>

//       {/* امتیاز */}
//       <div className="flex items-center gap-2 mb-4">
//         <div className="flex text-[#FFC633]">
//           {[...Array(5)].map((_, i) => (
//             <Star
//               key={i}
//               size={18}
//               fill={i < 4 ? "currentColor" : "none"}
//               stroke="currentColor"
//             />
//           ))}
//         </div>
//         <span className="text-sm">4.5/5</span>
//       </div>

//       {/* قیمت */}
//       <div className="flex items-center gap-3 mb-6">
//         <span className="text-2xl md:text-[32px] font-bold">
//           ${product.price}
//         </span>
//         <span className="text-2xl md:text-[32px] font-bold text-gray-300 line-through">
//           $300
//         </span>
//         <span className="text-[#FF3333] bg-[#FF3333]/10 text-sm px-3 py-1 rounded-full font-medium">
//           -40%
//         </span>
//       </div>

//       <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-6">
//         This graphic t-shirt which is perfect for any occasion. Crafted from a
//         soft and breathable fabric, it offers superior comfort and style.
//       </p>

//       <hr className="border-gray-200 mb-6" />

//       {/* انتخاب رنگ */}
//       <div className="mb-6">
//         <p className="text-gray-500 text-sm mb-3">Select Colors</p>
//         <div className="flex gap-3">
//           {colors.map((color) => (
//             <button
//               key={color.name}
//               onClick={() => setSelectedColor(color.name)}
//               className={`w-10 h-10 rounded-full flex items-center justify-center ${
//                 selectedColor === color.name
//                   ? "ring-2 ring-black ring-offset-2"
//                   : ""
//               }`}
//               style={{ backgroundColor: color.hex }}
//             >
//               {selectedColor === color.name && (
//                 <svg
//                   width="16"
//                   height="16"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="white"
//                   strokeWidth="3"
//                 >
//                   <polyline points="20 6 9 17 4 12"></polyline>
//                 </svg>
//               )}
//             </button>
//           ))}
//         </div>
//       </div>

//       <hr className="border-gray-200 mb-6" />

//       {/* انتخاب سایز */}
//       <div className="mb-6 grid">
//         <p className="text-gray-500 text-sm mb-3">Choose Size</p>
//         <div className="grid grid-cols-4 gap-2 md:gap-3">
//           {sizes.map((size) => (
//             <button
//               key={size}
//               onClick={() => setSelectedSize(size)}
//               className={`px-2 py-3 rounded-full text-sm font-medium transition ${
//                 selectedSize === size
//                   ? "bg-black text-white"
//                   : "bg-[#F0F0F0] text-gray-600 hover:bg-gray-200"
//               }`}
//             >
//               {size}
//             </button>
//           ))}
//         </div>
//       </div>

//       <hr className="border-gray-200 mb-6" />

//       {/* تعداد و دکمه افزودن */}
//       <div className="flex items-center gap-4">
//         <div className="flex items-center justify-between bg-[#F0F0F0] rounded-full px-4 py-3 w-[120px]">
//           <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
//             <Minus size={18} />
//           </button>
//           <span className="font-medium">{quantity}</span>
//           <button onClick={() => setQuantity(quantity + 1)}>
//             <Plus size={18} />
//           </button>
//         </div>
//         <button
//           onClick={handleAddToCart}
//           className="flex-1 bg-black text-white py-3.5 rounded-full font-medium hover:bg-gray-800 transition flex items-center justify-center gap-2"
//         >
//           Add to Cart
//         </button>
//       </div>
//     </div>
//   );
// }

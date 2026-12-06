// !دسترسی پذیری : بستن منوها با اسکیپ و فوکس روی بستن ":::"
"use client";
import { useEffect, useRef } from "react";
import { useCartStore } from "@/store/cartStore";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function MiniCart() {
  const { items, isCartOpen, closeCart, removeItem, updateQuantity } =
    useCartStore();
  const subtotal = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // 👇 ۱. مدیریت دکمه Escape و فوکوس
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isCartOpen) {
        closeCart();
      }
    };

    if (isCartOpen) {
      document.addEventListener("keydown", handleKeyDown);
      // فوکوس روی دکمه بستن
      setTimeout(() => closeButtonRef.current?.focus(), 100);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={closeCart}
      ></div>

      <div className="relative w-full max-w-[400px] h-full bg-white dark:bg-[#0A0A0A] shadow-2xl flex flex-col animate-slide-in-right transition-colors">
        <div className="flex justify-between items-center p-5 border-b border-gray-200 dark:border-gray-800">
          <h2 className="text-xl font-black uppercase text-black dark:text-white">
            Your Cart ({items.length})
          </h2>
          <button
            ref={closeButtonRef}
            onClick={closeCart}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition text-black dark:text-white"
            aria-label="Close cart" // 👈 برای نابینایان
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
          {items.length === 0 ? (
            <p className="text-center text-gray-500 dark:text-gray-400 mt-10">
              Your cart is empty.
            </p>
          ) : (
            items.map((item) => (
              <div
                key={`${item.id}-${item.size}-${item.color}`}
                className="flex gap-3 border-b border-gray-100 dark:border-gray-800 pb-4 transition-colors"
              >
                <div className="relative w-20 h-20 bg-[#F0EEED] dark:bg-[#1A1A1A] rounded-lg overflow-hidden shrink-0">
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    className="object-contain p-1"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-sm line-clamp-1 pr-2 text-black dark:text-white">
                      {item.title}
                    </h4>
                    <button
                      onClick={() => removeItem(item.id, item.size, item.color)}
                      className="text-red-500 hover:text-red-700 transition"
                      aria-label={`Remove ${item.title} from cart`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Size: {item.size} | Color: {item.color}
                  </p>
                  <div className="flex justify-between items-center mt-2">
                    <span className="font-bold text-black dark:text-white">
                      ${item.price}
                    </span>
                    <div className="flex items-center gap-3 bg-[#F0F0F0] dark:bg-[#1A1A1A] rounded-full px-2 py-1 text-black dark:text-white transition-colors">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.size,
                            item.color,
                            item.quantity - 1,
                          )
                        }
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-sm font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.size,
                            item.color,
                            item.quantity + 1,
                          )
                        }
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-5 border-t border-gray-200 dark:border-gray-800 bg-[#F9F9F9] dark:bg-[#1A1A1A] transition-colors">
            <div className="flex justify-between items-center mb-4 font-bold text-lg text-black dark:text-white">
              <span>Subtotal</span>
              <span>${subtotal}</span>
            </div>
            <div className="flex flex-col gap-2">
              <Link
                href="/checkout"
                onClick={closeCart}
                className="w-full bg-black dark:bg-white text-white dark:text-black py-3 rounded-full text-center font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition"
              >
                Checkout
              </Link>
              <Link
                href="/cart"
                onClick={closeCart}
                className="w-full bg-white dark:bg-transparent text-black dark:text-white border border-gray-300 dark:border-gray-700 py-3 rounded-full text-center font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition"
              >
                View Cart
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
// ---------------------------------------------------------------
// اصلاح دکمه ها و پس زمینه و متن ها ::
// "use client";
// import { useCartStore } from "@/store/cartStore";
// import { X, Minus, Plus, Trash2 } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";

// export default function MiniCart() {
//   const { items, isCartOpen, closeCart, removeItem, updateQuantity } =
//     useCartStore();
//   const subtotal = items.reduce(
//     (acc, item) => acc + item.price * item.quantity,
//     0,
//   );

//   if (!isCartOpen) return null;

//   return (
//     <div className="fixed inset-0 z-[100] flex justify-end">
//       <div
//         className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
//         onClick={closeCart}
//       ></div>

//       <div className="relative w-full max-w-[400px] h-full bg-white dark:bg-[#0A0A0A] shadow-2xl flex flex-col animate-slide-in-right transition-colors">
//         <div className="flex justify-between items-center p-5 border-b border-gray-200 dark:border-gray-800">
//           <h2 className="text-xl font-black uppercase text-black dark:text-white">
//             Your Cart ({items.length})
//           </h2>
//           <button
//             onClick={closeCart}
//             className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition text-black dark:text-white"
//           >
//             <X size={24} />
//           </button>
//         </div>

//         <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
//           {items.length === 0 ? (
//             <p className="text-center text-gray-500 dark:text-gray-400 mt-10">
//               Your cart is empty.
//             </p>
//           ) : (
//             items.map((item) => (
//               <div
//                 key={`${item.id}-${item.size}-${item.color}`}
//                 className="flex gap-3 border-b border-gray-100 dark:border-gray-800 pb-4 transition-colors"
//               >
//                 <div className="relative w-20 h-20 bg-[#F0EEED] dark:bg-[#1A1A1A] rounded-lg overflow-hidden shrink-0">
//                   <Image
//                     src={item.thumbnail}
//                     alt={item.title}
//                     fill
//                     className="object-contain p-1"
//                   />
//                 </div>
//                 <div className="flex-1 flex flex-col justify-between">
//                   <div className="flex justify-between items-start">
//                     <h4 className="font-bold text-sm line-clamp-1 pr-2 text-black dark:text-white">
//                       {item.title}
//                     </h4>
//                     <button
//                       onClick={() => removeItem(item.id, item.size, item.color)}
//                       className="text-red-500 hover:text-red-700 transition"
//                     >
//                       <Trash2 size={16} />
//                     </button>
//                   </div>
//                   <p className="text-xs text-gray-500 dark:text-gray-400">
//                     Size: {item.size} | Color: {item.color}
//                   </p>
//                   <div className="flex justify-between items-center mt-2">
//                     <span className="font-bold text-black dark:text-white">
//                       ${item.price}
//                     </span>
//                     {/* 👇 دکمه‌های تعداد در تم تاریک 👇 */}
//                     <div className="flex items-center gap-3 bg-[#F0F0F0] dark:bg-[#1A1A1A] rounded-full px-2 py-1 text-black dark:text-white transition-colors">
//                       <button
//                         onClick={() =>
//                           updateQuantity(
//                             item.id,
//                             item.size,
//                             item.color,
//                             item.quantity - 1,
//                           )
//                         }
//                       >
//                         <Minus size={14} />
//                       </button>
//                       <span className="text-sm font-medium">
//                         {item.quantity}
//                       </span>
//                       <button
//                         onClick={() =>
//                           updateQuantity(
//                             item.id,
//                             item.size,
//                             item.color,
//                             item.quantity + 1,
//                           )
//                         }
//                       >
//                         <Plus size={14} />
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>

//         {items.length > 0 && (
//           <div className="p-5 border-t border-gray-200 dark:border-gray-800 bg-[#F9F9F9] dark:bg-[#1A1A1A] transition-colors">
//             <div className="flex justify-between items-center mb-4 font-bold text-lg text-black dark:text-white">
//               <span>Subtotal</span>
//               <span>${subtotal}</span>
//             </div>
//             <div className="flex flex-col gap-2">
//               <Link
//                 href="/checkout"
//                 onClick={closeCart}
//                 className="w-full bg-black dark:bg-white text-white dark:text-black py-3 rounded-full text-center font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition"
//               >
//                 Checkout
//               </Link>
//               <Link
//                 href="/cart"
//                 onClick={closeCart}
//                 className="w-full bg-white dark:bg-transparent text-black dark:text-white border border-gray-300 dark:border-gray-700 py-3 rounded-full text-center font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition"
//               >
//                 View Cart
//               </Link>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// *----------------------------------------------------------------------------------
// "use client";
// import { useCartStore } from "@/store/cartStore";
// import { X, Minus, Plus, Trash2 } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";

// export default function MiniCart() {
//   const { items, isCartOpen, closeCart, removeItem, updateQuantity } =
//     useCartStore();

//   const subtotal = items.reduce(
//     (acc, item) => acc + item.price * item.quantity,
//     0,
//   );

//   if (!isCartOpen) return null;

//   return (
//     <div className="fixed inset-0 z-[100] flex justify-end">
//       {/* بک‌گراند تاریک */}
//       <div
//         className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
//         onClick={closeCart}
//       ></div>

//       {/* پنل کشویی */}
//       <div className="relative w-full max-w-[400px] h-full bg-white shadow-2xl flex flex-col animate-slide-in-right">
//         {/* هدر */}
//         <div className="flex justify-between items-center p-5 border-b border-gray-200">
//           <h2 className="text-xl font-black uppercase">
//             Your Cart ({items.length})
//           </h2>
//           <button
//             onClick={closeCart}
//             className="p-2 hover:bg-gray-100 rounded-full transition"
//           >
//             <X size={24} />
//           </button>
//         </div>

//         {/* لیست محصولات */}
//         <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
//           {items.length === 0 ? (
//             <p className="text-center text-gray-500 mt-10">
//               Your cart is empty.
//             </p>
//           ) : (
//             items.map((item) => (
//               <div
//                 key={`${item.id}-${item.size}-${item.color}`}
//                 className="flex gap-3 border-b border-gray-100 pb-4"
//               >
//                 <div className="relative w-20 h-20 bg-[#F0EEED] rounded-lg overflow-hidden shrink-0">
//                   <Image
//                     src={item.thumbnail}
//                     alt={item.title}
//                     fill
//                     className="object-contain p-1"
//                   />
//                 </div>
//                 <div className="flex-1 flex flex-col justify-between">
//                   <div className="flex justify-between items-start">
//                     <h4 className="font-bold text-sm line-clamp-1 pr-2">
//                       {item.title}
//                     </h4>
//                     <button
//                       onClick={() => removeItem(item.id, item.size, item.color)}
//                       className="text-red-500 hover:text-red-700"
//                     >
//                       <Trash2 size={16} />
//                     </button>
//                   </div>
//                   <p className="text-xs text-gray-500">
//                     Size: {item.size} | Color: {item.color}
//                   </p>
//                   <div className="flex justify-between items-center mt-2">
//                     <span className="font-bold">${item.price}</span>
//                     <div className="flex items-center gap-3 bg-[#F0F0F0] rounded-full px-2 py-1">
//                       <button
//                         onClick={() =>
//                           updateQuantity(
//                             item.id,
//                             item.size,
//                             item.color,
//                             item.quantity - 1,
//                           )
//                         }
//                       >
//                         <Minus size={14} />
//                       </button>
//                       <span className="text-sm font-medium">
//                         {item.quantity}
//                       </span>
//                       <button
//                         onClick={() =>
//                           updateQuantity(
//                             item.id,
//                             item.size,
//                             item.color,
//                             item.quantity + 1,
//                           )
//                         }
//                       >
//                         <Plus size={14} />
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>

//         {/* فوتر و دکمه‌ها */}
//         {items.length > 0 && (
//           <div className="p-5 border-t border-gray-200 bg-[#F9F9F9]">
//             <div className="flex justify-between items-center mb-4 font-bold text-lg">
//               <span>Subtotal</span>
//               <span>${subtotal}</span>
//             </div>
//             <div className="flex flex-col gap-2">
//               <Link
//                 href="/checkout"
//                 onClick={closeCart}
//                 className="w-full bg-black text-white py-3 rounded-full text-center font-medium hover:bg-gray-800 transition"
//               >
//                 Checkout
//               </Link>
//               <Link
//                 href="/cart"
//                 onClick={closeCart}
//                 className="w-full bg-white text-black border border-gray-300 py-3 rounded-full text-center font-medium hover:bg-gray-50 transition"
//               >
//                 View Cart
//               </Link>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

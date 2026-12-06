// ! برداشتن یوز اردر استور ::: و اتصال به سوپابیس ::  ثبت سفارش در دیتابیس
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { supabase } from "@/lib/supabaseClient"; // 👈 اتصال به سوپابیس
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const discountAmount = subtotal * 0.2;
  const deliveryFee = 15;
  const total = subtotal - discountAmount + deliveryFee;

  if (items.length === 0) {
    return (
      <div className="max-w-[1240px] mx-auto px-4 py-20 text-center flex flex-col items-center">
        <h1 className="text-3xl md:text-4xl font-black uppercase mb-4 text-black dark:text-white transition-colors">
          Your Cart is Empty
        </h1>
        <Link
          href="/shop"
          className="bg-black dark:bg-white text-white dark:text-black px-8 py-3.5 rounded-full font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition mt-4"
        >
          Go back to Shop
        </Link>
      </div>
    );
  }

  // 👇 فقط منطق این تابع تغییر کرده (ذخیره در دیتابیس) 👇
  // const handlePlaceOrder = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setIsProcessing(true);

  //   try {
  //     // گرفتن کاربر لاگین شده
  //     const {
  //       data: { user: authUser },
  //     } = await supabase.auth.getUser();

  //     if (!authUser) {
  //       toast.error("You must be logged in to place an order.");
  //       router.push("/login");
  //       return;
  //     }

  //     // درج سفارش در جدول orders دیتابیس سوپابیس
  //     const { error } = await supabase.from("orders").insert({
  //       user_id: authUser.id,
  //       items: items, // آرایه محصولات (به صورت jsonb ذخیره میشه)
  //       total_amount: total,
  //       status: "Processing",
  //     });

  //     if (error) throw error;

  //     clearCart();
  //     toast.success("Order placed successfully! Thank you for shopping.", {
  //       duration: 4000,
  //     });
  //     router.push("/profile");
  //   } catch (err: any) {
  //     toast.error("Failed to place order. Please try again.");
  //     console.error(err);
  //   } finally {
  //     setIsProcessing(false);
  //   }
  // };

  // ! تابع هندل پلیس اردر :::
  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      // 👈 دریافت سشن معتبر کاربر قبل از ارسال درخواست
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError || !session) {
        toast.error("Please log in again to place an order.");
        router.push("/login");
        return;
      }

      const authUser = session.user;

      // درج سفارش در جدول orders
      const { error } = await supabase.from("orders").insert({
        user_id: authUser.id, // 👈 استفاده از آیدی کاربر از سشن معتبر
        items: items,
        total_amount: total,
        status: "Processing",
      });

      if (error) {
        // چاپ جزئیات کامل خطا برای عیب‌یابی
        console.error("Supabase Insert Error:", JSON.stringify(error, null, 2));
        throw error;
      }

      clearCart();
      toast.success("Order placed successfully! Thank you for shopping.", {
        duration: 4000,
      });
      router.push("/profile");
    } catch (err: any) {
      toast.error("Failed to place order. Please try again.");
      console.error("Full Error:", err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-[1240px] mx-auto px-4 md:px-0 py-10 transition-colors">
      <h1 className="text-3xl md:text-[40px] font-black uppercase mb-8 text-black dark:text-white transition-colors">
        Checkout
      </h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* فرم اطلاعات ارسال */}
        <div className="flex-1">
          <form onSubmit={handlePlaceOrder} className="flex flex-col gap-8">
            <div>
              <h2 className="text-xl font-bold mb-4 text-black dark:text-white transition-colors">
                Shipping Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="First Name"
                  defaultValue={user?.firstName || ""}
                  required
                  className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition-colors"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  defaultValue={user?.lastName || ""}
                  required
                  className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition-colors"
                />
              </div>
              <div className="flex flex-col gap-4">
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition-colors"
                />
                <input
                  type="text"
                  placeholder="Street Address"
                  required
                  className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition-colors"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="City"
                    required
                    className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition-colors"
                  />
                  <input
                    type="text"
                    placeholder="Postal Code"
                    required
                    className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition-colors"
                  />
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-4 text-black dark:text-white transition-colors">
                Payment Details
              </h2>
              <div className="bg-[#F0F0F0] dark:bg-[#1A1A1A] rounded-2xl p-4 md:p-6 flex flex-col gap-4 transition-colors">
                <label className="flex items-center gap-3 bg-white dark:bg-[#0A0A0A] p-4 rounded-xl border border-gray-200 dark:border-gray-800 cursor-pointer transition-colors">
                  <input
                    type="radio"
                    name="payment"
                    id="card"
                    defaultChecked
                    className="w-4 h-4 accent-black dark:accent-white"
                  />
                  <span className="font-medium text-sm text-black dark:text-white">
                    Credit / Debit Card
                  </span>
                </label>
                <label className="flex items-center gap-3 p-4 rounded-xl cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    id="paypal"
                    className="w-4 h-4 accent-black dark:accent-white"
                  />
                  <span className="font-medium text-sm text-black dark:text-white">
                    PayPal
                  </span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full bg-black dark:bg-white text-white dark:text-black py-4 rounded-full font-medium text-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition flex items-center justify-center gap-2 mt-4 disabled:opacity-70"
            >
              {isProcessing ? "Processing..." : ` Pay $${total.toFixed(0)}`}
              {!isProcessing && <ArrowRight size={20} />}
            </button>
          </form>
        </div>

        {/* خلاصه سفارش */}
        <div className="w-full lg:w-[450px] shrink-0 border border-gray-200 dark:border-gray-800 rounded-[20px] p-6 h-fit sticky top-24 transition-colors">
          <h2 className="text-xl font-bold mb-6 text-black dark:text-white transition-colors">
            Order Summary
          </h2>

          <div className="flex flex-col gap-4 max-h-[350px] overflow-y-auto scrollbar-hide mb-6 pr-2">
            {items.map((item) => (
              <div
                key={`${item.id}-${item.size}`}
                className="flex gap-4 items-center"
              >
                <div className="relative w-[70px] h-[70px] bg-[#F0EEED] dark:bg-[#1A1A1A] rounded-lg overflow-hidden shrink-0 transition-colors">
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    className="object-contain p-1"
                  />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-sm md:text-base line-clamp-1 text-black dark:text-white">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Qty: {item.quantity} | Size: {item.size}
                  </p>
                  <p className="text-sm font-bold mt-1 text-black dark:text-white">
                    ${item.price * item.quantity}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <hr className="border-gray-200 dark:border-gray-800 my-4 transition-colors" />

          <div className="flex flex-col gap-3 text-sm mb-4 transition-colors">
            <div className="flex justify-between text-black dark:text-white">
              <span className="text-gray-500 dark:text-gray-400">Subtotal</span>
              <span className="font-bold">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-black dark:text-white">
              <span className="text-gray-500 dark:text-gray-400">
                Discount (-20%)
              </span>
              <span className="font-bold text-[#FF3333]">
                -${discountAmount.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-black dark:text-white">
              <span className="text-gray-500 dark:text-gray-400">
                Delivery Fee
              </span>
              <span className="font-bold">${deliveryFee.toFixed(2)}</span>
            </div>
          </div>

          <hr className="border-gray-200 dark:border-gray-800 my-4 transition-colors" />

          <div className="flex justify-between items-center font-bold text-xl text-black dark:text-white transition-colors">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// todo --------------------------------------------------------------
// !  سفارشات :
// ! ساخت صحفه تسویه حساب : + theme :

// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { useCartStore } from "@/store/cartStore";
// import { useAuthStore } from "@/store/authStore";
// import { useOrderStore } from "@/store/orderStore";
// import { ArrowRight, Check } from "lucide-react";
// import Link from "next/link";
// import Image from "next/image"; // 👈 استفاده از Image برای حل مشکل عکس
// import toast from "react-hot-toast";

// export default function CheckoutPage() {
//   const router = useRouter();
//   const { items, clearCart } = useCartStore();
//   const { user } = useAuthStore();
//   const addOrder = useOrderStore((state) => state.addOrder);
//   const [isProcessing, setIsProcessing] = useState(false);

//   // محاسبات مالی
//   const subtotal = items.reduce(
//     (acc, item) => acc + item.price * item.quantity,
//     0,
//   );
//   const discountAmount = subtotal * 0.2;
//   const deliveryFee = 15;
//   const total = subtotal - discountAmount + deliveryFee;

//   // اگر سبد خرید خالی بود
//   if (items.length === 0) {
//     return (
//       <div className="max-w-[1240px] mx-auto px-4 py-20 text-center flex flex-col items-center">
//         <h1 className="text-3xl md:text-4xl font-black uppercase mb-4 text-black dark:text-white transition-colors">
//           Your Cart is Empty
//         </h1>
//         <Link
//           href="/shop"
//           className="bg-black dark:bg-white text-white dark:text-black px-8 py-3.5 rounded-full font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition mt-4"
//         >
//           Go back to Shop
//         </Link>
//       </div>
//     );
//   }

//   const handlePlaceOrder = (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsProcessing(true);

//     // شبیه‌سازی پروسه پرداخت
//     setTimeout(() => {
//       addOrder({
//         id: `ORD-${Math.floor(Math.random() * 1000000)}`,
//         date: new Date().toLocaleDateString("en-US", {
//           year: "numeric",
//           month: "long",
//           day: "numeric",
//         }),
//         items: [...items],
//         total: total,
//         status: "Processing",
//       });

//       clearCart();
//       toast.success("Order placed successfully! Thank you for shopping.", {
//         duration: 4000,
//       });
//       router.push("/profile");
//     }, 2000);
//   };

//   return (
//     <div className="max-w-[1240px] mx-auto px-4 md:px-0 py-10 transition-colors">
//       <h1 className="text-3xl md:text-[40px] font-black uppercase mb-8 text-black dark:text-white transition-colors">
//         Checkout
//       </h1>

//       <div className="flex flex-col lg:flex-row gap-8">
//         {/* ================= فرم اطلاعات ارسال (سمت چپ) ================= */}
//         <div className="flex-1">
//           <form onSubmit={handlePlaceOrder} className="flex flex-col gap-8">
//             {/* Shipping Info */}
//             <div>
//               <h2 className="text-xl font-bold mb-4 text-black dark:text-white transition-colors">
//                 Shipping Information
//               </h2>

//               {/* 👇 اصلاح گرید و عرض فیلدها 👇 */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
//                 <input
//                   type="text"
//                   placeholder="First Name"
//                   defaultValue={user?.firstName || ""}
//                   required
//                   className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition-colors"
//                 />
//                 <input
//                   type="text"
//                   placeholder="Last Name"
//                   defaultValue={user?.lastName || ""}
//                   required
//                   className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition-colors"
//                 />
//               </div>

//               <div className="flex flex-col gap-4">
//                 <input
//                   type="email"
//                   placeholder="Email Address"
//                   required
//                   className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition-colors"
//                 />
//                 <input
//                   type="text"
//                   placeholder="Street Address"
//                   required
//                   className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition-colors"
//                 />

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <input
//                     type="text"
//                     placeholder="City"
//                     required
//                     className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition-colors"
//                   />
//                   <input
//                     type="text"
//                     placeholder="Postal Code"
//                     required
//                     className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition-colors"
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Payment Details */}
//             <div>
//               <h2 className="text-xl font-bold mb-4 text-black dark:text-white transition-colors">
//                 Payment Details
//               </h2>
//               <div className="bg-[#F0F0F0] dark:bg-[#1A1A1A] rounded-2xl p-4 md:p-6 flex flex-col gap-4 transition-colors">
//                 <label className="flex items-center gap-3 bg-white dark:bg-[#0A0A0A] p-4 rounded-xl border border-gray-200 dark:border-gray-800 cursor-pointer transition-colors">
//                   <input
//                     type="radio"
//                     name="payment"
//                     id="card"
//                     defaultChecked
//                     className="w-4 h-4 accent-black dark:accent-white"
//                   />
//                   <span className="font-medium text-sm text-black dark:text-white">
//                     Credit / Debit Card
//                   </span>
//                 </label>
//                 <label className="flex items-center gap-3 p-4 rounded-xl cursor-pointer">
//                   <input
//                     type="radio"
//                     name="payment"
//                     id="paypal"
//                     className="w-4 h-4 accent-black dark:accent-white"
//                   />
//                   <span className="font-medium text-sm text-black dark:text-white">
//                     PayPal
//                   </span>
//                 </label>
//               </div>
//             </div>

//             <button
//               type="submit"
//               disabled={isProcessing}
//               className="w-full bg-black dark:bg-white text-white dark:text-black py-4 rounded-full font-medium text-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition flex items-center justify-center gap-2 mt-4 disabled:opacity-70"
//             >
//               {isProcessing ? "Processing..." : `Pay $${total.toFixed(0)}`}
//               {!isProcessing && <ArrowRight size={20} />}
//             </button>
//           </form>
//         </div>

//         {/* ================= خلاصه سفارش (سمت راست) ================= */}
//         <div className="w-full lg:w-[450px] shrink-0 border border-gray-200 dark:border-gray-800 rounded-[20px] p-6 h-fit sticky top-24 transition-colors">
//           <h2 className="text-xl font-bold mb-6 text-black dark:text-white transition-colors">
//             Order Summary
//           </h2>

//           <div className="flex flex-col gap-4 max-h-[350px] overflow-y-auto scrollbar-hide mb-6 pr-2">
//             {items.map((item) => (
//               <div
//                 key={`${item.id}-${item.size}`}
//                 className="flex gap-4 items-center"
//               >
//                 {/* 👇 حل مشکل عکس با استفاده از Next Image 👇 */}
//                 <div className="relative w-[70px] h-[70px] bg-[#F0EEED] dark:bg-[#1A1A1A] rounded-lg overflow-hidden shrink-0 transition-colors">
//                   <Image
//                     src={item.thumbnail}
//                     alt={item.title}
//                     fill
//                     className="object-contain p-1"
//                   />
//                 </div>
//                 <div className="flex-1">
//                   <h4 className="font-bold text-sm md:text-base line-clamp-1 text-black dark:text-white">
//                     {item.title}
//                   </h4>
//                   <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
//                     Qty: {item.quantity} <span className="mx-1">|</span> Size:{" "}
//                     {item.size}
//                   </p>
//                   <p className="text-sm font-bold mt-1 text-black dark:text-white">
//                     ${item.price * item.quantity}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <hr className="border-gray-200 dark:border-gray-800 my-4 transition-colors" />

//           <div className="flex flex-col gap-3 text-sm mb-4 transition-colors">
//             <div className="flex justify-between text-black dark:text-white">
//               <span className="text-gray-500 dark:text-gray-400">Subtotal</span>
//               <span className="font-bold">${subtotal.toFixed(2)}</span>
//             </div>
//             <div className="flex justify-between text-black dark:text-white">
//               <span className="text-gray-500 dark:text-gray-400">
//                 Discount (-20%)
//               </span>
//               <span className="font-bold text-[#FF3333]">
//                 -${discountAmount.toFixed(2)}
//               </span>
//             </div>
//             <div className="flex justify-between text-black dark:text-white">
//               <span className="text-gray-500 dark:text-gray-400">
//                 Delivery Fee
//               </span>
//               <span className="font-bold">${deliveryFee.toFixed(2)}</span>
//             </div>
//           </div>

//           <hr className="border-gray-200 dark:border-gray-800 my-4 transition-colors" />

//           <div className="flex justify-between items-center font-bold text-xl text-black dark:text-white transition-colors">
//             <span>Total</span>
//             <span>${total.toFixed(2)}</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// !-------------------------------------------------------------------------------------
// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { useCartStore } from "@/store/cartStore";
// import { useAuthStore } from "@/store/authStore";
// import { ArrowRight, CheckCircle2 } from "lucide-react";
// import Link from "next/link";
// import toast from "react-hot-toast";
// import { useOrderStore } from "@/store/orderStore"; // 👈

// export default function CheckoutPage() {
//   const router = useRouter();
//   const { items, clearCart } = useCartStore();
//   const { user } = useAuthStore();
//   const [isProcessing, setIsProcessing] = useState(false);
//   const addOrder = useOrderStore((state) => state.addOrder); // 👈
//   // محاسبات مالی
//   const subtotal = items.reduce(
//     (acc, item) => acc + item.price * item.quantity,
//     0,
//   );
//   const discountAmount = subtotal * 0.2;
//   const deliveryFee = 15;
//   const total = subtotal - discountAmount + deliveryFee;

//   // اگر سبد خرید خالی بود
//   if (items.length === 0) {
//     return (
//       <div className="max-w-[1240px] mx-auto px-4 py-20 text-center flex flex-col items-center">
//         <h1 className="text-3xl font-black uppercase mb-4">
//           Your Cart is Empty
//         </h1>
//         <Link
//           href="/shop"
//           className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition mt-4"
//         >
//           Go back to Shop
//         </Link>
//       </div>
//     );
//   }

//   // ! تغیر تابع برای بحث سفارشات ::
//   const handlePlaceOrder = (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsProcessing(true);

//     // شبیه‌سازی پروسه پرداخت
//     setTimeout(() => {
//       // 👇 ذخیره سفارش در استور 👇
//       addOrder({
//         id: ` ORD-${Math.floor(Math.random() * 1000000)}`, // تولید شماره سفارش تصادفی
//         date: new Date().toLocaleDateString("en-US", {
//           year: "numeric",
//           month: "long",
//           day: "numeric",
//         }),
//         items: [...items],
//         total: total,
//         status: "Processing",
//       });

//       clearCart();
//       toast.success("Order placed successfully! Thank you for shopping.", {
//         duration: 4000,
//       });
//       router.push("/profile"); // 👈 هدایت به پروفایل به جای صفحه اصلی
//     }, 2000);
//   };
//   // ------------------------
//   // const handlePlaceOrder = (e: React.FormEvent) => {
//   //   e.preventDefault();
//   //   setIsProcessing(true);

//   //   // شبیه‌سازی پروسه پرداخت (تاخیر 2 ثانیه‌ای)
//   //   setTimeout(() => {
//   //     clearCart();
//   //     toast.success("Order placed successfully! Thank you for shopping.", {
//   //       duration: 4000,
//   //     });
//   //     router.push("/");
//   //   }, 2000);
//   // };

//   return (
//     <div className="max-w-[1240px] mx-auto px-4 md:px-0 py-10">
//       <h1 className="text-3xl md:text-[40px] font-black uppercase mb-8">
//         Checkout
//       </h1>

//       <div className="flex flex-col lg:flex-row gap-8">
//         {/* فرم اطلاعات ارسال (سمت چپ) */}
//         <div className="flex-1">
//           <form onSubmit={handlePlaceOrder} className="flex flex-col gap-6">
//             <div>
//               <h2 className="text-xl font-bold mb-4">Shipping Information</h2>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <input
//                   type="text"
//                   placeholder="First Name"
//                   defaultValue={user?.firstName || ""}
//                   required
//                   // className="w-full bg-[#F0F0F0] rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/20 text-sm"
//                   className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition"
//                 />

//                 <input
//                   type="text"
//                   placeholder="Last Name"
//                   defaultValue={user?.lastName || ""}
//                   required
//                   className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition"
//                 />
//               </div>
//               <input
//                 type="email"
//                 placeholder="Email Address"
//                 required
//                 className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition"
//               />
//               <input
//                 type="text"
//                 placeholder="Street Address"
//                 required
//                 className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition"
//               />
//               <div className="grid grid-cols-2 gap-4 mt-4">
//                 <input
//                   type="text"
//                   placeholder="City"
//                   required
//                   className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition"
//                 />
//                 <input
//                   type="text"
//                   placeholder="Postal Code"
//                   required
//                   className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition"
//                 />
//               </div>
//             </div>

//             <div className="mt-4">
//               <h2 className="text-xl font-bold mb-4">Payment Details</h2>
//               <div className="bg-[#F0F0F0] rounded-2xl p-4 md:p-6 flex flex-col gap-4">
//                 <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-200">
//                   <input
//                     type="radio"
//                     name="payment"
//                     id="card"
//                     defaultChecked
//                     // className="w-4 h-4 accent-black"
//                     className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition"
//                   />
//                   <label htmlFor="card" className="font-medium text-sm">
//                     Credit / Debit Card
//                   </label>
//                 </div>
//                 <div className="flex items-center gap-3 p-3 rounded-xl">
//                   <input
//                     type="radio"
//                     name="payment"
//                     id="paypal"
//                     // className="w-4 h-4 accent-black"
//                     className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition"
//                   />
//                   <label htmlFor="paypal" className="font-medium text-sm">
//                     PayPal
//                   </label>
//                 </div>
//               </div>
//             </div>

//             <button
//               type="submit"
//               disabled={isProcessing}
//               className="w-full bg-black text-white py-4 rounded-full font-medium text-lg hover:bg-gray-800 transition flex items-center justify-center gap-2 mt-6 disabled:opacity-70"
//             >
//               {isProcessing ? "Processing..." : `Pay $${total.toFixed(0)}`}
//               {!isProcessing && <ArrowRight size={20} />}
//             </button>
//           </form>
//         </div>

//         {/* خلاصه سفارش (سمت راست) */}
//         <div className="w-full lg:w-[400px] shrink-0 border border-gray-200 rounded-[20px] p-6 h-fit sticky top-24">
//           <h2 className="text-xl font-bold mb-4">Order Summary</h2>

//           <div className="flex flex-col gap-4 max-h-[300px] overflow-y-auto scrollbar-hide mb-4">
//             {items.map((item) => (
//               <div
//                 key={`${item.id}-${item.size}`}
//                 className="flex gap-3 items-center"
//               >
//                 <div className="w-16 h-16 bg-[#F0EEED] rounded-lg overflow-hidden shrink-0">
//                   <img
//                     src={`item.thumbnail`}
//                     alt={`item.title`}
//                     className="w-full h-full object-contain p-1"
//                   />
//                 </div>
//                 <div className="flex-1">
//                   <h4 className="font-bold text-sm line-clamp-1">{`item.title`}</h4>
//                   <p className="text-xs text-gray-500">
//                     Qty: {`item.quantity`} | Size: {`item.size`}
//                   </p>
//                 </div>
//                 <span className="font-bold text-sm">
//                   ${`item.price * item.quantity`}
//                 </span>
//               </div>
//             ))}
//           </div>

//           <hr className="border-gray-200 my-4" />

//           <div className="flex flex-col gap-3 text-sm mb-4">
//             <div className="flex justify-between">
//               <span className="text-gray-500">Subtotal</span>
//               <span className="font-bold">${subtotal}</span>
//             </div>
//             <div className="flex justify-between">
//               <span className="text-gray-500">Discount</span>
//               <span className="font-bold text-[#FF3333]">
//                 -${discountAmount.toFixed(0)}
//               </span>
//             </div>
//             <div className="flex justify-between">
//               <span className="text-gray-500">Delivery</span>
//               <span className="font-bold">${deliveryFee}</span>
//             </div>
//           </div>

//           <hr className="border-gray-200 my-4" />

//           <div className="flex justify-between items-center font-bold text-lg">
//             <span>Total</span>
//             <span>${total.toFixed(0)}</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

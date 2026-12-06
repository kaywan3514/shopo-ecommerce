// گذاشتن دکمه اسکیپ برای موبایل : و دکمه هایی که ایکن دارند رو :aria-label :بدیم::

// ! کامپوننت هدر : اضافه کردن دکمه تم به هدر :

"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  ChevronDown,
  X,
  LogOut,
  Heart,
} from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { ThemeToggle } from "./ThemeToggle"; // 👈 ایمپورت دکمه تم
import { useEffect } from "react"; // ایمپورت :
import { supabase } from "@/lib/supabaseClient"; // 👈 این خط رو اضافه کن
export default function Header() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { items, openCart } = useCartStore((state) => state);
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);
  const wishlistItems = useWishlistStore((state) => state.items);
  const { user, isAuthenticated, logout } = useAuthStore();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) router.push(`/shop?q=${searchQuery.trim()}`);
  };

  // const handleLogout = () => {
  //   logout();
  //   router.push("/");
  //   setIsMobileMenuOpen(false);
  // };
  // ! سیستم خروج از از سوپابیس :
  const handleLogout = async () => {
    await supabase.auth.signOut(); // 👈 این خط، کاربر رو از دیتابیس خارج میکنه
    logout(); // پاک کردن استور محلی
    router.push("/");
    setIsMobileMenuOpen(false);
  };
  const navLinks = [
    { name: "Shop", href: "/shop", hasDropdown: true },
    { name: "On Sale", href: "/sale", hasDropdown: false },
    { name: "New Arrivals", href: "/new", hasDropdown: false },
    { name: "Brands", href: "/brands", hasDropdown: false },
  ];
  // 👇 اضافه کردن مدیریت Escape برای منوی موبایل
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <header className="w-full relative">
      <div className="bg-black text-white text-[10px] md:text-sm py-2 px-2 md:px-4 text-center relative flex items-center justify-center w-full">
        <p className="truncate">
          Sign up and get 20% off to your first order.{" "}
          <Link href="#" className="underline font-medium hidden md:inline">
            Sign Up Now
          </Link>
        </p>
      </div>

      {/* 👇 بک‌گراند هدر برای حالت تاریک 👇 */}
      <div className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-[#0A0A0A] sticky top-0 z-50 w-full transition-colors duration-300">
        <div className="max-w-[1240px] mx-auto px-4 md:px-0">
          <div className="flex items-center justify-between gap-2 md:gap-4 h-[60px] md:h-[80px] w-full">
            <div className="flex items-center gap-2 md:gap-4 shrink-0 text-black dark:text-white">
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="md:hidden p-1 -ml-1"
              >
                <Menu size={24} />
              </button>
              <Link
                href="/"
                className="text-xl md:text-[32px] font-black tracking-tighter"
              >
                SHOP.CO
              </Link>
            </div>

            <nav className="hidden md:flex items-center gap-6 text-base font-medium shrink-0 text-black dark:text-white">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="flex items-center gap-1 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  {link.name} {link.hasDropdown && <ChevronDown size={16} />}
                </Link>
              ))}
            </nav>

            <form
              onSubmit={handleSearch}
              className="hidden md:flex flex-1 max-w-[450px] bg-[#F0F0F0] dark:bg-[#1A1A1A] rounded-full px-4 h-[48px] items-center gap-3 transition-colors"
            >
              <button type="submit">
                <Search
                  size={20}
                  className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition"
                />
              </button>
              <input
                type="text"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent outline-none w-full text-sm text-black dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400"
              />
            </form>

            <div className="flex items-center gap-3 md:gap-4 text-black dark:text-white shrink-0 transition-colors">
              <button
                onClick={() => {
                  const q = prompt("Search for products:");
                  if (q) router.push(`/shop?q=${q}`);
                }}
                className="md:hidden"
                aria-label="Search"
              >
                <Search size={22} />
              </button>

              {/* 👇 دکمه تغییر تم 👇 */}
              <ThemeToggle />

              <Link
                href="/wishlist"
                className="relative"
                aria-label="View wishlist"
              >
                <Heart size={22} className="md:w-6 md:h-6" />
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#FF3333] text-white text-[10px] md:text-xs font-bold w-[18px] h-[18px] md:w-5 md:h-5 flex items-center justify-center rounded-full">
                    {wishlistItems.length}
                  </span>
                )}
              </Link>

              <button
                onClick={openCart}
                className="relative"
                aria-label="Open cart"
              >
                <ShoppingCart size={22} className="md:w-6 md:h-6" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#FF3333] text-white text-[10px] md:text-xs font-bold w-[18px] h-[18px] md:w-5 md:h-5 flex items-center justify-center rounded-full">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* 👇 اصلاح باگ خط ۱۲۴ (حذف سه نقطه ها) 👇 */}
              {isAuthenticated ? (
                <div className="flex items-center gap-2">
                  <Link
                    href="/profile"
                    className="hidden md:block text-sm font-medium hover:text-gray-500 dark:hover:text-gray-300 transition-colors"
                  >
                    Hi, {user?.firstName}
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-gray-500 hover:text-red-500 transition"
                    title="Logout"
                  >
                    <LogOut size={22} className="md:w-5 md:h-5" />
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  <User size={22} className="md:w-6 md:h-6" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* منوی موبایل (با استایل تم تاریک) */}
      <div
        className={`fixed inset-0 bg-black/50 z-[90] transition-opacity duration-300 md:hidden ${isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}} onClick={() => setIsMobileMenuOpen(false)`}
      ></div>
      <div
        className={`fixed top-0 left-0 h-full w-[280px] bg-white dark:bg-[#0A0A0A] z-[100] shadow-2xl transform transition-transform duration-300 ease-in-out md:hidden flex flex-col ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-800">
          <span className="text-2xl font-black tracking-tighter text-black dark:text-white">
            SHOP.CO
          </span>
          {/* <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-1 text-gray-500 hover:text-black dark:hover:text-white"
          >
            <X size={24} />
          </button> */}
          {/* دکمه منوی موبایل : اضفه کردن ویژگی اریا لیبل : */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden text-black dark:text-white p-1 -ml-1"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
        <nav className="flex flex-col p-5 gap-6 text-lg font-medium mt-2 text-black dark:text-white">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-between hover:text-gray-500 dark:hover:text-gray-300 transition-colors"
            >
              {link.name}{" "}
              {link.hasDropdown && (
                <ChevronDown size={20} className="text-gray-400" />
              )}
            </Link>
          ))}
        </nav>
        <div className="mt-auto p-5 border-t border-gray-100 dark:border-gray-800 text-black dark:text-white">
          {isAuthenticated ? (
            <div className="flex flex-col gap-4">
              <Link
                href="/profile"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-3 font-bold hover:text-gray-500 transition-colors"
              >
                <User size={22} /> {user?.firstName} {user?.lastName}
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 text-red-500 font-medium"
              >
                <LogOut size={22} /> Logout
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 text-lg font-medium hover:text-gray-500 dark:hover:text-gray-300"
            >
              <User size={22} /> Login / Register
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

// *--------------------------------------------------------------------
// ! علاقه مندی ها اضافه شد :
// "use client";
// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";
// import {
//   Search,
//   ShoppingCart,
//   User,
//   Menu,
//   ChevronDown,
//   X,
//   LogOut,
//   Heart,
// } from "lucide-react";
// import { useCartStore } from "@/store/cartStore";
// import { useAuthStore } from "@/store/authStore";
// import { useWishlistStore } from "@/store/wishlistStore"; // 👈 ایمپورت استور ویش‌لیست
// export default function Header() {
//   const router = useRouter();
//   const [searchQuery, setSearchQuery] = useState("");
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   // 👇 گرفتن اطلاعات از استورها
//   const { items, openCart } = useCartStore((state) => state);
//   const totalItems = items.reduce((total, item) => total + item.quantity, 0);

//   const wishlistItems = useWishlistStore((state) => state.items); // 👈 گرفتن تعداد علاقه‌مندی‌ها
//   const { user, isAuthenticated, logout } = useAuthStore();

//   const handleSearch = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (searchQuery.trim()) {
//       router.push(`/shop?q=${searchQuery.trim()}`);
//     }
//   };

//   const handleLogout = () => {
//     logout();
//     router.push("/");
//     setIsMobileMenuOpen(false);
//   };

//   const navLinks = [
//     { name: "Shop", href: "/shop", hasDropdown: true },
//     { name: "On Sale", href: "/sale", hasDropdown: false },
//     { name: "New Arrivals", href: "/new", hasDropdown: false },
//     { name: "Brands", href: "/brands", hasDropdown: false },
//   ];

//   return (
//     <header className="w-full relative">
//       {/* نوار مشکی بالا */}
//       <div className="bg-black text-white text-[10px] md:text-sm py-2 px-2 md:px-4 text-center relative flex items-center justify-center w-full">
//         <p className="truncate">
//           Sign up and get 20% off to your first order.{" "}
//           <Link href="#" className="underline font-medium hidden md:inline">
//             Sign Up Now
//           </Link>
//         </p>
//       </div>

//       {/* منوی سفید */}
//       <div className="border-b border-gray-200 bg-white sticky top-0 z-50 w-full">
//         <div className="max-w-[1240px] mx-auto px-4 md:px-0">
//           <div className="flex items-center justify-between gap-2 md:gap-4 h-[60px] md:h-[80px] w-full">
//             {/* سمت چپ: منوی موبایل + لوگو */}
//             <div className="flex items-center gap-2 md:gap-4 shrink-0">
//               <button
//                 onClick={() => setIsMobileMenuOpen(true)}
//                 className="md:hidden text-black p-1 -ml-1"
//               >
//                 <Menu size={24} />
//               </button>
//               <Link
//                 href="/"
//                 className="text-xl md:text-[32px] font-black tracking-tighter"
//               >
//                 SHOP.CO
//               </Link>
//             </div>

//             {/* منوی دسکتاپ */}
//             <nav className="hidden md:flex items-center gap-6 text-base font-medium shrink-0">
//               {navLinks.map((link) => (
//                 <Link
//                   key={link.name}
//                   href={link.href}
//                   className="flex items-center gap-1 hover:text-gray-600"
//                 >
//                   {link.name} {link.hasDropdown && <ChevronDown size={16} />}
//                 </Link>
//               ))}
//             </nav>

//             {/* باکس سرچ دسکتاپ */}
//             <form
//               onSubmit={handleSearch}
//               className="hidden md:flex flex-1 max-w-[450px] bg-[#F0F0F0] rounded-full px-4 h-[48px] items-center gap-3"
//             >
//               <button type="submit">
//                 <Search
//                   size={20}
//                   className="text-gray-500 hover:text-black transition"
//                 />
//               </button>
//               <input
//                 type="text"
//                 placeholder="Search for products..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="bg-transparent outline-none w-full text-sm placeholder:text-gray-500"
//               />
//             </form>

//             {/* سمت راست: آیکن‌ها */}
//             <div className="flex items-center gap-3 md:gap-4 text-black shrink-0">
//               <button
//                 onClick={() => {
//                   const q = prompt("Search for products:");
//                   if (q) router.push(`/shop?q=${q}`);
//                 }}
//                 className="md:hidden"
//               >
//                 <Search size={22} />
//               </button>

//               {/* 👇 آیکن علاقه‌مندی‌ها (قلب) 👇 */}
//               <Link href="/wishlist" className="relative">
//                 <Heart size={22} className="md:w-6 md:h-6" />
//                 {wishlistItems.length > 0 && (
//                   <span className="absolute -top-2 -right-2 bg-[#FF3333] text-white text-[10px] md:text-xs font-bold w-[18px] h-[18px] md:w-5 md:h-5 flex items-center justify-center rounded-full">
//                     {wishlistItems.length}
//                   </span>
//                 )}
//               </Link>

//               {/* 👇 آیکن سبد خرید (که با کلیک باز میشه) 👇 */}
//               <button onClick={openCart} className="relative">
//                 <ShoppingCart size={22} className="md:w-6 md:h-6" />
//                 {totalItems > 0 && (
//                   <span className="absolute -top-2 -right-2 bg-[#FF3333] text-white text-[10px] md:text-xs font-bold w-[18px] h-[18px] md:w-5 md:h-5 flex items-center justify-center rounded-full">
//                     {totalItems}
//                   </span>
//                 )}
//               </button>

//               {/* وضعیت کاربر */}
//               {/* {isAuthenticated ? (
//                 <div className="flex items-center gap-3">
//                   <span className="hidden md:block text-sm font-medium">
//                     Hi, {user?.firstName}
//                   </span>
//                   <button
//                     onClick={handleLogout}
//                     className="text-gray-500 hover:text-red-500 transition"
//                     title="Logout"
//                   >
//                     <LogOut size={22} className="md:w-5 md:h-5" />
//                   </button>
//                 </div>
//               ) : (
//                 <Link href="/login" className="hover:text-gray-600">
//                   <User size={22} className="md:w-6 md:h-6" />
//                 </Link>
//               )} */}
//               {/* //! وضعیت کاربر : وقتی کاربر روی اسمش کلیک کرد بره به پنل کاربری: */}
//               {isAuthenticated ? (
//                 <div className="flex items-center gap-3">
//                   {/* 👇 لینک به پروفایل 👇 */}
//                   <Link
//                     href="/profile"
//                     className="hidden md:block text-sm font-medium hover:text-gray-500 transition-colors"
//                   >
//                     Hi, {user?.firstName}
//                   </Link>
//                   <button
//                     onClick={handleLogout}
//                     className="text-gray-500 hover:text-red-500 transition"
//                     title="Logout"
//                   >
//                     <LogOut size={22} className="md:w-5 md:h-5" />
//                   </button>
//                 </div>
//               ) : (
//                 <Link href="/login" className="hover:text-gray-600">
//                   <User size={22} className="md:w-6 md:h-6" />
//                 </Link>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ================= منوی موبایل ================= */}
//       <div
//         className={`fixed inset-0 bg-black/50 z-[90] transition-opacity duration-300 md:hidden ${
//           isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
//         }`}
//         onClick={() => setIsMobileMenuOpen(false)}
//       ></div>

//       <div
//         className={`fixed top-0 left-0 h-full w-[280px] bg-white z-[100] shadow-2xl transform transition-transform duration-300 ease-in-out md:hidden flex flex-col ${
//           isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
//         }`}
//       >
//         <div className="flex items-center justify-between p-5 border-b border-gray-100">
//           <span className="text-2xl font-black tracking-tighter">SHOP.CO</span>
//           <button
//             onClick={() => setIsMobileMenuOpen(false)}
//             className="p-1 text-gray-500 hover:text-black"
//           >
//             <X size={24} />
//           </button>
//         </div>

//         <nav className="flex flex-col p-5 gap-6 text-lg font-medium mt-2">
//           {navLinks.map((link) => (
//             <Link
//               key={link.name}
//               href={link.href}
//               onClick={() => setIsMobileMenuOpen(false)}
//               className="flex items-center justify-between hover:text-gray-500 transition-colors"
//             >
//               {link.name}
//               {link.hasDropdown && (
//                 <ChevronDown size={20} className="text-gray-400" />
//               )}
//             </Link>
//           ))}
//         </nav>

//         <div className="mt-auto p-5 border-t border-gray-100">
//           {isAuthenticated ? (
//             <div className="flex flex-col gap-4">
//               <div className="flex items-center gap-3">
//                 <User size={22} />
//                 <span className="font-bold">
//                   {user?.firstName} {user?.lastName}
//                 </span>
//               </div>
//               <button
//                 onClick={handleLogout}
//                 className="flex items-center gap-3 text-red-500 font-medium"
//               >
//                 <LogOut size={22} /> Logout
//               </button>
//             </div>
//           ) : (
//             <Link
//               href="/login"
//               onClick={() => setIsMobileMenuOpen(false)}
//               className="flex items-center gap-3 text-lg font-medium hover:text-gray-500"
//             >
//               <User size={22} /> Login / Register
//             </Link>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// }

// ---------------------------------------------------------------------------
//"use client";
// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";
// import {
//   Search,
//   ShoppingCart,
//   User,
//   Menu,
//   ChevronDown,
//   X,
//   LogOut,
// } from "lucide-react";
// import { useCartStore } from "@/store/cartStore";
// import { useAuthStore } from "@/store/authStore"; // 👈 ایمپورت استور احراز هویت

// export default function Header() {
//   const router = useRouter();
//   const [searchQuery, setSearchQuery] = useState("");
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   const { items, openCart } = useCartStore((state) => state);
//   const totalItems = items.reduce((total, item) => total + item.quantity, 0);

//   // 👇 گرفتن اطلاعات کاربر
//   const { user, isAuthenticated, logout } = useAuthStore();

//   const handleSearch = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (searchQuery.trim()) {
//       router.push(`/shop?q=${searchQuery.trim()}`);
//     }
//   };

//   const handleLogout = () => {
//     logout();
//     router.push("/");
//     setIsMobileMenuOpen(false);
//   };

//   const navLinks = [
//     { name: "Shop", href: "/shop", hasDropdown: true },
//     { name: "On Sale", href: "/sale", hasDropdown: false },
//     { name: "New Arrivals", href: "/new", hasDropdown: false },
//     { name: "Brands", href: "/brands", hasDropdown: false },
//   ];

//   return (
//     <header className="w-full relative">
//       <div className="bg-black text-white text-[10px] md:text-sm py-2 px-2 md:px-4 text-center relative flex items-center justify-center w-full">
//         <p className="truncate">
//           Sign up and get 20% off to your first order.{" "}
//           <Link href="#" className="underline font-medium hidden md:inline">
//             Sign Up Now
//           </Link>
//         </p>
//       </div>

//       <div className="border-b border-gray-200 bg-white sticky top-0 z-50 w-full">
//         <div className="max-w-[1240px] mx-auto px-4 md:px-0">
//           <div className="flex items-center justify-between gap-2 md:gap-4 h-[60px] md:h-[80px] w-full">
//             <div className="flex items-center gap-2 md:gap-4 shrink-0">
//               <button
//                 onClick={() => setIsMobileMenuOpen(true)}
//                 className="md:hidden text-black p-1 -ml-1"
//               >
//                 <Menu size={24} />
//               </button>
//               <Link
//                 href="/"
//                 className="text-xl md:text-[32px] font-black tracking-tighter"
//               >
//                 SHOP.CO
//               </Link>
//             </div>

//             <nav className="hidden md:flex items-center gap-6 text-base font-medium shrink-0">
//               {navLinks.map((link) => (
//                 <Link
//                   key={link.name}
//                   href={link.href}
//                   className="flex items-center gap-1 hover:text-gray-600"
//                 >
//                   {link.name} {link.hasDropdown && <ChevronDown size={16} />}
//                 </Link>
//               ))}
//             </nav>

//             <form
//               onSubmit={handleSearch}
//               className="hidden md:flex flex-1 max-w-[450px] bg-[#F0F0F0] rounded-full px-4 h-[48px] items-center gap-3"
//             >
//               <button type="submit">
//                 <Search
//                   size={20}
//                   className="text-gray-500 hover:text-black transition"
//                 />
//               </button>
//               <input
//                 type="text"
//                 placeholder="Search for products..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="bg-transparent outline-none w-full text-sm placeholder:text-gray-500"
//               />
//             </form>

//             <div className="flex items-center gap-3 md:gap-4 text-black shrink-0">
//               <button
//                 onClick={() => {
//                   const q = prompt("Search for products:");
//                   if (q) router.push(`/shop?q=${q}`);
//                 }}
//                 className="md:hidden"
//               >
//                 <Search size={22} />
//               </button>
//               {/* سبد خرید کشویی باز  بشه */}
//               <button onClick={openCart} className="relative">
//                 <ShoppingCart size={22} className="md:w-6 md:h-6" />
//                 {totalItems > 0 && (
//                   <span className="absolute -top-2 -right-2 bg-[#FF3333] text-white text-[10px] md:text-xs font-bold w-[18px] h-[18px] md:w-5 md:h-5 flex items-center justify-center rounded-full">
//                     {totalItems}
//                   </span>
//                 )}
//               </button>

//               {/* <Link href="/cart" className="relative">
//                 <ShoppingCart size={22} className="md:w-6 md:h-6" />
//                 {totalItems > 0 && (
//                   <span className="absolute -top-2 -right-2 bg-[#FF3333] text-white text-[10px] md:text-xs font-bold w-[18px] h-[18px] md:w-5 md:h-5 flex items-center justify-center rounded-full">
//                     {totalItems}
//                   </span>
//                 )}
//               </Link> */}
//               {/* 👇 نمایش وضعیت کاربر در هدر 👇 */}
//               {isAuthenticated ? (
//                 <div className="flex items-center gap-3">
//                   <span className="hidden md:block text-sm font-medium">
//                     Hi, {user?.firstName}
//                   </span>
//                   <button
//                     onClick={handleLogout}
//                     className="text-gray-500 hover:text-red-500 transition cursor-pointer"
//                     title="Logout"
//                   >
//                     <LogOut size={22} className="md:w-5 md:h-5" />
//                   </button>
//                 </div>
//               ) : (
//                 <Link
//                   href="/login"
//                   className="hover:text-gray-600 cursor-pointer"
//                 >
//                   <User size={22} className="md:w-6 md:h-6" />
//                 </Link>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* منوی موبایل */}
//       <div
//         className={`fixed inset-0 bg-black/50 z-[90] transition-opacity duration-300 md:hidden ${
//           isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
//         }`}
//         onClick={() => setIsMobileMenuOpen(false)}
//       ></div>

//       <div
//         className={`fixed top-0 left-0 h-full w-[280px] bg-white z-[100] shadow-2xl transform transition-transform duration-300 ease-in-out md:hidden flex flex-col ${
//           isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
//         }`}
//       >
//         <div className="flex items-center justify-between p-5 border-b border-gray-100">
//           <span className="text-2xl font-black tracking-tighter">SHOP.CO</span>
//           <button
//             onClick={() => setIsMobileMenuOpen(false)}
//             className="p-1 text-gray-500 hover:text-black"
//           >
//             <X size={24} />
//           </button>
//         </div>

//         <nav className="flex flex-col p-5 gap-6 text-lg font-medium mt-2">
//           {navLinks.map((link) => (
//             <Link
//               key={link.name}
//               href={link.href}
//               onClick={() => setIsMobileMenuOpen(false)}
//               className="flex items-center justify-between hover:text-gray-500 transition-colors"
//             >
//               {link.name}
//               {link.hasDropdown && (
//                 <ChevronDown size={20} className="text-gray-400" />
//               )}
//             </Link>
//           ))}
//         </nav>

//         {/* بخش کاربر در منوی موبایل */}
//         <div className="mt-auto p-5 border-t border-gray-100">
//           {isAuthenticated ? (
//             <div className="flex flex-col gap-4">
//               <div className="flex items-center gap-3">
//                 <User size={22} />
//                 <span className="font-bold">
//                   {user?.firstName} {user?.lastName}
//                 </span>
//               </div>
//               <button
//                 onClick={handleLogout}
//                 className="flex items-center gap-3 text-red-500 font-medium cursor-pointer"
//               >
//                 <LogOut size={22} /> Logout
//               </button>
//             </div>
//           ) : (
//             <Link
//               href="/login"
//               onClick={() => setIsMobileMenuOpen(false)}
//               className="flex items-center gap-3 text-lg font-medium hover:text-gray-500 cursor-pointer"
//             >
//               <User size={22} /> Login / Register
//             </Link>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// }

// ----------------------------------------
// "use client";
// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";
// import { Search, ShoppingCart, User, Menu, ChevronDown, X } from "lucide-react";
// import { useCartStore } from "@/store/cartStore";

// export default function Header() {
//   const router = useRouter();
//   const [searchQuery, setSearchQuery] = useState("");

//   // 👇 استیت باز و بسته شدن منوی موبایل
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   const items = useCartStore((state) => state.items);
//   const totalItems = items.reduce((total, item) => total + item.quantity, 0);

//   const handleSearch = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (searchQuery.trim()) {
//       router.push(`/shop?q=${searchQuery.trim()}`);
//     }
//   };

//   // لینک‌های منو (برای استفاده در دسکتاپ و موبایل)
//   const navLinks = [
//     { name: "Shop", href: "/shop", hasDropdown: true },
//     { name: "On Sale", href: "/sale", hasDropdown: false },
//     { name: "New Arrivals", href: "/new", hasDropdown: false },
//     { name: "Brands", href: "/brands", hasDropdown: false },
//   ];

//   return (
//     <header className="w-full relative">
//       {/* نوار مشکی بالا */}
//       <div className="bg-black text-white text-[10px] md:text-sm py-2 px-2 md:px-4 text-center relative flex items-center justify-center w-full">
//         <p className="truncate">
//           Sign up and get 20% off to your first order.{" "}
//           <Link href="#" className="underline font-medium hidden md:inline">
//             Sign Up Now
//           </Link>
//         </p>
//       </div>

//       {/* منوی سفید */}
//       <div className="border-b border-gray-200 bg-white sticky top-0 z-50 w-full">
//         <div className="max-w-[1240px] mx-auto px-4 md:px-0">
//           <div className="flex items-center justify-between gap-2 md:gap-4 h-[60px] md:h-[80px] w-full">
//             {/* سمت چپ: منوی موبایل + لوگو */}
//             <div className="flex items-center gap-2 md:gap-4 shrink-0">
//               {/* 👇 دکمه باز کردن منو در موبایل */}
//               <button
//                 onClick={() => setIsMobileMenuOpen(true)}
//                 className="md:hidden text-black p-1 -ml-1"
//               >
//                 <Menu size={24} />
//               </button>
//               <Link
//                 href="/"
//                 className="text-xl md:text-[32px] font-black tracking-tighter"
//               >
//                 SHOP.CO
//               </Link>
//             </div>

//             {/* منوی دسکتاپ */}
//             <nav className="hidden md:flex items-center gap-6 text-base font-medium shrink-0">
//               {navLinks.map((link) => (
//                 <Link
//                   key={link.name}
//                   href={link.href}
//                   className="flex items-center gap-1 hover:text-gray-600"
//                 >
//                   {link.name} {link.hasDropdown && <ChevronDown size={16} />}
//                 </Link>
//               ))}
//             </nav>

//             {/* باکس سرچ دسکتاپ */}
//             <form
//               onSubmit={handleSearch}
//               className="hidden md:flex flex-1 max-w-[450px] bg-[#F0F0F0] rounded-full px-4 h-[48px] items-center gap-3"
//             >
//               <button type="submit">
//                 <Search
//                   size={20}
//                   className="text-gray-500 hover:text-black transition"
//                 />
//               </button>
//               <input
//                 type="text"
//                 placeholder="Search for products..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="bg-transparent outline-none w-full text-sm placeholder:text-gray-500"
//               />
//             </form>

//             {/* سمت راست: آیکن‌ها */}
//             <div className="flex items-center gap-3 md:gap-4 text-black shrink-0">
//               <button
//                 onClick={() => {
//                   const q = prompt("Search for products:");
//                   if (q) router.push(`/shop?q=${q}`);
//                 }}
//                 className="md:hidden"
//               >
//                 <Search size={22} />
//               </button>

//               <Link href="/cart" className="relative">
//                 <ShoppingCart size={22} className="md:w-6 md:h-6" />
//                 {totalItems > 0 && (
//                   <span className="absolute -top-2 -right-2 bg-[#FF3333] text-white text-[10px] md:text-xs font-bold w-[18px] h-[18px] md:w-5 md:h-5 flex items-center justify-center rounded-full">
//                     {totalItems}
//                   </span>
//                 )}
//               </Link>

//               <Link href="/profile">
//                 <User size={22} className="md:w-6 md:h-6" />
//               </Link>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ================= منوی کشویی موبایل (Mobile Drawer) ================= */}

//       {/* ۱. بک‌گراند تاریک (فقط در موبایل و وقتی منو بازه نمایش داده میشه) */}
//       <div
//         className={`fixed inset-0 bg-black/50 z-[90] transition-opacity duration-300 md:hidden ${
//           isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
//         }`}
//         onClick={() => setIsMobileMenuOpen(false)}
//       ></div>

//       {/* ۲. پنل منو */}
//       <div
//         className={`fixed top-0 left-0 h-full w-[280px] bg-white z-[100] shadow-2xl transform transition-transform duration-300 ease-in-out md:hidden flex flex-col ${
//           isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
//         }`}
//       >
//         {/* هدر منو (لوگو و دکمه بستن) */}
//         <div className="flex items-center justify-between p-5 border-b border-gray-100">
//           <span className="text-2xl font-black tracking-tighter">SHOP.CO</span>
//           <button
//             onClick={() => setIsMobileMenuOpen(false)}
//             className="p-1 text-gray-500 hover:text-black"
//           >
//             <X size={24} />
//           </button>
//         </div>

//         {/* لینک‌های منو */}
//         <nav className="flex flex-col p-5 gap-6 text-lg font-medium mt-2">
//           {navLinks.map((link) => (
//             <Link
//               key={link.name}
//               href={link.href}
//               onClick={() => setIsMobileMenuOpen(false)} // بستن منو بعد از کلیک
//               className="flex items-center justify-between hover:text-gray-500 transition-colors"
//             >
//               {link.name}
//               {link.hasDropdown && (
//                 <ChevronDown size={20} className="text-gray-400" />
//               )}
//             </Link>
//           ))}
//         </nav>

//         {/* دکمه پایین منو (مثلا لاگین) */}
//         <div className="mt-auto p-5 border-t border-gray-100">
//           <Link
//             href="/profile"
//             onClick={() => setIsMobileMenuOpen(false)}
//             className="flex items-center gap-3 text-lg font-medium hover:text-gray-500"
//           >
//             <User size={22} /> My Account
//           </Link>
//         </div>
//       </div>
//     </header>
//   );
// }
// ----------------------------------
// "use client";
// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";
// import { Search, ShoppingCart, User, Menu, ChevronDown } from "lucide-react";
// import { useCartStore } from "@/store/cartStore";

// export default function Header() {
//   const router = useRouter();
//   const [searchQuery, setSearchQuery] = useState("");
//   const items = useCartStore((state) => state.items);
//   const totalItems = items.reduce((total, item) => total + item.quantity, 0);

//   // تابع جستجو
//   const handleSearch = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (searchQuery.trim()) {
//       router.push(`/shop?q=${searchQuery.trim()}`); // هدایت به صفحه شاپ با کلمه سرچ
//     }
//   };

//   return (
//     <header className="w-full">
//       {/* نوار مشکی بالا */}
//       <div className="bg-black text-white text-[10px] md:text-sm py-2 px-2 md:px-4 text-center relative flex items-center justify-center w-full">
//         <p className="truncate">
//           Sign up and get 20% off to your first order.{" "}
//           <Link href="#" className="underline font-medium hidden md:inline">
//             Sign Up Now
//           </Link>
//         </p>
//       </div>

//       {/* منوی سفید */}
//       <div className="border-b border-gray-200 bg-white sticky top-0 z-50 w-full">
//         <div className="max-w-[1240px] mx-auto px-4 md:px-0">
//           <div className="flex items-center justify-between gap-2 md:gap-4 h-[60px] md:h-[80px] w-full">
//             {/* سمت چپ: لوگو */}
//             <div className="flex items-center gap-2 md:gap-4 shrink-0">
//               <button className="md:hidden text-black">
//                 <Menu size={24} />
//               </button>
//               <Link
//                 href="/"
//                 className="text-xl md:text-[32px] font-black tracking-tighter"
//               >
//                 SHOP.CO
//               </Link>
//             </div>

//             {/* منوی دسکتاپ */}
//             <nav className="hidden md:flex items-center gap-6 text-base font-medium shrink-0">
//               <Link
//                 href="/shop"
//                 className="flex items-center gap-1 hover:text-gray-600"
//               >
//                 Shop <ChevronDown size={16} />
//               </Link>
//               <Link href="/sale" className="hover:text-gray-600">
//                 On Sale
//               </Link>
//               <Link href="/new" className="hover:text-gray-600">
//                 New Arrivals
//               </Link>
//               <Link href="/brands" className="hover:text-gray-600">
//                 Brands
//               </Link>
//             </nav>

//             {/* 👇 باکس سرچ دسکتاپ (حالا داخل فرم هست) */}
//             <form
//               onSubmit={handleSearch}
//               className="hidden md:flex flex-1 max-w-[450px] bg-[#F0F0F0] rounded-full px-4 h-[48px] items-center gap-3"
//             >
//               <button type="submit">
//                 <Search size={20} className="text-gray-500 hover:text-black" />
//               </button>
//               <input
//                 type="text"
//                 placeholder="Search for products..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="bg-transparent outline-none w-full text-sm placeholder:text-gray-500"
//               />
//             </form>

//             {/* سمت راست: آیکن‌ها */}
//             <div className="flex items-center gap-3 md:gap-4 text-black shrink-0">
//               {/* سرچ موبایل */}
//               <button
//                 onClick={() => {
//                   const q = prompt("Search for products:");
//                   if (q) router.push(`/shop?q=${q}`);
//                 }}
//                 className="md:hidden"
//               >
//                 <Search size={22} />
//               </button>

//               <Link href="/cart" className="relative">
//                 <ShoppingCart size={22} className="md:w-6 md:h-6" />
//                 {totalItems > 0 && (
//                   <span className="absolute -top-2 -right-2 bg-[#FF3333] text-white text-[10px] md:text-xs font-bold w-[18px] h-[18px] md:w-5 md:h-5 flex items-center justify-center rounded-full">
//                     {totalItems}
//                   </span>
//                 )}
//               </Link>

//               <Link href="/profile">
//                 <User size={22} className="md:w-6 md:h-6" />
//               </Link>
//             </div>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }
// -----------------------------------------------
// "use client";
// import Link from "next/link";
// import { Search, ShoppingCart, User, Menu, ChevronDown } from "lucide-react";
// import { useCartStore } from "@/store/cartStore"; // 👈 اضافه کردن استور سبد خرید

// export default function Header() {
//   // 👈 گرفتن محصولات از استور
//   const items = useCartStore((state) => state.items);

//   // 👈 محاسبه تعداد کل محصولات (جمع تعدادِ همه آیتم‌ها)
//   const totalItems = items.reduce((total, item) => total + item.quantity, 0);

//   return (
//     <header className="w-full">
//       {/* نوار مشکی بالا */}
//       <div className="bg-black text-white text-[10px] md:text-sm py-2 px-2 md:px-4 text-center relative flex items-center justify-center w-full">
//         <p className="truncate">
//           Sign up and get 20% off to your first order.{" "}
//           <Link href="#" className="underline font-medium hidden md:inline">
//             Sign Up Now
//           </Link>
//         </p>
//       </div>

//       {/* منوی سفید */}
//       <div className="border-b border-gray-200 bg-white sticky top-0 z-50 w-full">
//         <div className="max-w-[1240px] mx-auto px-4 md:px-0">
//           <div className="flex items-center justify-between gap-2 md:gap-4 h-[60px] md:h-[80px] w-full">
//             {/* سمت چپ: منوی موبایل + لوگو */}
//             <div className="flex items-center gap-2 md:gap-4 shrink-0">
//               <button className="md:hidden text-black">
//                 <Menu size={24} />
//               </button>
//               <Link
//                 href="/"
//                 className="text-xl md:text-[32px] font-black tracking-tighter"
//               >
//                 SHOP.CO
//               </Link>
//             </div>

//             {/* منوی دسکتاپ */}
//             <nav className="hidden md:flex items-center gap-6 text-base font-medium shrink-0">
//               <Link
//                 href="/shop"
//                 className="flex items-center gap-1 hover:text-gray-600"
//               >
//                 Shop <ChevronDown size={16} />
//               </Link>
//               <Link href="/sale" className="hover:text-gray-600">
//                 On Sale
//               </Link>
//               <Link href="/new" className="hover:text-gray-600">
//                 New Arrivals
//               </Link>
//               <Link href="/brands" className="hover:text-gray-600">
//                 Brands
//               </Link>
//             </nav>

//             {/* باکس سرچ دسکتاپ */}
//             <div className="hidden md:flex flex-1 max-w-[450px] bg-[#F0F0F0] rounded-full px-4 h-[48px] items-center gap-3">
//               <Search size={20} className="text-gray-500" />
//               <input
//                 type="text"
//                 placeholder="Search for products..."
//                 className="bg-transparent outline-none w-full text-sm placeholder:text-gray-500"
//               />
//             </div>

//             {/* سمت راست: آیکن‌ها */}
//             <div className="flex items-center gap-3 md:gap-4 text-black shrink-0">
//               <button className="md:hidden">
//                 <Search size={22} />
//               </button>

//               {/* 👇 آیکن سبد خرید با قابلیت بَچ (Badge) 👇 */}
//               <Link href="/cart" className="relative">
//                 <ShoppingCart size={22} className="md:w-6 md:h-6" />
//                 {/* اگر تعداد محصولات بیشتر از 0 بود، بَچ رو نشون بده */}
//                 {totalItems > 0 && (
//                   <span className="absolute -top-2 -right-2 bg-[#FF3333] text-white text-[10px] md:text-xs font-bold w-[18px] h-[18px] md:w-5 md:h-5 flex items-center justify-center rounded-full">
//                     {totalItems}
//                   </span>
//                 )}
//               </Link>

//               <Link href="/profile">
//                 <User size={22} className="md:w-6 md:h-6" />
//               </Link>
//             </div>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }

//!----------------------------------------------------------------------------
// "use client";
// import Link from "next/link";
// import { Search, ShoppingCart, User, Menu, ChevronDown } from "lucide-react";

// export default function Header() {
//   return (
//     <header className="w-full">
//       {/* نوار مشکی بالا */}
//       <div className="bg-black text-white text-[10px] md:text-sm py-2 px-4 text-center relative flex items-center justify-center">
//         <p>Sign up and get 20% off to your first order. <Link href="#" className="underline font-medium">Sign Up Now</Link></p>
//       </div>

//       {/* منوی سفید */}
//       <div className="border-b border-gray-200 bg-white sticky top-0 z-50">
//         <div className="max-w-[1240px] mx-auto px-4 md:px-0">
//           <div className="flex items-center justify-between gap-2 h-[70px] md:h-[80px]">

//             {/* لوگو */}
//             <div className="flex items-center gap-2">
//               <button className="md:hidden text-black"><Menu size={24} /></button>
//               <Link href="/" className="text-2xl md:text-[32px] font-black tracking-tighter">SHOP.CO</Link>
//             </div>

//             {/* منوی دسکتاپ */}
//             <nav className="hidden md:flex items-center gap-6 text-base font-medium ml-4">
//               <Link href="/shop" className="flex items-center gap-1 hover:text-gray-600">Shop <ChevronDown size={16} /></Link>
//               <Link href="/sale" className="hover:text-gray-600">On Sale</Link>
//               <Link href="/new" className="hover:text-gray-600">New Arrivals</Link>
//               <Link href="/brands" className="hover:text-gray-600">Brands</Link>
//             </nav>

//             {/* باکس سرچ دسکتاپ (عرض دقیق ۴۵۰ پیکسل) */}
//             <div className="hidden md:flex w-[450px] bg-[#F0F0F0] rounded-full px-4 h-[48px] items-center gap-3">
//               <Search size={20} className="text-gray-500" />
//               <input type="text" placeholder="Search for products..." className="bg-transparent outline-none w-full text-sm placeholder:text-gray-500" />
//             </div>

//             {/* آیکن‌ها */}
//             <div className="flex items-center gap-3 md:gap-4 text-black">
//               <button className="md:hidden"><Search size={24} /></button>
//               <Link href="/cart"><ShoppingCart size={24} /></Link>
//               <Link href="/profile"><User size={24} /></Link>

//             </div>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }

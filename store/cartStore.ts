// * آپدیت نشدن درست استیت : درست ماندن همیشه تعداد ::شمارنده:
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
  size: string;
  color: string;
}

interface CartStore {
  items: CartItem[];
  isCartOpen: boolean;
  addItem: (item: CartItem) => void;
  removeItem: (id: number, size: string, color: string) => void;
  updateQuantity: (
    id: number,
    size: string,
    color: string,
    quantity: number,
  ) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      isCartOpen: false,
      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),
      addItem: (item) =>
        set((state) => {
          const existingItem = state.items.find(
            (i) =>
              i.id === item.id &&
              i.size === item.size &&
              i.color === item.color,
          );
          if (existingItem) {
            return {
              items: state.items.map((i) =>
                i.id === item.id &&
                i.size === item.size &&
                i.color === item.color
                  ? { ...i, quantity: i.quantity + item.quantity }
                  : i,
              ),
            };
          }
          return { items: [...state.items, item] };
        }),
      removeItem: (id, size, color) =>
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.id === id && i.size === size && i.color === color),
          ),
        })),
      // 👇 این بخش بازنویسی شد تا از رفرنس‌های اشتباه جلوگیری کنه
      updateQuantity: (id, size, color, quantity) =>
        set((state) => {
          return {
            items: state.items.map((i) => {
              if (i.id === id && i.size === size && i.color === color) {
                return { ...i, quantity: Math.max(1, quantity) }; // تعداد نباید کمتر از 1 بشه
              }
              return i;
            }),
          };
        }),
      clearCart: () => set({ items: [] }),
    }),
    { name: "cart-storage" },
  ),
);
// -----------------------------------------------------------------
// ساخت استور سبد خرید: کشویی :
// import { create } from "zustand";
// import { persist } from "zustand/middleware";

// export interface CartItem {
//   id: number;
//   title: string;
//   price: number;
//   thumbnail: string;
//   quantity: number;
//   size: string;
//   color: string;
// }

// interface CartStore {
//   items: CartItem[];
//   isCartOpen: boolean; // 👈 وضعیت باز بودن منو
//   addItem: (item: CartItem) => void;
//   removeItem: (id: number, size: string, color: string) => void;
//   updateQuantity: (
//     id: number,
//     size: string,
//     color: string,
//     quantity: number,
//   ) => void;
//   clearCart: () => void;
//   openCart: () => void; // 👈 تابع باز کردن
//   closeCart: () => void; // 👈 تابع بستن
// }

// export const useCartStore = create<CartStore>()(
//   persist(
//     (set) => ({
//       items: [],
//       isCartOpen: false,
//       openCart: () => set({ isCartOpen: true }),
//       closeCart: () => set({ isCartOpen: false }),
//       addItem: (item) =>
//         set((state) => {
//           const existingItem = state.items.find(
//             (i) =>
//               i.id === item.id &&
//               i.size === item.size &&
//               i.color === item.color,
//           );
//           if (existingItem) {
//             return {
//               items: state.items.map((i) =>
//                 i.id === item.id &&
//                 i.size === item.size &&
//                 i.color === item.color
//                   ? { ...i, quantity: i.quantity + item.quantity }
//                   : i,
//               ),
//             };
//           }
//           return { items: [...state.items, item] };
//         }),
//       removeItem: (id, size, color) =>
//         set((state) => ({
//           items: state.items.filter(
//             (i) => !(i.id === id && i.size === size && i.color === color),
//           ),
//         })),
//       updateQuantity: (id, size, color, quantity) =>
//         set((state) => ({
//           items: state.items.map((i) =>
//             i.id === id && i.size === size && i.color === color
//               ? { ...i, quantity: Math.max(1, quantity) }
//               : i,
//           ),
//         })),
//       clearCart: () => set({ items: [] }),
//     }),
//     { name: "cart-storage" },
//   ),
// );

// ---------------------------------------------------------
// store/cartStore.ts
// import { create } from "zustand";
// import { persist } from "zustand/middleware";

// export interface CartItem {
//   id: number;
//   title: string;
//   price: number;
//   thumbnail: string;
//   quantity: number;
//   size: string;
//   color: string;
// }

// interface CartStore {
//   items: CartItem[];
//   addItem: (item: CartItem) => void;
//   removeItem: (id: number, size: string, color: string) => void;
//   updateQuantity: (
//     id: number,
//     size: string,
//     color: string,
//     quantity: number,
//   ) => void;
//   clearCart: () => void; // 👈 // ! تابع کلیر :
// }

// // 👇 از persist استفاده میکنیم تا با رفرش صفحه، سبد خرید خالی نشه
// export const useCartStore = create<CartStore>()(
//   persist(
//     (set) => ({
//       items: [],
//       addItem: (item) =>
//         set((state) => {
//           const existingItem = state.items.find(
//             (i) =>
//               i.id === item.id &&
//               i.size === item.size &&
//               i.color === item.color,
//           );
//           if (existingItem) {
//             return {
//               items: state.items.map((i) =>
//                 i.id === item.id &&
//                 i.size === item.size &&
//                 i.color === item.color
//                   ? { ...i, quantity: i.quantity + item.quantity }
//                   : i,
//               ),
//             };
//           }
//           return { items: [...state.items, item] };
//         }),
//       removeItem: (id, size, color) =>
//         set((state) => ({
//           items: state.items.filter(
//             (i) => !(i.id === id && i.size === size && i.color === color),
//           ),
//         })),
//       updateQuantity: (id, size, color, quantity) =>
//         set((state) => ({
//           items: state.items.map((i) =>
//             i.id === id && i.size === size && i.color === color
//               ? { ...i, quantity: Math.max(1, quantity) } // حداقل تعداد ۱ باشد
//               : i,
//           ),
//         })),
//       // ! تابع پاک سازی: کاربر بعد خرید سبد پاک یا خالی بشه : clearCart :
//       // 👇 این تابع اضافه شد
//       clearCart: () => set({ items: [] }),
//     }),
//     { name: "cart-storage" }, // اسم کلید در localStorage
//   ),
// );

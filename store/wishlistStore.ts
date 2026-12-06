// کامپوننت علاقه مندی ها :

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "../lib/types";

interface WishlistStore {
  items: Product[];
  toggleWishlist: (product: Product) => void;
  isInWishlist: (id: number) => boolean;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      toggleWishlist: (product) =>
        set((state) => {
          const exists = state.items.find((item) => item.id === product.id);
          if (exists) {
            return {
              items: state.items.filter((item) => item.id !== product.id),
            };
          }
          return { items: [...state.items, product] };
        }),
      isInWishlist: (id) => {
        return get().items.some((item) => item.id === id);
      },
    }),
    { name: "wishlist-storage",skipHydration:true }, 
  ),
);

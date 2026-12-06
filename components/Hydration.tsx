// استور پس از مونت شدن کلاینت دوباره فعال بشه :::
"use client";
import { useEffect } from "react";
import { useWishlistStore } from "@/store/wishlistStore";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";

export function Hydration() {
  useEffect(() => {
    // 👈 فعال‌سازی دستی استورها پس از مونت شدن در مرورگر
    useWishlistStore.persist.rehydrate();
    useCartStore.persist.rehydrate();
    useAuthStore.persist.rehydrate();
  }, []);
  return null;
}

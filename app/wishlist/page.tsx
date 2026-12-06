"use client";
import { useWishlistStore } from "@/store/wishlistStore";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";

export default function WishlistPage() {
  const { items } = useWishlistStore();

  return (
    <div className="max-w-[1240px] mx-auto px-4 md:px-0 py-10">
      <h1 className="text-3xl md:text-[40px] font-black uppercase mb-8">
        My Wishlist
      </h1>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 mb-6">
            Your wishlist is currently empty.
          </p>
          <Link
            href="/shop"
            className="bg-black text-white px-8 py-3.5 rounded-full font-medium hover:bg-gray-800 transition"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

//  !  نوشتن تست برای یک کامپوننت (ProductCard) ::::
import { render, screen, fireEvent } from "@testing-library/react";
import ProductCard from "../ProductCard";
import { Product } from "@/lib/types";

// موک کردن (شبیه‌سازی) استور علاقه‌مندی‌ها
jest.mock("@/store/wishlistStore", () => ({
  useWishlistStore: () => ({
    toggleWishlist: jest.fn(),
    isInWishlist: jest.fn().mockReturnValue(false),
  }),
}));

const mockProduct: Product = {
  id: 1,
  title: "Stylish T-Shirt",
  price: 100,
  discountPercentage: 20, // 20 درصد تخفیف
  rating: 4.5,
  thumbnail: "/test.jpg",
};

describe("ProductCard Component", () => {
  it("renders the product title and final price correctly", () => {
    render(<ProductCard product={mockProduct} />);

    // چک میکنیم که اسم محصول نمایش داده میشه
    expect(screen.getByText("Stylish T-Shirt")).toBeInTheDocument();

    // چک میکنیم که قیمت با تخفیف محاسبه و نمایش داده میشه (100 - 20% = 80)
    expect(screen.getByText("$80")).toBeInTheDocument();

    // چک میکنیم که قیمت اصلی با خط خوردگی نمایش داده میشه
    expect(screen.getByText("$100")).toBeInTheDocument();

    // چک میکنیم که درصد تخفیف درست است
    expect(screen.getByText("-20%")).toBeInTheDocument();
  });
});

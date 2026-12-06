// ! نوشتن اولین تست برای استور سبد خرید (Zustand)  ::
import { useCartStore } from "../cartStore";
import { CartItem } from "../cartStore";

// یک محصول فیک برای تست می‌سازیم
const mockProduct: CartItem = {
  id: 1,
  title: "Test T-shirt",
  price: 100,
  thumbnail: "/test.jpg",
  quantity: 1,
  size: "Large",
  color: "Red",
};

describe("Cart Store", () => {
  // قبل از هر تست، سبد خرید رو خالی میکنیم تا تست‌ها روی هم تاثیر نذارن
  beforeEach(() => {
    useCartStore.setState({ items: [] });
  });

  it("should add a new item to the cart", () => {
    const { addItem } = useCartStore.getState();
    addItem(mockProduct);

    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].title).toBe("Test T-shirt");
  });

  it("should increase quantity if the same item is added", () => {
    const { addItem } = useCartStore.getState();
    addItem(mockProduct);
    addItem(mockProduct); // دوباره اضافه میکنیم

    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1); // نباید دو تا آیتم بشه
    expect(items[0].quantity).toBe(2); // تعداد باید 2 بشه
  });

  it("should update item quantity correctly", () => {
    const { addItem, updateQuantity } = useCartStore.getState();
    addItem(mockProduct);

    updateQuantity(1, "Large", "Red", 5);
    const { items } = useCartStore.getState();

    expect(items[0].quantity).toBe(5);
  });

  it("should remove an item from the cart", () => {
    const { addItem, removeItem } = useCartStore.getState();
    addItem(mockProduct);
    removeItem(1, "Large", "Red");

    const { items } = useCartStore.getState();
    expect(items).toHaveLength(0);
  });
});

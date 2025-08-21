import { useState } from "react";
import Navbar from "./components/Nav";
import ProductCard from "./components/ProductCard";
import CartDropdown from "./components/Dropdown";

type CartItem = {
  id: number;
  name: string;
  price: number;
  discountPrice: number;
  quantity: number;
  image: string;
};

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (item: CartItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
        );
      }
      return [...prev, item];
    });
  };

  const removeFromCart = (id: number) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <div>
      <Navbar
        cartItems={cartItems}
        cartOpen={cartOpen}
        setCartOpen={setCartOpen}
        removeFromCart={removeFromCart}
      />
      <ProductCard addToCart={addToCart} />
    </div>
  );
}

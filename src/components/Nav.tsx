import { useState } from "react";
import CartDropdown from "./Dropdown";

type CartItem = {
  id: number;
  name: string;
  price: number;
  discountPrice: number;
  quantity: number;
  image: string;
};

type NavbarProps = {
  cartItems: CartItem[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  removeFromCart: (id: number) => void;
};

export default function Navbar({
  cartItems,
  cartOpen,
  setCartOpen,
  removeFromCart,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="flex justify-between items-center py-4 px-10 md:px-25 border-b border-gray-200 relative">
        <div className="flex items-center gap-4">
          <button className="md:hidden" onClick={() => setMobileMenuOpen(true)}>
            <img src="/img/icon-menu.svg" alt="Menu" className="w-5 h-5" />
          </button>

          <img src="/img/logo.svg" alt="Sneakers Logo" className="h-4" />
        </div>

        <ul className="hidden md:flex gap-6 text-gray-600 text-sm">
          {["Collections", "Men", "Women", "About", "Contact"].map((item) => (
            <li
              key={item}
              className="relative cursor-pointer hover:text-black 
                         after:content-[''] after:absolute after:left-0 after:-bottom-1 
                         after:w-full after:h-[2px] after:bg-orange-500 
                         after:scale-x-0 hover:after:scale-x-100 
                         after:transition-transform after:duration-300"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-6 relative">
          <button onClick={() => setCartOpen(!cartOpen)} className="relative">
            <img src="/img/icon-cart.svg" alt="Cart" className="w-5 h-5" />
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold rounded-full px-2">
                {cartItems.reduce((sum, i) => sum + i.quantity, 0)}
              </span>
            )}
          </button>

          <img
            src="/img/image-avatar.png"
            alt="avatar"
            className="w-8 h-8 md:w-9 md:h-9 rounded-full border-2 border-transparent hover:border-orange-500 cursor-pointer"
          />

          {cartOpen && (
            <div className="absolute right-0 top-14 w-72 z-50">
              <CartDropdown
                cartItems={cartItems}
                removeFromCart={removeFromCart}
              />
            </div>
          )}
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-50 transition-transform duration-300 md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div
          className="absolute inset-0 bg-opacity-50"
          onClick={() => setMobileMenuOpen(false)}
        />

        <div className="relative w-64 h-full bg-white p-6 shadow-md z-50">
          <button
            className="mb-8"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <img src="/img/icon-close.svg" alt="Close" className="w-4 h-4" />
          </button>

          <ul className="flex flex-col gap-6 text-lg font-bold text-black">
            {["Collections", "Men", "Women", "About", "Contact"].map((item) => (
              <li key={item} className="cursor-pointer">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

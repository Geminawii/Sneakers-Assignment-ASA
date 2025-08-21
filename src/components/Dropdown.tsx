type CartDropdownProps = {
  cartItems: {
    id: number;
    name: string;
    price: number;
    discountPrice: number;
    quantity: number;
    image: string;
  }[];
  removeFromCart: (id: number) => void;
};

export default function CartDropdown({
  cartItems,
  removeFromCart,
}: CartDropdownProps) {
  return (
    <div
      className={`
        bg-white shadow-xl rounded-lg p-10 md:p-10 z-50
        sticky top-16 mx-4 max-w-[calc(100vw-2rem)] 
        md:absolute md:top-0.5 md:right-0 md:w-96 md:mx-0 md:max-w-none 
      `}
    >
      <h2 className="font-semibold mb-4 text-lg">Cart</h2>
      <hr className="mb-4" />

      {cartItems.length === 0 ? (
        <p className="text-gray-700 font-bold text-center py-5 px-1">
          Your cart is empty.
        </p>
      ) : (
        <div>
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between mb-4"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-12 h-12 rounded"
              />
              <div className="flex-1 ml-3 text-sm text-gray-600">
                <p className="line-clamp-1">{item.name}</p>
                <p>
                  ${item.discountPrice} x {item.quantity}{" "}
                  <span className="font-bold text-black">
                    ${(item.discountPrice * item.quantity).toFixed(2)}
                  </span>
                </p>
              </div>
              <button onClick={() => removeFromCart(item.id)}>
                <img
                  src="/img/icon-delete.svg"
                  alt="Delete"
                  className="w-4 h-4"
                />
              </button>
            </div>
          ))}

          <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-bold mt-4">
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}

import { useState, useEffect } from "react";

type ProductCardProps = {
  addToCart: (item: {
    id: number;
    name: string;
    price: number;
    discountPrice: number;
    quantity: number;
    image: string;
  }) => void;
};

const product = {
  name: "Fall Limited Sneakers",
  description:
    "These low–profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they'll withstand everything the weather can offer.",
  price: 250,
  discountPrice: "125.00",
  images: [
    "/img/image-product-1.jpg",
    "/img/image-product-2.jpg",
    "/img/image-product-3.jpg",
    "/img/image-product-4.jpg",
  ],
};

export default function ProductCard({ addToCart }: ProductCardProps) {
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedImage, setSelectedImage] = useState<string>(product.images[0]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddToCart = () => {
    addToCart({
      id: 1,
      name: product.name,
      price: product.price,
      discountPrice: parseFloat(product.discountPrice),
      quantity,
      image: product.images[0],
    });
    setQuantity(1);
  };

  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

 
  const currentIndex = product.images.indexOf(selectedImage);
  const prevImage = () => {
    const newIndex =
      (currentIndex - 1 + product.images.length) % product.images.length;
    setSelectedImage(product.images[newIndex]);
  };
  const nextImage = () => {
    const newIndex = (currentIndex + 1) % product.images.length;
    setSelectedImage(product.images[newIndex]);
  };

  return (
    <div className="grid md:grid-cols-2 gap-4 max-w-6xl mx-auto p-8">
      <div className="relative w-full">
        <img
          src={selectedImage}
          alt={product.name}
          className="w-full h-auto cursor-pointer 
             md:rounded-xl md:object-cover md:w-[360px] md:h-[360px]"
          onClick={() => setIsModalOpen(true)}
        />

        <div className="md:hidden absolute inset-0 flex items-center justify-between">
          <button
            onClick={prevImage}
            className="bg-white p-3 rounded-full shadow-md hover:scale-105 -ml-4"
          >
            <img
              src="/img/icon-previous.svg"
              alt="Previous"
              className="w-3 h-3"
            />
          </button>
          <button
            onClick={nextImage}
            className="bg-white p-3 rounded-full shadow-md hover:scale-105 -mr-4"
          >
            <img src="/img/icon-next.svg" alt="Next" className="w-3 h-3" />
          </button>
        </div>

        <div className="hidden md:flex gap-4 mt-4">
          {product.images.map((img) => (
            <img
              key={img}
              src={img}
              alt="thumb"
              onClick={() => setSelectedImage(img)}
              className={`w-20 h-20 rounded-lg cursor-pointer border-2 ${
                img === selectedImage
                  ? "border-orange-500"
                  : "border-transparent"
              }`}
            />
          ))}
        </div>
      </div>

      <div>
        <h2 className="uppercase text-sm tracking-widest text-gray-500">
          Sneaker Company
        </h2>
        <h1 className="text-4xl font-bold mt-2">
          Fall Limited
          <br /> Sneakers
        </h1>
        <p className="text-gray-600 mt-4">{product.description}</p>

        <div className="flex items-center gap-4 mt-4">
          <span className="text-3xl font-bold">${product.discountPrice}</span>
          <span className="bg-black text-white text-sm px-2 py-1 rounded-md">
            50%
          </span>
        </div>
        <p className="line-through text-gray-400">${product.price}</p>

        <div className="mt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-4">
            <div className="flex items-center justify-between bg-gray-100 rounded-lg w-full md:w-auto px-4 py-2">
              <button
                className="p-3 hover:cursor-pointer"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                <img
                  src="/img/icon-minus.svg"
                  alt="Minus"
                  className="h-1 w-2"
                />
              </button>

              <span className="px-4">{quantity}</span>

              <button
                className="p-3 hover:cursor-pointer"
                onClick={() => setQuantity((q) => q + 1)}
              >
                <img src="/img/icon-plus.svg" alt="Plus" className="h-2 w-2" />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              className="flex items-center justify-center gap-3 bg-orange-400 hover:bg-orange-600 text-black px-6 py-3 rounded-lg shadow-md w-full md:w-auto"
            >
              <img src="/img/icon-cart.svg" alt="Cart" className="h-4" />
              Add to cart
            </button>
          </div>
        </div>

        {isModalOpen && (
          <div
            className="fixed inset-0 flex items-center justify-center bg-white/60"
            onClick={() => setIsModalOpen(false)}
          >
            <div
              className="relative max-w-2xl w-full px-4"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute -top-10 right-2 text-orange-500 text-3xl font-bold hover:text-orange-700"
              >
                <img
                  src="/img/icon-close.svg"
                  alt="Close"
                  className="h-4 w-4 mt-4 mr-32"
                />
              </button>

              <div className="relative flex justify-center items-center">
                <img
                  src={selectedImage}
                  alt="Selected"
                  className="rounded-xl max-h-[70vh] object-contain"
                />

                <button
                  onClick={prevImage}
                  className="absolute left-20 top-1/2 -translate-y-1/2 bg-white rounded-full p-4 shadow-md hover:text-orange-500"
                >
                  <img
                    src="/img/icon-previous.svg"
                    alt="Previous"
                    className="h-4 w-4"
                  />
                </button>

                <button
                  onClick={nextImage}
                  className="absolute right-20 top-1/2 -translate-y-1/2 bg-white rounded-full p-4 shadow-md hover:text-orange-500"
                >
                  <img
                    src="/img/icon-next.svg"
                    alt="Next"
                    className="h-4 w-4"
                  />
                </button>
              </div>

              <div className="flex gap-6 mt-6 justify-center">
                {product.images.map((img) => (
                  <div
                    key={img}
                    className={`relative rounded-lg overflow-hidden cursor-pointer ${
                      img === selectedImage ? "border-2 border-orange-500" : ""
                    }`}
                    onClick={() => setSelectedImage(img)}
                  >
                    <img
                      src={img}
                      alt="thumb"
                      className={`w-20 h-20 object-cover rounded-lg ${
                        img === selectedImage ? "opacity-60" : ""
                      }`}
                    />
                    {img === selectedImage && (
                      <div className="absolute inset-0 bg-white opacity-30 rounded-lg"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

export default function ShopPage() {
  const products: Product[] = [
    {
      id: 1,
      name: "Chocolate Box",
      price: 250,
      image: "/shop/chocolate-box.jpg",
    },
    {
      id: 2,
      name: "Luxury Gift Pack",
      price: 350,
      image: "/shop/gift-pack.jpg",
    },
    {
      id: 3,
      name: "Mini Cupcake Box",
      price: 180,
      image: "/shop/cupcakes.jpg",
    },
    {
      id: 4,
      name: "Belgian Chocolate Assortment",
      price: 400,
      image: "/shop/belgian.jpg",
    },
    {
      id: 5,
      name: "Birthday Gift Set",
      price: 300,
      image: "/shop/birthday.jpg",
    },
    {
      id: 6,
      name: "Premium Dessert Box",
      price: 450,
      image: "/shop/dessert.jpg",
    },
  ];

  const [cart, setCart] = useState<Product[]>([]);

  const addToCart = (product: Product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id: number) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price, 0),
    [cart]
  );

  const checkoutMessage = encodeURIComponent(
    `Hi Tjips & Tjoklits 👋 I would like to order:\n\n` +
      cart.map((c) => `• ${c.name} - R${c.price}`).join("\n") +
      `\n\nTotal: R${total}`
  );

  return (
    <div className="bg-[#fffaf5] min-h-screen p-6">

      {/* HEADER */}
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
        Gift Shop 🧁
      </h1>

      <p className="text-center text-gray-500 mb-8">
        Premium handmade gift packs & chocolates
      </p>

      {/* GRID */}
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow-md border border-pink-100 overflow-hidden hover:shadow-xl transition"
          >

            {/* IMAGE */}
            <div className="h-40 bg-pink-50 flex items-center justify-center">
              <span className="text-gray-400 text-sm">
                Image: {product.name}
              </span>
            </div>

            {/* CONTENT */}
            <div className="p-4">
              <h3 className="font-semibold text-gray-800">
                {product.name}
              </h3>

              <p className="text-pink-500 font-bold mt-1">
                R{product.price}
              </p>

              <button
                onClick={() => addToCart(product)}
                className="mt-3 w-full bg-pink-500 text-white py-2 rounded-full hover:bg-pink-600 transition"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}

      </div>

      {/* CART */}
      <div className="max-w-3xl mx-auto mt-12 bg-white shadow-lg rounded-2xl p-6 border border-pink-100">

        <h2 className="text-xl font-bold mb-4">🛒 Your Cart</h2>

        {cart.length === 0 ? (
          <p className="text-gray-500">Your cart is empty</p>
        ) : (
          <>
            <div className="space-y-3">
              {cart.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center border-b pb-2"
                >
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-500">R{item.price}</p>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 text-sm"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* TOTAL */}
            <div className="mt-4 flex justify-between font-bold">
              <span>Total</span>
              <span className="text-pink-500">R{total}</span>
            </div>

            {/* CHECKOUT */}
            <a
              href={`https://wa.me/27827728114?text=${checkoutMessage}`}
              target="_blank"
              className="mt-5 block text-center bg-green-500 text-white py-3 rounded-full hover:scale-105 transition"
            >
              Checkout on WhatsApp
            </a>
          </>
        )}

      </div>

    </div>
  );
}
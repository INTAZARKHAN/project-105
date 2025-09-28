"use client";
import React, { useState } from "react";
import Image from "next/image";

const Cart: React.FC = () => {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Smartphone", price: 450, qty: 1, image: "/p1.jpg" },
    { id: 2, name: "Headphones", price: 120, qty: 2, image: "/p2.jpg" },
  ]);

  const increaseQty = (id: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (id: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item
      )
    );
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <main className="px-6 py-12 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center">Your Cart</h1>

      <div className="space-y-6">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between border-b pb-4"
          >
            {/* Product Info */}
            <div className="flex items-center gap-4">
              <Image
                src={item.image}
                alt={item.name}
                width={80}
                height={80}
                className="rounded-lg"
              />
              <div>
                <h2 className="text-lg font-semibold">{item.name}</h2>
                <p className="text-gray-600">${item.price}</p>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => decreaseQty(item.id)}
                className="px-3 py-1 bg-gray-200 rounded-lg"
              >
                -
              </button>
              <span className="px-3">{item.qty}</span>
              <button
                onClick={() => increaseQty(item.id)}
                className="px-3 py-1 bg-gray-200 rounded-lg"
              >
                +
              </button>
            </div>

            {/* Subtotal */}
            <p className="font-semibold">
              ${(item.price * item.qty).toFixed(2)}
            </p>
          </div>
        ))}
      </div>

      {/* Cart Summary */}
      <div className="mt-10 text-right">
        <h3 className="text-2xl font-bold mb-4">
          Total: ${totalPrice.toFixed(2)}
        </h3>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition">
          Checkout
        </button>
      </div>
    </main>
  );
};

export default Cart;

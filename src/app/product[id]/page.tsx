"use client";
import React from "react";
import Image from "next/image";
import { useParams } from "next/navigation";

const ProductDetail: React.FC = () => {
  const { id } = useParams();

  // Dummy data (normally API se aayega)
  const product = {
    id,
    name: "Premium Smartphone",
    description:
      "This smartphone comes with the latest features including a stunning display, powerful processor, and long-lasting battery life. Perfect for multitasking and entertainment.",
    price: 699,
    image: "/p1.jpg",
  };

  return (
    <main className="px-6 py-12 max-w-5xl mx-auto">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Product Image */}
        <Image
          src={product.image}
          alt={product.name}
          width={600}
          height={500}
          className="w-full h-auto rounded-lg shadow-md"
        />

        {/* Product Info */}
        <div>
          <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
          <p className="text-gray-600 mb-6">{product.description}</p>
          <p className="text-2xl font-semibold mb-6">${product.price}</p>
          <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition">
            Buy Now
          </button>
        </div>
      </div>
    </main>
  );
};

export default ProductDetail;

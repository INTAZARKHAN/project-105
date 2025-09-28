"use client";
import React from "react";
import Image from "next/image";

const Products: React.FC = () => {
  const products = [
    { id: 1, name: "Smartphone", price: 450, image: "/p1.jpg" },
    { id: 2, name: "Headphones", price: 120, image: "/p2.jpg" },
    { id: 3, name: "Laptop", price: 950, image: "/p3.jpg" },
    { id: 4, name: "Smartwatch", price: 220, image: "/p4.jpg" },
    { id: 5, name: "Camera", price: 670, image: "/p5.jpg" },
    { id: 6, name: "Tablet", price: 390, image: "/p6.jpg" },
  ];

  return (
    <main className="px-6 py-12">
      <h1 className="text-3xl font-bold mb-8 text-center">All Products</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="border rounded-xl shadow hover:shadow-lg transition p-5 text-center"
          >
            <Image
              src={product.image}
              alt={product.name}
              width={300}
              height={200}
              className="w-full h-48 object-cover rounded-md mb-4"
            />
            <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
            <p className="text-gray-600 mb-3">${product.price}</p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Products;

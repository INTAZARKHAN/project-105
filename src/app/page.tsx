"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";

const Home: React.FC = () => {
  const products = [
    { id: 1, name: "Product One", price: 120, image: "/p1.jpg" },
    { id: 2, name: "Product Two", price: 220, image: "/p2.jpg" },
    { id: 3, name: "Product Three", price: 180, image: "/p3.jpg" },
    { id: 4, name: "Product Four", price: 300, image: "/p4.jpg" },
  ];

  return (
    <main className="space-y-16">
      {/* Hero Banner */}
      <section className="relative bg-gray-900 text-white rounded-2xl overflow-hidden">
        <Image
          src="/khan.jpg"
          alt="Hero Banner"
          width={1600}
          height={600}
          className="w-full h-96 object-cover opacity-70"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Welcome to Our Store
          </h1>
          <p className="max-w-2xl text-lg mb-6">
            Discover the best products curated just for you.
          </p>
          <Link
            href="/products"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="px-6">
        <h2 className="text-3xl font-bold mb-8 text-center">Featured Products</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="border rounded-xl shadow hover:shadow-lg transition p-4 text-center"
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
              <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;


"use client";
import React from "react";
import Link from "next/link";
import { Product } from "@/types";
import { formatCurrency } from "@/utils/format";

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <article className="bg-white rounded-lg shadow overflow-hidden">
      <Link href={`/products/${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-48 object-cover"
        />
      </Link>

      <div className="p-4">
        <Link
          href={`/products/${product.id}`}
          className="font-semibold block"
        >
          {product.title}
        </Link>
        <div className="text-sm text-gray-600 mt-1">{product.subtitle}</div>
        <div className="mt-3 flex items-center justify-between">
          <div className="font-bold">{formatCurrency(product.price)}</div>
          <Link
            href={`/products/${product.id}`}
            className="px-3 py-1 border rounded text-sm"
          >
            View
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;

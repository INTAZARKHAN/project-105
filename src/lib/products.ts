import { Product } from "../types/products"

const products: Product[] = [
  {
    id: "1",
    title: "Laptop",
    description: "High performance laptop",
    price: 1200,
    image: "https://via.placeholder.com/400x300",
  },
  {
    id: "2",
    title: "Phone",
    description: "Latest smartphone",
    price: 800,
    image: "https://via.placeholder.com/400x300",
  },
  {
    id: "3",
    title: "Headphones",
    description: "Noise cancelling headphones",
    price: 200,
    image: "https://via.placeholder.com/400x300",
  },
];

export function getAllProducts() {
  return products;
}

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}

import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext"; // ensure file exist

export const metadata: Metadata = {
  title: "My Shop",
  description: "Next.js 15 E-commerce Store",
};

// 👇 Ye function hi default export hona chahiye
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          <main className="container mx-auto p-6">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}

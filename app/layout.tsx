// app/layout.tsx
import type { Metadata } from "next";
import { CartProvider } from "./context/CartContext";
import "./globals.css";
import Header from "./components/Header/Header";
import Cart from "./components/Cart/Cart";

export const metadata: Metadata = {
  title: "Gemini Store",
  description: "A modern e-commerce store built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          <Cart />
          <main>{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}
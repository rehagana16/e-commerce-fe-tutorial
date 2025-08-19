// app/lib/api.ts
import { Product } from "../types";

const products: Product[] = [
  // You can find royalty-free images from pexels.com or unsplash.com
  {
    id: 1,
    name: "AstroPod Pro",
    price: 249.99,
    description: "Experience sound like never before with active noise cancellation.",
    imageUrl: "https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Audio",
  },
  {
    id: 2,
    name: "Quantum Watch",
    price: 499.00,
    description: "The future on your wrist. Track, connect, and explore.",
    imageUrl: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Wearables",
  },
  {
    id: 3,
    name: "NovaBook Air",
    price: 1299.00,
    description: "Incredibly thin, astonishingly powerful. Ready for anything.",
    imageUrl: "https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Laptops",
  },
  {
    id: 4,
    name: "CyberCam X",
    price: 799.50,
    description: "Capture your world in stunning 8K cinematic video.",
    imageUrl: "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Cameras",
  },
  // Add more products as you like
];

// Simulate a network request
export const getProducts = async (): Promise<Product[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products);
    }, 500); // 500ms delay
  });
};
// app/components/ProductCard/ProductCard.tsx
"use client";
import Image from "next/image";
import { Product } from "../../types";
import { useCart } from "../../hooks/useCart";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          style={{ objectFit: "cover" }}
        />
      </div>
      <div className={styles.info}>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.price}>${product.price.toFixed(2)}</p>
      </div>
      <button onClick={() => addToCart(product)} className={styles.addButton}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
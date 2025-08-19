// app/page.tsx
import { getProducts } from "./lib/api";
import ProductCard from "./components/ProductCard/ProductCard";
import styles from "./page.module.css";

export default async function HomePage() {
  const products = await getProducts();

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Explore Our Collection</h1>
      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
// app/components/Cart/Cart.tsx
"use client";
import { useCart } from "../../hooks/useCart";
import styles from "./Cart.module.css";
import Image from "next/image";

// SVG Icon as a React Component
const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);

const Cart = () => {
  const { isCartOpen, toggleCart, cartItems, removeFromCart, addToCart, getCartTotal } = useCart();

  return (
    <>
      <div className={`${styles.overlay} ${isCartOpen ? styles.show : ""}`} onClick={toggleCart}></div>
      <div className={`${styles.cartPanel} ${isCartOpen ? styles.open : ""}`}>
        <div className={styles.header}>
          <h2>Your Cart</h2>
          <button onClick={toggleCart} className={styles.closeButton}>
            <CloseIcon />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <p className={styles.emptyMessage}>Your cart is empty.</p>
        ) : (
          <div className={styles.cartContent}>
            <div className={styles.itemList}>
              {cartItems.map((item) => (
                <div key={item.id} className={styles.cartItem}>
                  <Image src={item.imageUrl} alt={item.name} width={60} height={60} className={styles.itemImage} />
                  <div className={styles.itemDetails}>
                    <p className={styles.itemName}>{item.name}</p>
                    <p className={styles.itemPrice}>${item.price.toFixed(2)}</p>
                    <div className={styles.quantityControl}>
                      <button onClick={() => removeFromCart(item.id)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => addToCart(item)}>+</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.footer}>
              <div className={styles.total}>
                <span>Subtotal</span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>
              <button className={styles.checkoutButton}>Proceed to Checkout</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
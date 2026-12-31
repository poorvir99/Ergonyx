// src/context/CartContext.jsx

import { createContext, useContext, useEffect, useState } from "react";
import { allProducts } from "../data/catalog";

const CartContext = createContext(null);
const STORAGE_KEY = "ergonyx-cart";
const FREE_SHIPPING_FROM = 999;
const SHIPPING_FEE = 99;

const loadCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(loadCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // cart still works if the browser blocks storage
    }
  }, [cart]);

  const same = (line, id, color) => line.id === id && line.color === color;

  const addItem = (id, color = "") =>
    setCart((prev) =>
      prev.some((line) => same(line, id, color))
        ? prev.map((line) => (same(line, id, color) ? { ...line, qty: line.qty + 1 } : line))
        : [...prev, { id, color, qty: 1 }]
    );

  // A quantity of 0 removes the line
  const setQty = (id, color, qty) =>
    setCart((prev) =>
      prev
        .map((line) => (same(line, id, color) ? { ...line, qty } : line))
        .filter((line) => line.qty > 0)
    );

  // Attach names and prices, skipping products that no longer exist
  const items = cart.flatMap((line) => {
    const product = allProducts.find((p) => p.id === line.id);
    return product ? [{ ...line, product }] : [];
  });

  const count = items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  return (
    <CartContext.Provider value={{ items, count, subtotal, shipping, total, addItem, setQty }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
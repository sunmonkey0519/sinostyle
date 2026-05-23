"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import type { CartItem, Cart } from "@/types/product";

interface CartContextType {
  cart: Cart;
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>({
    items: [],
    subtotal: 0,
    currency: "USD",
  });

  const addItem = useCallback((item: CartItem) => {
    setCart((prev) => {
      const existingIndex = prev.items.findIndex(
        (i) => i.productId === item.productId && i.selectedColor === item.selectedColor
      );

      let newItems: CartItem[];
      if (existingIndex > -1) {
        newItems = prev.items.map((i, idx) =>
          idx === existingIndex ? { ...i, quantity: i.quantity + item.quantity } : i
        );
      } else {
        newItems = [...prev.items, item];
      }

      const subtotal = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

      return { items: newItems, subtotal, currency: prev.currency };
    });
  }, []);

  const removeItem = useCallback((productId: string) => {
    setCart((prev) => {
      const newItems = prev.items.filter((i) => i.productId !== productId);
      const subtotal = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
      return { items: newItems, subtotal, currency: prev.currency };
    });
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity < 1) return;
    setCart((prev) => {
      const newItems = prev.items.map((i) =>
        i.productId === productId ? { ...i, quantity } : i
      );
      const subtotal = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
      return { items: newItems, subtotal, currency: prev.currency };
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart({ items: [], subtotal: 0, currency: "USD" });
  }, []);

  const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, updateQuantity, clearCart, itemCount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
import { createContext, useContext, useState, useCallback } from "react";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [quantity, setQuantity] = useState(0);
  const [open, setOpen] = useState(false);

  const addToCart = useCallback((qty = 1) => {
    setQuantity((q) => q + qty);
    setOpen(true);
  }, []);

  const removeItem = useCallback(() => setQuantity(0), []);

  const updateQuantity = useCallback((qty) => {
    setQuantity(Math.max(0, qty));
  }, []);

  return (
    <CartContext.Provider
      value={{ quantity, open, setOpen, addToCart, removeItem, updateQuantity }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};

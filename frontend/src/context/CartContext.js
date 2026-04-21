import { createContext, useContext, useState, useCallback } from "react";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [quantity, setQuantity] = useState(0);
  const [open, setOpen] = useState(false);
  const [color, setColor] = useState("orange"); // "orange" | "blue"

  const addToCart = useCallback((qty = 1, selectedColor) => {
    setQuantity((q) => q + qty);
    if (selectedColor) setColor(selectedColor);
    setOpen(true);
  }, []);

  const removeItem = useCallback(() => setQuantity(0), []);

  const updateQuantity = useCallback((qty) => {
    setQuantity(Math.max(0, qty));
  }, []);

  return (
    <CartContext.Provider
      value={{ quantity, open, setOpen, addToCart, removeItem, updateQuantity, color, setColor }}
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

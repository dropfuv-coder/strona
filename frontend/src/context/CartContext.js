import { createContext, useContext, useState, useCallback } from "react";

const CartContext = createContext(null);

const EMPTY = { orange: 0, blue: 0 };

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(EMPTY);
  const [open, setOpen] = useState(false);
  const [color, setColor] = useState("orange"); // currently selected variant in UI

  const addToCart = useCallback((qty = 1, selectedColor) => {
    const c = selectedColor || color;
    setItems((prev) => ({ ...prev, [c]: (prev[c] || 0) + qty }));
    if (selectedColor) setColor(selectedColor);
    setOpen(true);
  }, [color]);

  const updateItem = useCallback((c, qty) => {
    setItems((prev) => ({ ...prev, [c]: Math.max(0, qty) }));
  }, []);

  const removeItem = useCallback((c) => {
    if (!c) {
      setItems(EMPTY);
      return;
    }
    setItems((prev) => ({ ...prev, [c]: 0 }));
  }, []);

  const totalQuantity = (items.orange || 0) + (items.blue || 0);

  return (
    <CartContext.Provider
      value={{
        items,
        totalQuantity,
        open,
        setOpen,
        addToCart,
        updateItem,
        removeItem,
        color,
        setColor,
      }}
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

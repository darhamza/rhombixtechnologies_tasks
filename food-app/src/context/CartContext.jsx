import { createContext, useState } from "react";
import { toast } from "react-hot-toast";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // ADD TO CART
  const addToCart = (item) => {
    setCart((prevCart) => {
      const found = prevCart.find((i) => i.id === item.id);

      if (found) {
        return prevCart.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      toast.success("Added to cart");
      return [...prevCart, { ...item, qty: 1 }];

    });
  };

  // +
  const increaseQty = (id) => {
    setCart((prevCart) =>
      prevCart.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i))
    );
  };

  // -
  const decreaseQty = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0)
    );
  };

  // REMOVE
  const removeItem = (id) => {
    setCart((prevCart) => prevCart.filter((i) => i.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  // ✅ TOTAL PRICE FUNCTION
  const getTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.qty, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQty,
        decreaseQty,
        removeItem,
        clearCart,
        getTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

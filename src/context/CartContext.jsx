import React, { createContext, useState, useContext } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext();

// Custom hook to use the cart context
export const useCart = () => {
  return useContext(CartContext);
};

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // Add product to cart with options
  const addToCart = (product, options = {}) => {
    const { selectedSize, selectedToppings = [] } = options;
    
    // Calculate additional prices
    const sizePrice = selectedSize?.price || 0;
    const toppingsPrice = selectedToppings.reduce((sum, t) => sum + (t.price || 0), 0);
    const totalPrice = (product.price + sizePrice + toppingsPrice);

    setCart((prevCart) => {
      // Create a unique key for this combination of product + options
      const itemKey = `${product.id}-${selectedSize?.name || 'default'}-${selectedToppings.map(t => t.name).join(',')}`;
      
      const exists = prevCart.find((item) => item.key === itemKey);
      
      if (exists) {
        return prevCart.map((item) =>
          item.key === itemKey
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [
          ...prevCart,
          {
            ...product,
            key: itemKey,
            quantity: 1,
            selectedSize,
            selectedToppings,
            sizePrice,
            toppingsPrice,
            totalPrice,
            itemTotal: totalPrice
          }
        ];
      }
    });
  };

  // Increase quantity
  const increaseQty = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // Decrease quantity or remove if 0
  const decreaseQty = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove item completely
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // Clear the entire cart
  const clearCart = () => {
    setCart([]);
  };

  // Calculate total price including all options
  const getTotal = () => {
    return cart.reduce((sum, item) => {
      const itemTotal = (item.price + (item.sizePrice || 0) + (item.toppingsPrice || 0)) * item.quantity;
      return sum + itemTotal;
    }, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQty,
        decreaseQty,
        removeFromCart,
        getTotal,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

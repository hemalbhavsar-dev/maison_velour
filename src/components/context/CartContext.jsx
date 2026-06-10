"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const CartContext = createContext();

export function CartProvider({ children }) {

  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {

    const savedCart =
      localStorage.getItem("maison-cart");

    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }

  }, []);

  useEffect(() => {

    localStorage.setItem(
      "maison-cart",
      JSON.stringify(cartItems)
    );

  }, [cartItems]);

  // ADD TO CART
  const addToCart = (product) => {

    setCartItems((prev) => {

      const existing = prev.find(
        (item) => item._id === product._id
      );

      // already exists
      if (existing) {

        return prev.map((item) => {

          if (item._id === product._id) {

            // stock limit
            if (
              item.quantity >= item.product_stock
            ) {
              return item;
            }

            return {
              ...item,
              quantity: item.quantity + 1,
            };
          }

          return item;
        });
      }

      // new product
      return [
        ...prev,
        {
          ...product,
          quantity: 1,
        },
      ];
    });
  };

  // REMOVE
  const removeFromCart = (id) => {

    setCartItems((prev) =>
      prev.filter((item) => item._id !== id)
    );
  };

  // INCREASE
  const increaseQty = (id) => {

    setCartItems((prev) =>
      prev.map((item) => {

        if (item._id === id) {

          if (
            item.quantity >= item.product_stock
          ) {
            return item;
          }

          return {
            ...item,
            quantity: item.quantity + 1,
          };
        }

        return item;
      })
    );
  };

  // DECREASE
  const decreaseQty = (id) => {

  setCartItems((prev) =>
    prev.map((item) => {

      if (item._id === id) {

        if (item.quantity <= 1) {
          return item;
        }

        return {
          ...item,
          quantity: item.quantity - 1,
        };
      }

      return item;
    })
  );
};

  return (

    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
      }}
    >

      {children}

    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
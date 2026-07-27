"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  size: string;
  image?: string;
  isSubscription?: boolean;
}

export interface SubscriptionItem {
  id: string;
  name: string;
  price: number;
  deliveries: number;
  frequency: string;
}

interface CartContextType {
  cart: CartItem[];
  subscription: SubscriptionItem | null;
  isCartOpen: boolean;
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  setSubscription: (sub: SubscriptionItem | null) => void;
  clearCart: () => void;
  toggleCart: (open?: boolean) => void;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [subscription, setSubscriptionState] = useState<SubscriptionItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Hydrate from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem("farmhour_cart");
    const savedSub = localStorage.getItem("farmhour_sub");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error(e);
      }
    }
    if (savedSub) {
      try {
        setSubscriptionState(JSON.parse(savedSub));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Save to localStorage when state changes
  useEffect(() => {
    localStorage.setItem("farmhour_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (subscription) {
      localStorage.setItem("farmhour_sub", JSON.stringify(subscription));
    } else {
      localStorage.removeItem("farmhour_sub");
    }
  }, [subscription]);

  const toggleCart = (open?: boolean) => {
    setIsCartOpen(prev => (open !== undefined ? open : !prev));
  };

  const addToCart = (item: Omit<CartItem, "quantity">) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev =>
      prev
        .map(item => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter(item => item.quantity > 0)
    );
  };

  const setSubscription = (sub: SubscriptionItem | null) => {
    setSubscriptionState(sub);
    if (sub) {
      // Open cart to show subscription added
      setIsCartOpen(true);
    }
  };

  const clearCart = () => {
    setCart([]);
    setSubscriptionState(null);
  };

  const cartTotal =
    cart.reduce((sum, item) => sum + item.price * item.quantity, 0) +
    (subscription ? subscription.price : 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        subscription,
        isCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        setSubscription,
        clearCart,
        toggleCart,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

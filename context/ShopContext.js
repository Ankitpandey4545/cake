"use client";
import { createContext, useContext, useEffect, useState } from "react";

const ShopContext = createContext();

export function ShopProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setCart(JSON.parse(localStorage.getItem("cake-palace-cart") || "[]"));
      setWishlist(JSON.parse(localStorage.getItem("cake-palace-wishlist") || "[]"));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => { if (ready) localStorage.setItem("cake-palace-cart", JSON.stringify(cart)); }, [cart, ready]);
  useEffect(() => { if (ready) localStorage.setItem("cake-palace-wishlist", JSON.stringify(wishlist)); }, [wishlist, ready]);

  const addToCart = (product, options = {}) => {
    const item = {
      key: `${product.id}-${options.weight || "1 kg"}-${options.flavour || product.flavour}-${options.eggless ?? product.eggless}`,
      id: product.id,
      name: product.name,
      image: product.image,
      price: options.price ?? product.weightPrices?.[options.weight || "1 kg"] ?? product.price,
      weight: options.weight || "1 kg",
      flavour: options.flavour || product.flavour,
      eggless: options.eggless ?? product.eggless,
      message: options.message || "",
      quantity: options.quantity || 1
    };
    setCart(prev => {
      const found = prev.find(x => x.key === item.key);
      return found ? prev.map(x => x.key === item.key ? { ...x, quantity: x.quantity + item.quantity } : x) : [...prev, item];
    });
  };

  const updateQuantity = (key, quantity) => setCart(prev => prev.map(x => x.key === key ? { ...x, quantity: Math.max(1, quantity) } : x));
  const removeFromCart = key => setCart(prev => prev.filter(x => x.key !== key));
  const toggleWishlist = product => setWishlist(prev => prev.some(x => x.id === product.id) ? prev.filter(x => x.id !== product.id) : [...prev, product]);
  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  return <ShopContext.Provider value={{ cart, wishlist, cartCount, addToCart, updateQuantity, removeFromCart, toggleWishlist, clearCart }}>{children}</ShopContext.Provider>;
}

export const useShop = () => useContext(ShopContext);
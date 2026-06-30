import React, { createContext, useContext, useState, useEffect } from 'react';
import cartService from '../services/cartService';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    } else {
      // Clear cart when user logs out
      setCart([]);
      setTotalItems(0);
      setTotalPrice(0);
    }
  }, [isAuthenticated]);

  const fetchCart = async () => {
    try {
      setIsLoading(true);
      const response = await cartService.getCart();
      setCart(response.cart || []);
      setTotalItems(response.totalItems || 0);
      setTotalPrice(response.totalPrice || 0);
    } catch (error) {
      console.error('Failed to fetch cart:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    try {
      setIsLoading(true);
      const response = await cartService.addToCart(productId, quantity);
      setCart(response.cart || []);
      setTotalItems(response.totalItems || 0);
      
      // Calculate total price
      const newTotalPrice = (response.cart || []).reduce(
        (sum, item) => sum + (item.productId.price * item.quantity),
        0
      );
      setTotalPrice(newTotalPrice);
      
      return response;
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updateCartItem = async (productId, quantity) => {
    try {
      setIsLoading(true);
      const response = await cartService.updateCartItem(productId, quantity);
      setCart(response.cart || []);
      setTotalItems(response.totalItems || 0);
      
      // Calculate total price
      const newTotalPrice = (response.cart || []).reduce(
        (sum, item) => sum + (item.productId.price * item.quantity),
        0
      );
      setTotalPrice(newTotalPrice);
      
      return response;
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      setIsLoading(true);
      const response = await cartService.removeFromCart(productId);
      setCart(response.cart || []);
      setTotalItems(response.totalItems || 0);
      
      // Calculate total price
      const newTotalPrice = (response.cart || []).reduce(
        (sum, item) => sum + (item.productId.price * item.quantity),
        0
      );
      setTotalPrice(newTotalPrice);
      
      return response;
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const clearCart = async () => {
    try {
      setIsLoading(true);
      await cartService.clearCart();
      setCart([]);
      setTotalItems(0);
      setTotalPrice(0);
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const getCartItemQuantity = (productId) => {
    const item = cart.find(item => item.productId._id === productId);
    return item ? item.quantity : 0;
  };

  const isInCart = (productId) => {
    return cart.some(item => item.productId._id === productId);
  };

  const value = {
    cart,
    totalItems,
    totalPrice,
    isLoading,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    fetchCart,
    getCartItemQuantity,
    isInCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartContext;
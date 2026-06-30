import api from './api';

const CART_ENDPOINTS = {
  CART: '/cart',
  ADD: '/cart/add',
  UPDATE: '/cart/update',
  REMOVE: '/cart/remove',
  CLEAR: '/cart/clear',
};

export const cartService = {
  // Get cart
  getCart: async () => {
    try {
      const response = await api.get(CART_ENDPOINTS.CART);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch cart' };
    }
  },

  // Add item to cart
  addToCart: async (productId, quantity = 1) => {
    try {
      const response = await api.post(CART_ENDPOINTS.ADD, {
        productId,
        quantity,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to add to cart' };
    }
  },

  // Update cart item quantity
  updateCartItem: async (productId, quantity) => {
    try {
      const response = await api.put(CART_ENDPOINTS.UPDATE, {
        productId,
        quantity,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update cart' };
    }
  },

  // Remove item from cart
  removeFromCart: async (productId) => {
    try {
      const response = await api.delete(`${CART_ENDPOINTS.REMOVE}/${productId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to remove from cart' };
    }
  },

  // Clear cart
  clearCart: async () => {
    try {
      const response = await api.delete(CART_ENDPOINTS.CLEAR);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to clear cart' };
    }
  },
};

export default cartService;
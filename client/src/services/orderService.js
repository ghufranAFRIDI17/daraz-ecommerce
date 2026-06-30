import api from './api';

const ORDER_ENDPOINTS = {
  ORDERS: '/orders',
  CREATE: '/orders',
  USER_ORDERS: '/orders',
};

export const orderService = {
  // Create new order
  createOrder: async (orderData) => {
    try {
      const response = await api.post(ORDER_ENDPOINTS.CREATE, orderData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to create order' };
    }
  },

  // Get user orders
  getUserOrders: async () => {
    try {
      const response = await api.get(ORDER_ENDPOINTS.USER_ORDERS);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch orders' };
    }
  },

  // Get single order
  getOrder: async (orderId) => {
    try {
      const response = await api.get(`${ORDER_ENDPOINTS.ORDERS}/${orderId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch order' };
    }
  },
};

export default orderService;
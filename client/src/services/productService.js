import api from './api';

const PRODUCT_ENDPOINTS = {
  PRODUCTS: '/products',
  CATEGORIES: '/products/categories',
  ADVERTISEMENTS: '/products/advertisements',
  RANDOM: '/products/random',
};

export const productService = {
  // Get all products with filters
  getProducts: async (filters = {}) => {
    try {
      const params = new URLSearchParams();
      
      if (filters.category) params.append('category', filters.category);
      if (filters.search) params.append('search', filters.search);
      if (filters.page) params.append('page', filters.page);
      if (filters.limit) params.append('limit', filters.limit);
      
      const response = await api.get(`${PRODUCT_ENDPOINTS.PRODUCTS}?${params}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch products' };
    }
  },

  // Get single product
  getProduct: async (id) => {
    try {
      const response = await api.get(`${PRODUCT_ENDPOINTS.PRODUCTS}/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch product' };
    }
  },

  // Get categories
  getCategories: async () => {
    try {
      const response = await api.get(PRODUCT_ENDPOINTS.CATEGORIES);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch categories' };
    }
  },

  // Get advertisements
  getAdvertisements: async () => {
    try {
      const response = await api.get(PRODUCT_ENDPOINTS.ADVERTISEMENTS);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch advertisements' };
    }
  },

  // Get random products
  getRandomProducts: async (limit = 8) => {
    try {
      const response = await api.get(`${PRODUCT_ENDPOINTS.RANDOM}?limit=${limit}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch random products' };
    }
  },

  // Search products
  searchProducts: async (searchTerm, category = '') => {
    try {
      const params = new URLSearchParams();
      params.append('search', searchTerm);
      if (category) params.append('category', category);
      
      const response = await api.get(`${PRODUCT_ENDPOINTS.PRODUCTS}?${params}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Search failed' };
    }
  },
};

export default productService;
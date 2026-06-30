// Utility functions for image handling with fallback support

const generatePlaceholder = (text, width = 400, height = 400, bgColor = '6B7280', textColor = 'FFFFFF') => {
  const encodedText = encodeURIComponent(text);
  return `https://via.placeholder.com/${width}x${height}/${bgColor}/${textColor}?text=${encodedText}`;
};

const getImageWithFallback = (imageUrl, placeholderUrl, title = 'Image') => {
  return {
    primary: imageUrl,
    fallback: placeholderUrl || generatePlaceholder(title),
    alt: title
  };
};

const validateImageUrl = (url) => {
  const urlPattern = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
  return urlPattern.test(url);
};

const getUnsplashImage = (width = 400, height = 400, query = '', seed = '') => {
  const baseUrl = 'https://images.unsplash.com/photo';
  const params = new URLSearchParams({
    w: width,
    h: height,
    fit: 'crop'
  });
  
  if (query) {
    params.append('q', query);
  }
  
  if (seed) {
    params.append('sig', seed);
  }
  
  return `${baseUrl}-${seed}?${params.toString()}`;
};

// Default image URLs for different categories
const defaultImages = {
  electronics: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=400&fit=crop',
  fashion: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=400&fit=crop',
  'home-garden': 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop',
  'health-beauty': 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop',
  sports: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
  books: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  automotive: 'https://images.unsplash.com/photo-1549399735-cfc2006e7d75?w=400&h=400&fit=crop',
  'baby-kids': 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&h=400&fit=crop',
  groceries: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop',
  travel: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=400&fit=crop',
  default: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=400&fit=crop'
};

const getCategoryDefaultImage = (categoryName) => {
  const key = categoryName.toLowerCase().replace(/[^a-z]/g, '-');
  return defaultImages[key] || defaultImages.default;
};

// Enhanced image response with fallback support
const enhanceImageData = (item) => {
  if (!item) return null;
  
  const enhanced = { ...item };
  
  if (enhanced.image) {
    enhanced.imageData = getImageWithFallback(
      enhanced.image,
      enhanced.placeholder,
      enhanced.title || enhanced.name || 'Item'
    );
  }
  
  return enhanced;
};

// Process arrays of items with image enhancement
const enhanceImageArray = (items) => {
  if (!Array.isArray(items)) return [];
  return items.map(enhanceImageData).filter(Boolean);
};

module.exports = {
  generatePlaceholder,
  getImageWithFallback,
  validateImageUrl,
  getUnsplashImage,
  getCategoryDefaultImage,
  enhanceImageData,
  enhanceImageArray,
  defaultImages
};
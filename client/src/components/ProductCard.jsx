import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import SmartImage from './SmartImage';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product._id, 1);
  };

  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Link to={`/product/${product._id}`} className="group">
      <div className="bg-white rounded-sm border border-gray-200 hover:shadow-daraz-lg transition-all duration-300 hover:border-gray-300 overflow-hidden">
        {/* Product Image */}
        <div className="relative aspect-square bg-gray-50 overflow-hidden">
          <SmartImage
            src={product.image}
            fallbackSrc={product.placeholder}
            alt={product.name || product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            optimize={{ width: 360, height: 360, quality: 60 }}
          />
          
          {/* Discount Badge */}
          {discountPercentage > 0 && (
            <div className="absolute top-2 left-2 bg-daraz-orange text-white text-xs font-bold px-2 py-1 rounded">
              -{discountPercentage}%
            </div>
          )}

          {/* Free Shipping Badge */}
          {product.freeShipping && (
            <div className="absolute top-2 right-2 bg-green-500 text-white text-xs font-medium px-2 py-1 rounded">
              Free Shipping
            </div>
          )}

          {/* Quick Add Button - Shows on Hover */}
          <div className="absolute bottom-2 left-2 right-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity duration-300">
            <button
              onClick={handleAddToCart}
              className="w-full bg-daraz-orange text-white py-2 rounded-sm font-medium hover:bg-daraz-dark-orange transition-colors duration-200 text-sm"
            >
              Add to Cart
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-3">
          {/* Product Name */}
          <h3 className="text-sm text-gray-800 font-normal leading-5 mb-2 line-clamp-2 group-hover:text-daraz-orange transition-colors">
            {product.name || product.title}
          </h3>

          {/* Rating */}
          <div className="flex items-center mb-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-3 h-3 ${
                    i < Math.floor(product.rating || 4.5) 
                      ? 'text-yellow-400' 
                      : 'text-gray-300'
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              ))}
              <span className="text-xs text-gray-500 ml-1">
                ({product.reviews || Math.floor(Math.random() * 1000) + 50})
              </span>
            </div>
          </div>

          {/* Price Section */}
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="text-daraz-orange font-bold text-lg">
                Rs {product.price}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-gray-400 text-sm line-through">
                  Rs {product.originalPrice}
                </span>
              )}
            </div>
            
            {/* Location & Shipping */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">
                📍 {product.location || 'Karachi'}
              </span>
              {product.freeShipping && (
                <span className="text-xs text-green-600 font-medium">
                  Free Delivery
                </span>
              )}
            </div>
          </div>

          {/* Sold Info */}
          {product.sold && (
            <div className="mt-2">
              <span className="text-xs text-gray-500">
                {product.sold} sold
              </span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
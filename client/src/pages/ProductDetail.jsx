import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import productService from '../services/productService';
import SmartImage from '../components/SmartImage';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart, isInCart, getCartItemQuantity } = useCart();
  const { isAuthenticated } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await productService.getProduct(id);
        setProduct(data?.product || data);
      } catch (error) {
        console.error('Failed to fetch product:', error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      alert('Please login to add items to cart');
      navigate('/login');
      return;
    }

    setAddingToCart(true);
    try {
      await addToCart(product._id, quantity);
      alert('Product added to cart!');
    } catch (error) {
      alert(error.message || 'Failed to add to cart');
    } finally {
      setAddingToCart(false);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={i <= rating ? 'text-yellow-400' : 'text-gray-300'}>
          ★
        </span>
      );
    }
    return stars;
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse flex flex-col lg:flex-row gap-8">
          <div className="w-full lg:w-1/2 h-96 bg-gray-300 rounded"></div>
          <div className="w-full lg:w-1/2 space-y-4">
            <div className="h-8 bg-gray-300 rounded"></div>
            <div className="h-4 bg-gray-300 rounded w-1/2"></div>
            <div className="h-6 bg-gray-300 rounded w-1/3"></div>
            <div className="h-20 bg-gray-300 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
        <button onClick={() => navigate('/')} className="btn-primary">
          Back to Home
        </button>
      </div>
    );
  }

  const productTitle = product.title || product.name || 'Product';

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="text-sm text-gray-600">
            <span className="hover:text-orange-500 cursor-pointer">Daraz</span>
            <span className="mx-2">/</span>
            <span className="hover:text-orange-500 cursor-pointer">{product.category?.name || 'Category'}</span>
            <span className="mx-2">/</span>
            <span className="text-gray-400">{productTitle}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Product Image Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-md shadow-sm p-6 lg:sticky lg:top-6">
              <div className="aspect-square bg-gray-100 rounded-md overflow-hidden mb-4">
                <SmartImage
                  src={product.image}
                  alt={productTitle}
                  className="w-full h-full object-cover"
                  optimize={{ width: 900, height: 900, quality: 70 }}
                  width={900}
                  height={900}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>
              
              {/* Thumbnail Gallery */}
              <div className="flex space-x-2">
                <div className="w-16 h-16 bg-gray-100 rounded border-2 border-orange-500 overflow-hidden">
                  <SmartImage
                    src={product.image}
                    alt="Thumbnail"
                    className="w-full h-full object-cover"
                    optimize={{ width: 128, height: 128, quality: 60 }}
                    width={64}
                    height={64}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="w-16 h-16 bg-gray-100 rounded opacity-50 overflow-hidden">
                  <SmartImage
                    src={product.image}
                    alt="Thumbnail"
                    className="w-full h-full object-cover"
                    optimize={{ width: 128, height: 128, quality: 60 }}
                    width={64}
                    height={64}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
              
              {/* Share Buttons */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-2">Share:</p>
                <div className="flex space-x-2">
                  <button className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                    </svg>
                  </button>
                  <button className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Product Details Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-md shadow-sm p-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-4">{productTitle}</h1>
              
              {/* Rating */}
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex">{renderStars(product.rating || 4)}</div>
                <span className="text-sm text-gray-600">({product.rating || 4}/5)</span>
                <span className="text-sm text-gray-400">|</span>
                <span className="text-sm text-gray-600">156 Ratings</span>
              </div>

              {/* Price Section */}
              <div className="mb-6">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl font-bold text-orange-500">Rs. {product.price}</span>
                  <span className="text-lg text-gray-400 line-through">Rs. {Math.round(product.price * 1.5)}</span>
                  <span className="bg-orange-100 text-orange-600 px-2 py-1 rounded text-sm font-semibold">
                    -33%
                  </span>
                </div>
                <p className="text-sm text-green-600 mt-1">You save Rs. {Math.round(product.price * 0.5)}</p>
              </div>

              {/* Delivery Info */}
              <div className="bg-gray-50 rounded-md p-4 mb-6">
                <h3 className="font-semibold text-gray-800 mb-3">Delivery Options</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
                    </svg>
                    <span>Standard Delivery: 3-5 business days</span>
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z"/>
                    </svg>
                    <span>Cash on Delivery Available</span>
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm3 2h6v4H7V6zm8 2v2h1V8h-1zm-2-2h1v4h-1V6zm-4 8v-1c0-.55.45-1 1-1s1 .45 1 1v1h-2z" clipRule="evenodd"/>
                    </svg>
                    <span>14 Days Free & Easy Returns</span>
                  </div>
                </div>
              </div>

              {/* Quantity and Add to Cart */}
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <label className="font-semibold text-gray-700">Quantity:</label>
                  <div className="flex items-center border rounded">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-2 hover:bg-gray-100 border-r"
                    >
                      -
                    </button>
                    <span className="px-4 py-2 min-w-[3rem] text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-2 hover:bg-gray-100 border-l"
                    >
                      +
                    </button>
                  </div>
                </div>

                {product.inStock ? (
                  <div className="space-y-3">
                    <button
                      onClick={handleAddToCart}
                      disabled={addingToCart}
                      className="w-full bg-orange-500 text-white py-3 rounded font-semibold hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {addingToCart ? 'Adding...' : 'Add to Cart'}
                    </button>
                    
                    <button className="w-full border-2 border-orange-500 text-orange-500 py-3 rounded font-semibold hover:bg-orange-50">
                      Buy Now
                    </button>
                  </div>
                ) : (
                  <button disabled className="w-full bg-gray-300 text-gray-500 py-3 rounded font-semibold cursor-not-allowed">
                    Out of Stock
                  </button>
                )}

                {isAuthenticated && (
                  <button className="flex items-center justify-center w-full text-gray-600 py-2 border border-gray-300 rounded hover:bg-gray-50">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                    </svg>
                    Add to Wishlist
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Seller Info & Recommendations */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              {/* Seller Info */}
              <div className="bg-white rounded-md shadow-sm p-6">
                <h3 className="font-semibold text-gray-800 mb-4">Sold by</h3>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                    <span className="text-orange-600 font-bold">D</span>
                  </div>
                  <div>
                    <p className="font-semibold">Daraz Official Store</p>
                    <div className="flex items-center text-sm text-gray-600">
                      <span className="text-yellow-400 mr-1">★</span>
                      <span>4.8 (2.1k reviews)</span>
                    </div>
                  </div>
                </div>
                <button className="w-full border border-orange-500 text-orange-500 py-2 rounded hover:bg-orange-50">
                  Visit Store
                </button>
              </div>

              {/* Return Policy */}
              <div className="bg-white rounded-md shadow-sm p-6">
                <h3 className="font-semibold text-gray-800 mb-4">Return & Warranty</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
                    <span>14 Days Easy Return</span>
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
                    <span>Warranty Not Available</span>
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
                    <span>100% Authentic</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Description */}
        <div className="mt-8">
          <div className="bg-white rounded-md shadow-sm p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Product Description</h3>
            <div className="prose max-w-none text-gray-700">
              <p>{product.description}</p>
              
              <h4 className="font-semibold mt-6 mb-3">Product Details:</h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Category: {product.category?.name || 'General'}</li>
                <li>Stock Quantity: {product.stockQuantity || 'Available'}</li>
                <li>Product ID: {product._id}</li>
                <li>Condition: New</li>
              </ul>

              <h4 className="font-semibold mt-6 mb-3">Key Features:</h4>
              <ul className="list-disc list-inside space-y-1">
                <li>High quality materials</li>
                <li>Durable construction</li>
                <li>Easy to use</li>
                <li>Great value for money</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
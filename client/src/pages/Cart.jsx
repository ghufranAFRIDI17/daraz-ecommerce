import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import orderService from '../services/orderService';
import SmartImage from '../components/SmartImage';

const Cart = () => {
  const { cart, totalItems, totalPrice, updateCartItem, removeFromCart, clearCart, fetchCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [orderLoading, setOrderLoading] = useState(false);
  const navigate = useNavigate();

  const handleQuantityChange = async (productId, newQuantity) => {
    if (newQuantity < 1) return;
    
    setLoading(true);
    try {
      await updateCartItem(productId, newQuantity);
    } catch (error) {
      alert('Failed to update cart');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveItem = async (productId) => {
    setLoading(true);
    try {
      await removeFromCart(productId);
    } catch (error) {
      alert('Failed to remove item');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckout = async () => {
    setOrderLoading(true);
    try {
      if (!cart || cart.length === 0) {
        alert('Your cart is empty');
        return;
      }

      const orderData = {
        shippingAddress: {
          street: '123 Default Street',
          city: 'Default City',
          state: 'Default State',
          zipCode: '12345',
          country: 'Default Country'
        }
      };
      
      await orderService.createOrder(orderData);

      // Server clears the cart on successful order creation; sync client state too.
      await fetchCart();
      alert('Order placed successfully!');
      navigate('/profile');
    } catch (error) {
      alert(error.message || 'Failed to place order');
    } finally {
      setOrderLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="bg-gray-50 min-h-screen">
        {/* Breadcrumb */}
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <nav className="text-sm text-gray-600">
              <Link to="/" className="hover:text-orange-500">Daraz</Link>
              <span className="mx-2">/</span>
              <span className="text-gray-400">Shopping Cart</span>
            </nav>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 text-center">
          <div className="bg-white rounded-md shadow-sm p-8 sm:p-16">
            <div className="text-gray-400 mb-6">
              <svg className="w-24 h-24 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7 4V2a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v2H3a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1h1v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7h1a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-1V2a1 1 0 0 0-1-1h-1a1 1 0 0 0-1 1v2H7Z"/>
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Your shopping cart is empty</h1>
            <p className="text-gray-600 mb-8">Start adding some items to your cart</p>
            <Link 
              to="/" 
              className="inline-block bg-orange-500 text-white px-8 py-3 rounded font-semibold hover:bg-orange-600 transition-colors"
            >
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="text-sm text-gray-600">
            <Link to="/" className="hover:text-orange-500">Daraz</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-400">Shopping Cart</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Shopping Cart ({totalItems} items)</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-md shadow-sm">
              {/* Header */}
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 rounded-t-md">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <h2 className="font-semibold text-gray-800">Items in your cart</h2>
                  <button
                    onClick={clearCart}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Clear All
                  </button>
                </div>
              </div>

              {/* Cart Items List */}
              <div className="divide-y divide-gray-200">
                {cart.map((item) => (
                  <div key={item.productId._id} className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-0 sm:space-x-4">
                      {/* Product Image */}
                      <div className="flex-shrink-0">
                        <SmartImage
                          src={item.productId.image}
                          alt={item.productId.title}
                          className="w-20 h-20 object-cover rounded border"
                          optimize={{ width: 160, height: 160, quality: 60 }}
                          width={80}
                          height={80}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">
                          {item.productId.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2">
                          Category: {item.productId.category?.name || 'General'}
                        </p>
                        
                        {/* Price and Total */}
                        <div className="flex items-center space-x-2 mb-3">
                          <span className="text-lg font-bold text-orange-500">
                            Rs. {item.productId.price}
                          </span>
                          <span className="text-sm text-gray-400">each</span>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center border rounded">
                            <button
                              onClick={() => handleQuantityChange(item.productId._id, item.quantity - 1)}
                              disabled={loading || item.quantity <= 1}
                              className="px-3 py-1 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              -
                            </button>
                            <span className="px-4 py-1 min-w-[3rem] text-center">{item.quantity}</span>
                            <button
                              onClick={() => handleQuantityChange(item.productId._id, item.quantity + 1)}
                              disabled={loading}
                              className="px-3 py-1 hover:bg-gray-100 disabled:opacity-50"
                            >
                              +
                            </button>
                          </div>
                          
                          <button
                            onClick={() => handleRemoveItem(item.productId._id)}
                            disabled={loading}
                            className="text-red-500 hover:text-red-700 text-sm disabled:opacity-50"
                          >
                            Remove
                          </button>
                        </div>
                      </div>

                      {/* Item Total */}
                      <div className="text-left sm:text-right self-start sm:self-auto">
                        <p className="text-lg font-bold text-gray-900">
                          Rs. {(item.productId.price * item.quantity).toFixed(0)}
                        </p>
                        <p className="text-sm text-gray-600">
                          ({item.quantity} item{item.quantity > 1 ? 's' : ''})
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-md shadow-sm sticky top-6">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 rounded-t-md">
                <h2 className="font-semibold text-gray-800">Order Summary</h2>
              </div>
              
              <div className="p-6">
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal ({totalItems} items):</span>
                    <span className="font-medium">Rs. {totalPrice.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Shipping Fee:</span>
                    <span className="font-medium text-green-600">FREE</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Service Fee:</span>
                    <span className="font-medium">Rs. 0</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between">
                    <span className="font-bold text-gray-900">Total:</span>
                    <span className="font-bold text-lg text-orange-500">Rs. {totalPrice.toFixed(0)}</span>
                  </div>
                </div>

                {/* Payment Options */}
                <div className="mb-6">
                  <h4 className="font-semibold text-sm text-gray-700 mb-3">Payment Options</h4>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="radio" name="payment" className="mr-2" defaultChecked />
                      <span className="text-sm">Cash on Delivery</span>
                    </label>
                    <label className="flex items-center">
                      <input type="radio" name="payment" className="mr-2" />
                      <span className="text-sm">Credit/Debit Card</span>
                    </label>
                    <label className="flex items-center">
                      <input type="radio" name="payment" className="mr-2" />
                      <span className="text-sm">JazzCash/EasyPaisa</span>
                    </label>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={orderLoading}
                  className="w-full bg-orange-500 text-white py-3 rounded font-semibold hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed mb-3"
                >
                  {orderLoading ? 'Processing Order...' : 'Proceed to Checkout'}
                </button>

                <Link
                  to="/"
                  className="block w-full text-center border border-orange-500 text-orange-500 py-3 rounded font-semibold hover:bg-orange-50"
                >
                  Continue Shopping
                </Link>

                {/* Security Info */}
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <div className="flex items-center text-xs text-gray-600">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"/>
                    </svg>
                    <span>Safe and Secure payments. Easy returns. 100% Authentic products.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
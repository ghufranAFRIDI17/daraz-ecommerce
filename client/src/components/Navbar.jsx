import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import SearchBar from './SearchBar';
import '../styles/custom.css';

const Navbar = () => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const handleSearch = (query) => {
    navigate(`/?search=${encodeURIComponent(query)}`);
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50">
      {/* Top Navigation Bar - Daraz Style */}
      <div className="bg-gray-100 text-gray-600 text-xs border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 py-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link to="/" className="hover:text-orange-500 transition-colors">
                <span className="flex items-center">
                  <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                  </svg>
                  Sell On Daraz
                </span>
              </Link>
              <div className="relative group">
                <span className="flex items-center cursor-pointer hover:text-orange-500 transition-colors">
                  <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
                  </svg>
                  Help & Support
                </span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <div className="relative">
                <button 
                  onClick={() => setShowLanguageMenu(!showLanguageMenu)}
                  className="flex items-center space-x-1 hover:text-daraz-orange transition-colors"
                >
                  <span>🇺🇸</span>
                  <span>EN</span>
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"/>
                  </svg>
                </button>
                {showLanguageMenu && (
                  <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded-md shadow-lg">
                    <div className="py-1">
                      <button className="flex items-center w-full px-4 py-2 text-sm hover:bg-gray-100">
                        🇺🇸 English
                      </button>
                      <button className="flex items-center w-full px-4 py-2 text-sm hover:bg-gray-100">
                        🇵🇰 اردو
                      </button>
                    </div>
                  </div>
                )}
              </div>
              <span className="flex items-center">
                <svg className="w-3 h-3 mr-1 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                100% Authentic
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation - Authentic Daraz Layout */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 py-3 sm:py-0 sm:h-20">
            {/* Logo - Exact Daraz Style */}
            <Link to="/" className="flex-shrink-0 mr-0 sm:mr-6 lg:mr-8">
              <div className="flex items-center">
                <span className="text-3xl font-bold text-daraz-orange tracking-tight">
                  daraz
                </span>
                <span className="text-xs text-gray-500 ml-1 mt-2">.pk</span>
              </div>
            </Link>

            {/* Search Bar - Enhanced Real-time Search */}
            <SearchBar onSearch={handleSearch} />

            {/* Right Side Icons - Daraz Style */}
            <div className="flex items-center space-x-3 sm:space-x-6">
              {/* Account */}
              <div className="relative">
                {isAuthenticated ? (
                  <div className="relative">
                    <button 
                      onClick={() => setShowUserMenu(!showUserMenu)}
                      className="flex items-center space-x-2 text-gray-700 hover:text-daraz-orange transition-colors"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
                      </svg>
                      <div className="hidden md:block text-left">
                        <div className="text-xs text-gray-500">Hello</div>
                        <div className="font-medium text-sm truncate max-w-20">{user?.name}</div>
                      </div>
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"/>
                      </svg>
                    </button>
                    {showUserMenu && (
                      <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-md shadow-daraz-lg z-50">
                        <div className="py-2">
                          <Link 
                            to="/profile" 
                            className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 border-b border-gray-100"
                            onClick={() => setShowUserMenu(false)}
                          >
                            <svg className="w-4 h-4 mr-3 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
                            </svg>
                            Manage My Account
                          </Link>
                          <Link 
                            to="/profile" 
                            className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 border-b border-gray-100"
                            onClick={() => setShowUserMenu(false)}
                          >
                            <svg className="w-4 h-4 mr-3 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
                            </svg>
                            My Orders
                          </Link>
                          <Link 
                            to="/profile" 
                            className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 border-b border-gray-100"
                            onClick={() => setShowUserMenu(false)}
                          >
                            <svg className="w-4 h-4 mr-3 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"/>
                            </svg>
                            My Wishlist
                          </Link>
                          <button 
                            onClick={handleLogout}
                            className="flex items-center w-full px-4 py-3 text-sm text-red-600 hover:bg-red-50"
                          >
                            <svg className="w-4 h-4 mr-3" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd"/>
                            </svg>
                            Logout
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link 
                    to="/login" 
                    className="flex items-center space-x-2 text-gray-700 hover:text-daraz-orange transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
                    </svg>
                    <div className="hidden md:block text-left">
                      <div className="text-xs text-gray-500">Hello</div>
                      <div className="font-medium text-sm">Sign In</div>
                    </div>
                  </Link>
                )}
              </div>

              {/* Cart */}
              <Link 
                to="/cart" 
                className="relative flex items-center space-x-2 text-gray-700 hover:text-daraz-orange transition-colors"
              >
                <div className="relative">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/>
                  </svg>
                  {totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-daraz-orange text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                      {totalItems > 9 ? '9+' : totalItems}
                    </span>
                  )}
                </div>
                <div className="hidden md:block text-left">
                  <div className="text-xs text-gray-500">Cart</div>
                  <div className="font-medium text-sm">
                    {totalItems} {totalItems === 1 ? 'Item' : 'Items'}
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Navigation - Categories */}
      <div className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-8 py-3 text-sm overflow-x-auto">
            <Link
              to={{ pathname: '/', hash: '#categories' }}
              className="text-gray-900 hover:text-daraz-orange transition-colors font-semibold whitespace-nowrap"
            >
              Categories
            </Link>
            <Link 
              to={`/?category=${encodeURIComponent('Electronics')}`}
              className="text-gray-700 hover:text-daraz-orange transition-colors font-medium whitespace-nowrap"
            >
              Electronics
            </Link>
            <Link 
              to={`/?category=${encodeURIComponent("Women's Fashion")}`}
              className="text-gray-700 hover:text-daraz-orange transition-colors font-medium whitespace-nowrap"
            >
              Women's Fashion
            </Link>
            <Link 
              to={`/?category=${encodeURIComponent("Men's Fashion")}`}
              className="text-gray-700 hover:text-daraz-orange transition-colors font-medium whitespace-nowrap"
            >
              Men's Fashion
            </Link>
            <Link 
              to={`/?category=${encodeURIComponent('Home & Living')}`}
              className="text-gray-700 hover:text-daraz-orange transition-colors font-medium whitespace-nowrap"
            >
              Home & Living
            </Link>
            <Link 
              to={`/?category=${encodeURIComponent('Health & Beauty')}`}
              className="text-gray-700 hover:text-daraz-orange transition-colors font-medium whitespace-nowrap"
            >
              Health & Beauty
            </Link>
            <Link 
              to={`/?category=${encodeURIComponent('Sports & Outdoor')}`}
              className="text-gray-700 hover:text-daraz-orange transition-colors font-medium whitespace-nowrap"
            >
              Sports & Outdoor
            </Link>
            <Link 
              to={`/?category=${encodeURIComponent('Automotive')}`}
              className="text-gray-700 hover:text-daraz-orange transition-colors font-medium whitespace-nowrap"
            >
              Automotive
            </Link>
            <Link 
              to={{ pathname: '/', hash: '#flash-sale' }}
              className="text-daraz-orange font-semibold whitespace-nowrap flex items-center"
            >
              ⚡ Flash Sale
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
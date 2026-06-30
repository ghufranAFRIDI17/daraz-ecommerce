import React, { useState, useEffect } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import CategorySidebar from '../components/CategorySidebar';
import AdSlider from '../components/AdSlider';
import ProductCard from '../components/ProductCard';
import SmartImage from '../components/SmartImage';
import productService from '../services/productService';
import { scrollToHashWithOffset } from '../utils/scroll';

const Home = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const [products, setProducts] = useState([]);
  const [randomProducts1, setRandomProducts1] = useState([]);
  const [randomProducts2, setRandomProducts2] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [productsLoading, setProductsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const searchTerm = searchParams.get('search') || '';
  const categoryParam = (searchParams.get('category') || '').trim();

  const normalizeCategoryName = (value) =>
    String(value || '')
      .toLowerCase()
      .replace(/&/g, 'and')
      .replace(/\s+/g, ' ')
      .trim();

  // Fetch main products
  const fetchProducts = async (page = 1) => {
    try {
      setProductsLoading(true);
      const filters = {
        page,
        limit: 12,
        category: selectedCategory,
        search: searchTerm
      };
      
      const data = await productService.getProducts(filters);
      
      // Ensure we have valid data
      const productsList = Array.isArray(data.products) ? data.products : [];
      const pageCurrent = parseInt(data.currentPage) || 1;
      const pagesTotal = parseInt(data.totalPages) || 1;
      const productsTotal = parseInt(data.totalProducts) || 0;
      
      setProducts(productsList);
      setCurrentPage(pageCurrent);
      setTotalPages(pagesTotal);
      setTotalProducts(productsTotal);
      
      // If we're on a page that doesn't exist (no products), go back to page 1
      if (productsList.length === 0 && pageCurrent > 1) {
        setCurrentPage(1);
        // Fetch page 1
        const data1 = await productService.getProducts({ ...filters, page: 1 });
        setProducts(Array.isArray(data1.products) ? data1.products : []);
        setCurrentPage(1);
        setTotalPages(parseInt(data1.totalPages) || 1);
        setTotalProducts(parseInt(data1.totalProducts) || 0);
      }
    } catch (error) {
      console.error('Failed to fetch products:', error);
      setProducts([]);
      setTotalPages(1);
      setTotalProducts(0);
    } finally {
      setProductsLoading(false);
    }
  };

  // Fetch random products for bottom sections
  const fetchRandomProducts = async () => {
    try {
      const [data1, data2] = await Promise.all([
        productService.getRandomProducts(6),
        productService.getRandomProducts(8)
      ]);
      setRandomProducts1(data1 || []);
      setRandomProducts2(data2 || []);
    } catch (error) {
      console.error('Failed to fetch random products:', error);
    }
  };

  const fetchCategories = async () => {
    try {
      const data = await productService.getCategories();
      setCategories(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
      setCategories([]);
    }
  };

  // If the URL contains ?category=..., select the matching category by name.
  useEffect(() => {
    if (!categoryParam || categories.length === 0) return;

    const wanted = normalizeCategoryName(categoryParam);
    const match =
      categories.find((c) => normalizeCategoryName(c?.name) === wanted) ||
      categories.find((c) => {
        const name = normalizeCategoryName(c?.name);
        return Boolean(name) && (name.includes(wanted) || wanted.includes(name));
      });
    if (match && match._id && match._id !== selectedCategory) {
      setSelectedCategory(match._id);
    }
  }, [categoryParam, categories, selectedCategory]);

  // Hash scrolling is handled globally (see ScrollToTop component).

  useEffect(() => {
    const loadInitialData = async () => {
      setLoading(true);
      await Promise.all([
        fetchProducts(1),
        fetchRandomProducts(),
        fetchCategories()
      ]);
      setLoading(false);
    };
    
    loadInitialData();
  }, [selectedCategory, searchTerm]);

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
    setCurrentPage(1);
    // Keep navigation feeling consistent: after filtering, land on the products grid.
    scrollToHashWithOffset('#just-for-you', { behavior: 'smooth' });
  };

  const handleCategoryTileClick = (categoryId) => {
    handleCategorySelect(categoryId);
  };

  const handlePageChange = (page) => {
    // Validate page number
    if (page < 1 || page > totalPages) return;
    
    setCurrentPage(page);
    fetchProducts(page);
    scrollToHashWithOffset('#just-for-you', { behavior: 'smooth' });
  };

  const renderPagination = () => {
    // Don't show pagination if there's only 1 page or no products
    if (totalPages <= 1 || totalProducts === 0) return null;

    const pages = [];
    const maxPagesToShow = 5;
    const startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    const endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          disabled={currentPage === i}
          className={`px-4 py-2 mx-1 rounded font-medium transition-colors ${
            currentPage === i
              ? 'bg-daraz-orange text-white cursor-default'
              : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
          }`}
        >
          {i}
        </button>
      );
    }

    const hasPrevious = currentPage > 1;
    const hasNext = currentPage < totalPages;

    return (
      <div className="flex flex-wrap justify-center items-center gap-2 mt-8 mb-6 px-4">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={!hasPrevious}
          className={`px-4 py-2 rounded font-medium transition-colors ${
            hasPrevious
              ? 'bg-daraz-orange text-white hover:bg-orange-600'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          ← Previous
        </button>
        
        {startPage > 1 && (
          <>
            <button
              onClick={() => handlePageChange(1)}
              className="px-4 py-2 mx-1 rounded font-medium bg-white text-gray-700 hover:bg-gray-100 border border-gray-300 transition-colors"
            >
              1
            </button>
            {startPage > 2 && <span className="px-2 text-gray-500">...</span>}
          </>
        )}
        
        <div className="flex flex-wrap gap-1">
          {pages}
        </div>
        
        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && <span className="px-2 text-gray-500">...</span>}
            <button
              onClick={() => handlePageChange(totalPages)}
              className="px-4 py-2 mx-1 rounded font-medium bg-white text-gray-700 hover:bg-gray-100 border border-gray-300 transition-colors"
            >
              {totalPages}
            </button>
          </>
        )}
        
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={!hasNext}
          className={`px-4 py-2 rounded font-medium transition-colors ${
            hasNext
              ? 'bg-daraz-orange text-white hover:bg-orange-600'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          Next →
        </button>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <div className="w-64 h-96 bg-gray-300 rounded-lg animate-pulse"></div>
          <div className="flex-1">
            <div className="h-80 md:h-96 bg-gray-300 rounded-lg animate-pulse mb-8"></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-64 bg-gray-300 rounded-lg animate-pulse"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Main Banner Section - Daraz Style */}
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="bg-white flex flex-col lg:flex-row">
            {/* Left Sidebar - Categories */}
            <div className="hidden lg:block w-64 flex-shrink-0">
              <CategorySidebar
                onCategorySelect={handleCategorySelect}
                selectedCategory={selectedCategory}
              />
            </div>

            {/* Right Side - Advertisement Slider & Download Module */}
            <div className="flex-1 flex flex-col lg:flex-row">
              {/* Banner Slider */}
              <div className="flex-1">
                <AdSlider />
              </div>

              {/* App Download Module - Daraz Style */}
              <div className="w-full lg:w-72 flex-shrink-0 p-4 sm:p-6 border-t lg:border-t-0 lg:border-l border-gray-200 bg-white">
                <div className="text-center">
                  <div className="mb-4">
                    <SmartImage
                      src="https://img.lazcdn.com/us/domino/1ee015d6a5c62fd0339c88c657c1c183.jpg_120x120q80.jpg"
                      alt="Daraz App"
                      className="w-16 h-16 mx-auto rounded-lg"
                      width={64}
                      height={64}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <h3 className="font-bold text-lg text-gray-800 mb-2">TRY DARAZ APP</h3>
                  <div className="flex items-center justify-center mb-4">
                    <div className="flex items-center">
                      <span className="text-yellow-400">★</span>
                      <span className="ml-1 text-sm">4.8 Rated</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">Download the App now</p>

                  {/* QR Code and Download Options */}
                  <div className="mb-4">
                    <SmartImage
                      src="https://img.drz.lazcdn.com/g/tps/imgextra/i2/O1CN01jHjmpl1pxcRVgFrYS_!!6000000005427-0-tps-150-150.jpg_360x360q80.jpg"
                      alt="QR Code"
                      className="w-24 h-24 mx-auto mb-3"
                      width={96}
                      height={96}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="space-y-2">
                      <a href="#" className="block w-full">
                        <SmartImage
                          src="https://img.lazcdn.com/g/tps/imgextra/i4/O1CN01kUiJ7p1gNF4S8xQ6J_!!6000000004128-2-tps-135-40.png"
                          alt="App Store"
                          className="w-full h-8 object-contain"
                          width={135}
                          height={40}
                          loading="lazy"
                          decoding="async"
                        />
                      </a>
                      <a href="#" className="block w-full">
                        <SmartImage
                          src="https://img.lazcdn.com/g/tps/imgextra/i3/O1CN01dJjin11w8lZRWgKRf_!!6000000006267-2-tps-135-40.png"
                          alt="Google Play"
                          className="w-full h-8 object-contain"
                          width={135}
                          height={40}
                          loading="lazy"
                          decoding="async"
                        />
                      </a>
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="space-y-2 text-xs text-gray-600">
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-orange-100 rounded mr-2 flex items-center justify-center">
                        <span className="text-orange-600 text-xs">📦</span>
                      </div>
                      Free Shipping
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-orange-100 rounded mr-2 flex items-center justify-center">
                        <span className="text-orange-600 text-xs">🎫</span>
                      </div>
                      Exclusive Vouchers
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 sm:px-6 lg:px-8">
          {/* Flash Sale Section - Daraz Style */}
          <section id="flash-sale" className="mb-6">
            <div className="bg-white rounded-md shadow-sm">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-4 rounded-t-md">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                    <h2 className="text-xl font-bold">Flash Sale</h2>
                    <div className="flex items-center gap-2">
                      <span className="bg-white text-orange-500 px-2 py-1 rounded text-sm font-semibold">
                        On Sale Now
                      </span>
                    </div>
                  </div>
                  <button className="text-white border border-white px-4 py-1 rounded text-sm hover:bg-white hover:text-orange-500 transition-colors">
                    SHOP ALL PRODUCTS
                  </button>
                </div>
              </div>
              <div className="p-4 sm:p-6">
                {randomProducts2.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {randomProducts2.slice(0, 6).map((product) => (
                      <div key={product._id} className="group cursor-pointer">
                        <div className="aspect-square bg-gray-100 rounded-md overflow-hidden mb-2">
                          <SmartImage
                            src={product.image}
                            alt={product.name || product.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            optimize={{ width: 260, height: 260, quality: 60 }}
                            width={260}
                            height={260}
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <h3 className="text-sm font-medium text-gray-800 line-clamp-2 mb-1">
                          {(product.name || product.title).length > 50 
                            ? `${(product.name || product.title).substring(0, 50)}...` 
                            : (product.name || product.title)}
                        </h3>
                        <div className="text-orange-500 font-bold">Rs.{product.price}</div>
                        <div className="text-gray-400 line-through text-sm">Rs.{Math.round(product.price * 1.5)}</div>
                        <div className="text-orange-500 text-sm">-33%</div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">Flash Sale items loading...</div>
                )}
              </div>
            </div>
          </section>

          {/* Categories Section - Daraz Style */}
          <section id="categories" className="mb-6">
            <div className="bg-white rounded-md shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-800">Categories</h2>
              </div>
              <div className="p-4 sm:p-6">
                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-12 gap-4">
                  {categories.map((category) => (
                    <button
                      key={category._id}
                      type="button"
                      onClick={() => handleCategoryTileClick(category._id)}
                      className="text-center group"
                      title={category.name}
                    >
                      <div className="aspect-square bg-gray-50 rounded-lg overflow-hidden mb-2 group-hover:shadow-md transition-shadow">
                        <SmartImage
                          src={category.image}
                          alt={category.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          fallbackSrc={category.placeholder}
                          optimize={{ width: 180, height: 180, quality: 60 }}
                          width={180}
                          height={180}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <p className="text-xs text-gray-700 font-medium line-clamp-2 group-hover:text-daraz-orange transition-colors">
                        {category.name}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Just For You Section - Daraz Style */}
          <section id="just-for-you" className="mb-6">
            <div className="bg-white rounded-md shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <h2 className="text-xl font-bold text-gray-800">Just For You</h2>
                  <div className="text-sm text-gray-600">
                    {products.length} items
                  </div>
                </div>
                {searchTerm && (
                  <div className="text-sm text-gray-500 mt-1">
                    Search results for "{searchTerm}"
                  </div>
                )}
              </div>
              
              <div className="p-4 sm:p-6">
                {productsLoading ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {[...Array(12)].map((_, i) => (
                      <div key={i} className="space-y-2">
                        <div className="aspect-square bg-gray-200 rounded animate-pulse"></div>
                        <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                        <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
                      </div>
                    ))}
                  </div>
                ) : products.length > 0 ? (
                  <>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                      {products.map((product) => (
                        <ProductCard key={product._id} product={product} />
                      ))}
                    </div>
                    {renderPagination()}
                  </>
                ) : (
                  <div className="text-center py-12">
                    <div className="text-gray-400 mb-4">
                      <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 2L3 7v11a1 1 0 001 1h12a1 1 0 001-1V7l-7-5zM10 12a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <p className="text-gray-500 text-lg mb-4">No products found</p>
                    {(searchTerm || selectedCategory) && (
                      <button
                        onClick={() => {
                          setSelectedCategory('');
                          window.history.replaceState({}, '', '/');
                        }}
                        className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600 transition-colors"
                      >
                        View All Products
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Home;
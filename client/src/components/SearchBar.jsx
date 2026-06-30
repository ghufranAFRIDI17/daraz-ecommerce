import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { debounce } from 'lodash';
import SmartImage from './SmartImage';

const SearchBar = ({ className = "", onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const navigate = useNavigate();
  const searchRef = useRef(null);
  const suggestionsRef = useRef(null);

  // Debounced function to fetch suggestions
  const debouncedFetchSuggestions = useCallback(
    debounce(async (query) => {
      if (query.length < 1) {
        setSuggestions([]);
        setShowSuggestions(false);
        return;
      }

      setLoading(true);
      try {
        console.log('🔍 Fetching suggestions for:', query);
        const response = await fetch(`http://localhost:3000/api/products/search-suggestions?q=${encodeURIComponent(query)}&limit=8`);
        const data = await response.json();
        
        console.log('✅ Search suggestions received:', data);
        if (data.success) {
          setSuggestions(data.suggestions || []);
          setShowSuggestions(true);
        }
      } catch (error) {
        console.error('❌ Error fetching suggestions:', error);
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }, 300),
    []
  );

  useEffect(() => {
    debouncedFetchSuggestions(searchTerm);
  }, [searchTerm, debouncedFetchSuggestions]);

  // Handle input change
  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    setSelectedIndex(-1);
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      performSearch(searchTerm.trim());
    }
  };

  // Perform search and navigate
  const performSearch = (query) => {
    console.log('🎯 Performing search for:', query);
    setShowSuggestions(false);
    setSuggestions([]);
    if (onSearch) {
      onSearch(query);
    } else {
      navigate(`/?search=${encodeURIComponent(query)}`);
    }
  };

  // Handle suggestion click
  const handleSuggestionClick = (suggestion) => {
    setSearchTerm(suggestion.title);
    performSearch(suggestion.title);
  };

  // Handle keyboard navigation
  const handleKeyDown = (e) => {
    if (!showSuggestions || suggestions.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < suggestions.length - 1 ? prev + 1 : 0
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev > 0 ? prev - 1 : suggestions.length - 1
        );
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && suggestions[selectedIndex]) {
          handleSuggestionClick(suggestions[selectedIndex]);
        } else {
          handleSubmit(e);
        }
        break;
      case 'Escape':
        setShowSuggestions(false);
        setSelectedIndex(-1);
        searchRef.current?.blur();
        break;
      default:
        break;
    }
  };

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target) &&
          searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
        setSelectedIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className={`relative flex-1 w-full max-w-none md:max-w-2xl mx-2 sm:mx-4 md:mx-8 ${className}`}>
      <form onSubmit={handleSubmit} className="relative">
        <div className="flex">
          <input
            ref={searchRef}
            type="text"
            value={searchTerm}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onFocus={() => searchTerm && setShowSuggestions(true)}
            placeholder="Search in Daraz"
            className="w-full px-4 py-3 border-2 border-daraz-orange rounded-l-sm focus:outline-none focus:border-daraz-dark-orange text-gray-700 placeholder-gray-400"
            autoComplete="off"
          />
          <button
            type="submit"
            className="px-4 sm:px-8 bg-daraz-orange hover:bg-daraz-dark-orange text-white font-medium rounded-r-sm transition-colors duration-200 flex items-center"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd"/>
            </svg>
            <span className="ml-2 hidden sm:inline">SEARCH</span>
          </button>
        </div>
      </form>

      {/* Search Suggestions Dropdown */}
      {showSuggestions && (searchTerm.length > 0) && (
        <div 
          ref={suggestionsRef}
          className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-b-md shadow-lg z-50 max-h-96 overflow-y-auto"
        >
          {loading ? (
            <div className="p-4 text-center text-gray-500">
              <div className="flex items-center justify-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-daraz-orange"></div>
                <span>Searching...</span>
              </div>
            </div>
          ) : suggestions.length > 0 ? (
            <>
              <div className="px-4 py-2 text-xs text-gray-500 border-b border-gray-100 bg-gray-50">
                Search suggestions for "{searchTerm}"
              </div>
              {suggestions.map((suggestion, index) => (
                <div
                  key={suggestion._id}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className={`flex items-center p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors ${
                    index === selectedIndex ? 'bg-daraz-orange bg-opacity-10' : ''
                  }`}
                >
                  <SmartImage
                    src={suggestion.image}
                    fallbackSrc={suggestion.placeholder}
                    alt={suggestion.title}
                    className="w-12 h-12 object-cover rounded border mr-3 flex-shrink-0"
                    optimize={{ width: 96, height: 96, quality: 60 }}
                    width={48}
                    height={48}
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-gray-900 truncate">{suggestion.title}</h4>
                    <p className="text-sm text-daraz-orange font-semibold">Rs. {suggestion.price.toLocaleString()}</p>
                  </div>
                  <div className="text-gray-400 ml-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
                    </svg>
                  </div>
                </div>
              ))}
              {suggestions.length > 0 && (
                <div className="p-3 bg-gray-50 border-t border-gray-100">
                  <button
                    onClick={() => performSearch(searchTerm)}
                    className="w-full text-left text-sm text-daraz-orange hover:text-daraz-dark-orange font-medium flex items-center"
                  >
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd"/>
                    </svg>
                    Search for "{searchTerm}"
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="p-4 text-center text-gray-500">
              <div className="text-sm">
                No products found starting with "{searchTerm}"
              </div>
              <button
                onClick={() => performSearch(searchTerm)}
                className="mt-2 text-daraz-orange hover:text-daraz-dark-orange text-sm font-medium"
              >
                Search anyway →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
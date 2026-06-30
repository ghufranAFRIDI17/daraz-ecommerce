import React, { useState, useEffect } from 'react';
import productService from '../services/productService';
import SmartImage from './SmartImage';

const AdSlider = () => {
  const [advertisements, setAdvertisements] = useState([]);
  const [currentAd, setCurrentAd] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdvertisements = async () => {
      try {
        const data = await productService.getAdvertisements();
        setAdvertisements(data);
      } catch (error) {
        console.error('Failed to fetch advertisements:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAdvertisements();
  }, []);

  useEffect(() => {
    if (advertisements.length > 0) {
      const interval = setInterval(() => {
        setCurrentAd((prev) => (prev + 1) % advertisements.length);
      }, 5000); // Change ad every 5 seconds

      return () => clearInterval(interval);
    }
  }, [advertisements]);

  const handleDotClick = (index) => {
    setCurrentAd(index);
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="h-80 md:h-96 bg-gray-300 animate-pulse"></div>
      </div>
    );
  }

  if (advertisements.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <p className="text-gray-500">No advertisements available</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Advertisement Display */}
      <div className="relative h-80 md:h-96 overflow-hidden">
        {advertisements.map((ad, index) => (
          <div
            key={ad._id}
            className={`absolute inset-0 transition-transform duration-500 ease-in-out ${
              index === currentAd ? 'translate-x-0' : 
              index < currentAd ? '-translate-x-full' : 'translate-x-full'
            }`}
          >
            <a
              href={ad.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full"
            >
              <SmartImage
                src={ad.image}
                alt={ad.companyName}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                optimize={{ width: 1400, height: 500, quality: 70 }}
                loading={index === currentAd ? 'eager' : 'lazy'}
                fetchPriority={index === currentAd ? 'high' : 'auto'}
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                <h3 className="text-white font-bold text-lg">{ad.companyName}</h3>
              </div>
            </a>
          </div>
        ))}
      </div>

      {/* Navigation Dots */}
      <div className="flex justify-center space-x-2 p-4 bg-gray-50">
        {advertisements.map((_, index) => (
          <button
            key={index}
            onClick={() => handleDotClick(index)}
            className={`w-3 h-3 rounded-full transition-colors duration-200 ${
              index === currentAd ? 'bg-daraz-orange' : 'bg-gray-300 hover:bg-gray-400'
            }`}
            aria-label={`Go to advertisement ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default AdSlider;
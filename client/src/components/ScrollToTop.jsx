import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToHashWithOffset } from '../utils/scroll';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();

  // Show button when page is scrolled down
  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Manage scroll position on navigation.
  // - Hash links (e.g., /#flash-sale) scroll to the section with an offset for the sticky navbar.
  // - Regular route changes scroll to the top.
  useEffect(() => {
    const { hash } = location;

    // Let the next paint render the target first.
    const id = window.setTimeout(() => {
      if (hash) {
        const didScroll = scrollToHashWithOffset(hash, { behavior: 'smooth' });
        if (!didScroll) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 0);

    return () => window.clearTimeout(id);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-daraz-orange text-white p-3 rounded-full shadow-lg hover:bg-orange-600 transition-all duration-300 z-50"
          aria-label="Scroll to top"
        >
          ↑
        </button>
      )}
    </>
  );
};

export default ScrollToTop;
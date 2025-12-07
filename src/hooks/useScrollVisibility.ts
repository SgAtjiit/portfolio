import { useState, useEffect } from 'react';

/**
 * Custom hook to handle navbar visibility on scroll
 * Hides navbar on scroll down, shows on scroll up
 */
export const useScrollVisibility = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Always show navbar at top
      if (currentScrollY < 50) {
        setIsVisible(true);
      } 
      // Hide on scroll down
      else if (currentScrollY > lastScrollY) {
        setIsVisible(false);
      } 
      // Show on scroll up
      else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return isVisible;
};
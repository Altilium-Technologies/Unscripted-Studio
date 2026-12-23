import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export function useScrolled(threshold = 32): boolean {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > threshold);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return isScrolled;
}

export function useScrollToLocation(): void {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const timeoutId = setTimeout(() => {
        const target = document.getElementById(location.hash.slice(1));
        target?.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'instant'
            : 'smooth',
          block: 'start',
        });
      }, 60);
      return () => clearTimeout(timeoutId);
    }

    window.scrollTo(0, 0);
  }, [location.pathname, location.hash, location.search]);
}

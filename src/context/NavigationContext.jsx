import React, { createContext, useContext, useState, useEffect } from 'react';
import { scrollToY } from '../lib/smoothScroll';

const NavigationContext = createContext();

export function NavigationProvider({ children }) {
  // Normalize pathname: strip trailing slash except for root '/'
  const normalizePath = (path) => {
    if (!path) return '/';
    const cleaned = path.split('?')[0].split('#')[0];
    if (cleaned.length > 1 && cleaned.endsWith('/')) {
      return cleaned.slice(0, -1);
    }
    return cleaned || '/';
  };

  const [currentPath, setCurrentPath] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (to) => {
    if (!to) return;
    
    // If it's an external link or tel/mailto
    if (to.startsWith('http') || to.startsWith('tel:') || to.startsWith('mailto:')) {
      window.location.href = to;
      return;
    }

    // If it's a hash link on the same page
    if (to.startsWith('#')) {
      const element = document.querySelector(to);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        // If not on home page, navigate to home with hash
        window.history.pushState({}, '', '/' + to);
        setCurrentPath('/');
        setTimeout(() => {
          const el = document.querySelector(to);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
      return;
    }

    const normalized = normalizePath(to);
    window.history.pushState({}, '', normalized);
    setCurrentPath(normalized);
    scrollToY(0, { instant: normalized !== currentPath });
  };

  return (
    <NavigationContext.Provider value={{ currentPath, navigate }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  return useContext(NavigationContext);
}

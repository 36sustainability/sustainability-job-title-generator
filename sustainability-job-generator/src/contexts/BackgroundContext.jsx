/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react';

const BACKGROUND_CATEGORIES = ['eco', 'social', 'business'];
const STORAGE_KEY = 'sustainability-background';

const BackgroundContext = createContext(null);

export function BackgroundProvider({ children }) {
  const [backgroundCategory, setBackgroundCategoryState] = useState(() => {
    // Check localStorage first
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored && BACKGROUND_CATEGORIES.includes(stored)) {
        return stored;
      }
    }
    // Random selection for first visit
    return BACKGROUND_CATEGORIES[Math.floor(Math.random() * BACKGROUND_CATEGORIES.length)];
  });

  // Apply background category to document and persist
  useEffect(() => {
    document.documentElement.setAttribute('data-background', backgroundCategory);
    localStorage.setItem(STORAGE_KEY, backgroundCategory);
  }, [backgroundCategory]);

  const setBackgroundCategory = (newCategory) => {
    if (BACKGROUND_CATEGORIES.includes(newCategory)) {
      setBackgroundCategoryState(newCategory);
    }
  };

  return (
    <BackgroundContext.Provider value={{ backgroundCategory, setBackgroundCategory, categories: BACKGROUND_CATEGORIES }}>
      {children}
    </BackgroundContext.Provider>
  );
}

export function useBackground() {
  const context = useContext(BackgroundContext);
  if (!context) {
    throw new Error('useBackground must be used within a BackgroundProvider');
  }
  return context;
}

export { BACKGROUND_CATEGORIES };

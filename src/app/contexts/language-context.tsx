import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations, getTranslation, type Language } from '../translations';

export type { Language };

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: React.ReactNode;
}

// Load language from localStorage or default to Dutch
const loadLanguage = (): Language => {
  const saved = localStorage.getItem('appLanguage');
  // Always default to Dutch if nothing is saved or invalid value
  if (!saved || (saved !== 'en' && saved !== 'nl')) {
    localStorage.setItem('appLanguage', 'nl'); // Ensure Dutch is set in localStorage
    return 'nl';
  }
  return saved as Language;
};

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  const [language, setLanguageState] = useState<Language>('nl'); // Initialize with Dutch
  const [mounted, setMounted] = useState(false);

  // Load language from localStorage after mount
  useEffect(() => {
    const savedLanguage = loadLanguage();
    setLanguageState(savedLanguage);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem('appLanguage', language);
    }
  }, [language, mounted]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return getTranslation(language, key);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Appearance } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface ThemeContextType {
  colorScheme: 'light' | 'dark';
  toggleColorScheme: () => void;
  setColorScheme: (scheme: 'light' | 'dark') => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [colorScheme, setColorSchemeState] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    // Load saved theme preference or use system preference
    const loadThemePreference = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem('@theme_preference');
        if (savedTheme) {
          setColorSchemeState(savedTheme as 'light' | 'dark');
        } else {
          // Use system preference if no saved preference
          const systemColorScheme = Appearance.getColorScheme();
          setColorSchemeState(systemColorScheme === 'dark' ? 'dark' : 'light');
        }
      } catch (error) {
        console.error('Error loading theme preference:', error);
        // Fallback to system preference
        const systemColorScheme = Appearance.getColorScheme();
        setColorSchemeState(systemColorScheme === 'dark' ? 'dark' : 'light');
      }
    };

    loadThemePreference();

    // Listen for system theme changes
    const subscription = Appearance.addChangeListener(({ colorScheme: newColorScheme }) => {
      // Only update if user hasn't set a manual preference
      const savedTheme = AsyncStorage.getItem('@theme_preference');
      if (!savedTheme) {
        setColorSchemeState(newColorScheme || 'light');
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);

  const setColorScheme = async (scheme: 'light' | 'dark') => {
    setColorSchemeState(scheme);
    // Save user preference
    try {
      await AsyncStorage.setItem('@theme_preference', scheme);
    } catch (error) {
      console.error('Error saving theme preference:', error);
    }
  };

  const toggleColorScheme = () => {
    setColorScheme(colorScheme === 'light' ? 'dark' : 'light');
  };

  const value = {
    colorScheme,
    toggleColorScheme,
    setColorScheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
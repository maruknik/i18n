import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';

export const ThemeContext = createContext();

export const themes = {
  light: {
    colors: {
      primary: '#007bff',
      secondary: '#6c757d',
      background: '#f8f9fa',
      text: '#212529',
      card: '#ffffff',
      border: '#dee2e6',
    },
    dark: false,
  },
  dark: {
    colors: {
      primary: '#0d6efd',
      secondary: '#6c757d',
      background: '#212529',
      text: '#f8f9fa',
      card: '#343a40',
      border: '#495057',
    },
    dark: true,
  },
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(themes.light);

  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem('appTheme');
        if (savedTheme) {
          setTheme(themes[savedTheme]);
        }
      } catch (error) {
        console.error('Failed to load theme from AsyncStorage', error);
      }
    };
    loadTheme();
  }, []);

  const toggleTheme = async () => {
    const newTheme = theme.dark ? themes.light : themes.dark;
    setTheme(newTheme);
    try {
      await AsyncStorage.setItem('appTheme', newTheme === themes.light ? 'light' : 'dark');
    } catch (error) {
      console.error('Failed to save theme to AsyncStorage', error);
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <StatusBar style={theme.dark ? 'light' : 'dark'} />
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);

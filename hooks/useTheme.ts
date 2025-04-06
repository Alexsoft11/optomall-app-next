import { useState, useEffect } from 'react';
import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

type Theme = 'light' | 'dark';

const getTheme = async () => {
  if (Platform.OS === 'web') {
    return localStorage.getItem('theme');
  }
  return SecureStore.getItemAsync('theme');
};

const setTheme = async (value: string) => {
  if (Platform.OS === 'web') {
    localStorage.setItem('theme', value);
  } else {
    await SecureStore.setItemAsync('theme', value);
  }
};

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>('light');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTheme();
  }, []);

  async function loadTheme() {
    try {
      const savedTheme = await getTheme();
      if (savedTheme) {
        setThemeState(savedTheme as Theme);
      }
    } catch (error) {
      console.error('Error loading theme:', error);
    } finally {
      setLoading(false);
    }
  }

  async function toggleTheme() {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    try {
      await setTheme(newTheme);
      setThemeState(newTheme);
    } catch (error) {
      console.error('Error saving theme:', error);
    }
  }

  return {
    theme,
    loading,
    toggleTheme,
    isDark: theme === 'dark',
  };
}
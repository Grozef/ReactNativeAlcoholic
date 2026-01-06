import { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const stored = await AsyncStorage.getItem('favorites');
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  };

  const saveFavorites = async (newFavorites) => {
    try {
      await AsyncStorage.setItem('favorites', JSON.stringify(newFavorites));
    } catch (error) {
      console.error('Error saving favorites:', error);
    }
  };

  const addFavorite = (cocktail) => {
    const newFavorites = [...favorites, cocktail];
    setFavorites(newFavorites);
    saveFavorites(newFavorites);
  };

  const removeFavorite = (cocktailId) => {
    const newFavorites = favorites.filter((c) => c.idDrink !== cocktailId);
    setFavorites(newFavorites);
    saveFavorites(newFavorites);
  };

  const isFavorite = (cocktailId) => {
    return favorites.some((c) => c.idDrink === cocktailId);
  };

  const toggleFavorite = (cocktail) => {
    if (isFavorite(cocktail.idDrink)) {
      removeFavorite(cocktail.idDrink);
    } else {
      addFavorite(cocktail);
    }
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite, isFavorite, toggleFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider');
  }
  return context;
}

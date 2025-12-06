import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }){
  const [favorites, setFavorites] = useState(() => {
    try {
      const raw = localStorage.getItem("rm_favs");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(()=> {
    localStorage.setItem("rm_favs", JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = useCallback((character) => {
    setFavorites(prev => {
      if(prev.find(p => p.id === character.id)) return prev;
      return [...prev, character];
    });
  }, []);

  const removeFavorite = useCallback((id) => {
    setFavorites(prev => prev.filter(p => p.id !== id));
  }, []);

  const isFavorite = useCallback((id) => {
    return favorites.some(f => f.id === id);
  }, [favorites]);

  const value = useMemo(() => ({
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite
  }), [favorites, addFavorite, removeFavorite, isFavorite]);

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
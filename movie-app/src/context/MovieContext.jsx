/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useContext, useEffect } from "react";

const MovieContext = createContext();
export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    const storedFaves = localStorage.getItem("favorites");
    return storedFaves ? JSON.parse(storedFaves) : [];
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = (movie) => setFavorites(prev => [...prev, movie]);
  const removeFromFavorites = (movieId) => setFavorites(prev => prev.filter(m => m.id !== movieId));
  const isFavorite = (movieId) => favorites.some(m => m.id === movieId);

  return (
    <MovieContext.Provider value={{ favorites, addToFavorites, removeFromFavorites, isFavorite }}>
      {children}
    </MovieContext.Provider>
  );
};
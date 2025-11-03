import { createContext, useContext, useEffect, useMemo, useState } from "react";

const MovieContext = createContext(null);

export const MovieProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("favorites");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("favorites", JSON.stringify(favorites));
    } catch {
    }
  }, [favorites]);

  const addToFavorites = (movie) => {
    setFavorites((prev) => {
      if (prev.some((m) => m.id === movie.id)) return prev;
      return [...prev, movie];
    });
  };

  const removeFavorites = (movieId) => {
    setFavorites((prev) => prev.filter((m) => m.id !== movieId));
  };

  const isFavorite = (movieOrId) => {
    const id = typeof movieOrId === "object" ? movieOrId.id : movieOrId;
    return favorites.some((m) => m.id === id);
  };

  const value = useMemo(
    () => ({ favorites, addToFavorites, removeFavorites, isFavorite }),
    [favorites]
  );

  return <MovieContext.Provider value={value}>{children}</MovieContext.Provider>;
};

export const useMovieContext = () => {
  const ctx = useContext(MovieContext);
  if (!ctx) throw new Error("useMovieContext must be used within MovieProvider");
  return ctx;
};

export default MovieContext;

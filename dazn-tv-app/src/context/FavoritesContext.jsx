import { useEffect, useMemo, useState } from "react";
import { FavoritesContext } from "./favoritesContextValue";

const STORAGE_KEY = "dazn-favorite-items";

const readStoredFavorites = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

export const FavoritesProvider = ({ children }) => {
  const [favoriteIds, setFavoriteIds] = useState(readStoredFavorites);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  const value = useMemo(() => {
    const favoriteSet = new Set(favoriteIds);

    return {
      favoriteIds,
      isFavorite: (id) => favoriteSet.has(Number(id)),
      toggleFavorite: (id) => {
        const mediaId = Number(id);

        setFavoriteIds((currentIds) =>
          currentIds.includes(mediaId)
            ? currentIds.filter((currentId) => currentId !== mediaId)
            : [...currentIds, mediaId]
        );
      },
    };
  }, [favoriteIds]);

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};

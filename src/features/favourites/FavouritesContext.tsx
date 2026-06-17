import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { Product } from "@/src/types/product";

type FavoritesContextType = {
  favourites: Product[];
  toggleFavourite: (product: Product) => void;
  isFavourite: (id: number) => boolean;
};

const FavoritesContext =
  createContext<FavoritesContextType | null>(
    null
  );

export function FavoritesProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [favourites, setFavourites] =
    useState<Product[]>([]);

  useEffect(() => {
    loadFavourites();
  }, []);

  async function loadFavourites() {
    const data =
      await AsyncStorage.getItem(
        "favourites"
      );

    if (data) {
      setFavourites(JSON.parse(data));
    }
  }

  async function saveFavourites(
    items: Product[]
  ) {
    setFavourites(items);

    await AsyncStorage.setItem(
      "favourites",
      JSON.stringify(items)
    );
  }

  function isFavourite(id: number) {
    return favourites.some(
      (item) => item.id === id
    );
  }

  async function toggleFavourite(
    product: Product
  ) {
    if (isFavourite(product.id)) {
      const updated =
        favourites.filter(
          (item) =>
            item.id !== product.id
        );

      await saveFavourites(updated);
    } else {
      await saveFavourites([
        ...favourites,
        product,
      ]);
    }
  }

  return (
    <FavoritesContext.Provider
      value={{
        favourites,
        toggleFavourite,
        isFavourite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context =
    useContext(FavoritesContext);

  if (!context) {
    throw new Error(
      "useFavorites must be used inside FavoritesProvider"
    );
  }

  return context;
}
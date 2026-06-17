import {
  View,
  Text,
  FlatList,
} from "react-native";

import ProductCard from "@/src/components/ProductCard";
import { useFavorites } from "@/src/features/favourites/FavouritesContext";

export default function FavouritesScreen() {
  const { favourites } = useFavorites();

  if (favourites.length === 0) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text>
          No favourites saved yet
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={favourites}
      keyExtractor={(item) =>
        String(item.id)
      }
      renderItem={({ item }) => (
        <ProductCard
          product={item}
        />
      )}
    />
  );
}
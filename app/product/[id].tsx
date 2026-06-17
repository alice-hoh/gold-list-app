import {
  View,
  Text,
  Image,
  TouchableOpacity,
} from "react-native";

import { useLocalSearchParams } from "expo-router";

import { Product } from "@/src/types/product";
import { useFavorites } from "@/src/features/favourites/FavouritesContext";

export default function ProductDetailScreen() {
  const { product } = useLocalSearchParams();

  const item: Product = JSON.parse(
    product as string
  );

  const {
    isFavourite,
    toggleFavourite,
  } = useFavorites();

  return (
    <View
      style={{
        flex: 1,
        padding: 16,
      }}
    >
      <Image
        source={{ uri: item.image }}
        style={{
          width: "100%",
          height: 250,
          resizeMode: "contain",
        }}
      />

      <Text
        style={{
          fontSize: 22,
          fontWeight: "bold",
          marginTop: 16,
        }}
      >
        {item.title}
      </Text>

      <Text
        style={{
          fontSize: 18,
          color: "goldenrod",
          marginVertical: 10,
        }}
      >
        RM {item.price}
      </Text>

      <Text>
        {item.category}
      </Text>

      <Text
        style={{
          marginTop: 16,
          marginBottom: 16,
        }}
      >
        {item.description}
      </Text>

      <TouchableOpacity
        style={{
          backgroundColor: "goldenrod",
          padding: 12,
          borderRadius: 8,
          marginBottom: 12,
          alignItems: "center",
        }}
        onPress={() =>
          toggleFavourite(item)
        }
      >
        <Text
          style={{
            color: "white",
            fontWeight: "bold",
          }}
        >
          {isFavourite(item.id)
            ? "Remove Favourite"
            : "Add Favourite"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
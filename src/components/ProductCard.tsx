import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from "react-native";

import { Product } from "@/src/types/product";

type Props = {
  product: Product;
  onPress?: () => void;
};

export default function ProductCard({
  product,
  onPress,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={styles.card}
    >
      <Image
        source={{ uri: product.image }}
        style={styles.image}
      />

      <View style={styles.info}>
        <Text
          numberOfLines={2}
          style={styles.title}
        >
          {product.title}
        </Text>

        <Text style={styles.price}>
          RM {product.price}
        </Text>

        <Text>{product.category}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 12,
    margin: 10,
    borderRadius: 10,
  },

  image: {
    width: 80,
    height: 80,
    resizeMode: "contain",
  },

  info: {
    flex: 1,
    marginLeft: 12,
    justifyContent: "center",
  },

  title: {
    fontWeight: "600",
  },

  price: {
    marginTop: 6,
    color: "goldenrod",
    fontWeight: "bold",
  },
});
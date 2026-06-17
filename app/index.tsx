import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TextInput,
  Pressable,
  StyleSheet,
} from "react-native";
import { router } from "expo-router";

import { Product } from "@/src/types/product";
import ProductCard from "@/src/components/ProductCard";
import { fetchProducts } from "@/src/features/products/api";

export default function HomeScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filtered, setFiltered] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  async function loadProducts() {
    try {
      setLoading(true);

      const data = await fetchProducts();

      console.log("Products loaded:", data.length);
      console.log(data[0]);
    
      setProducts(data);
      setFiltered(data);
    } catch (err) {
      setError("Failed to load products");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  function handleSearch(text: string) {
    setSearch(text);

    const result = products.filter((item) =>
      item.title
        .toLowerCase()
        .includes(text.toLowerCase())
    );

    setFiltered(result);
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.favButton}
        onPress={() => router.push("/favourites")}
      >
        <Text style={{ color: "white" }}>
          View Favourites
        </Text>
      </Pressable>

      <TextInput
        placeholder="Search products..."
        value={search}
        onChangeText={handleSearch}
        style={styles.search}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() =>
              router.push({
                pathname: "/product/[id]",
                params: {
                  product: JSON.stringify(item),
                },
              })
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  search: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },

  favButton: {
    backgroundColor: "goldenrod",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    alignItems: "center",
  },
});